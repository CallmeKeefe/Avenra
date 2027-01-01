import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright'

const routes = [
  '/',
  '/workspace/new',
  '/arena',
  '/detective',
  '/companion',
  '/live',
  '/connectors',
  '/connectors/github',
  '/models',
  '/models/local',
  '/models/explore',
  '/models/local/runtime',
  '/models/local/speech',
  '/account',
  '/preferences',
]

const baseUrl = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3100'
let server

async function waitForServer(url, timeoutMs = 60_000) {
  const started = Date.now()
  let lastError
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url, { redirect: 'manual' })
      if (response.status < 500) return
      lastError = new Error(`Server returned HTTP ${response.status}`)
    } catch (error) {
      lastError = error
    }
    await delay(500)
  }
  throw new Error(`Next.js server did not become ready: ${String(lastError)}`)
}

async function startServer() {
  if (process.env.PLAYWRIGHT_BASE_URL) return
  server = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3100'],
    { stdio: ['ignore', 'pipe', 'pipe'], env: process.env }
  )
  let output = ''
  server.stdout.on('data', (chunk) => { output += chunk.toString() })
  server.stderr.on('data', (chunk) => { output += chunk.toString() })
  server.on('exit', (code) => {
    if (code !== null && code !== 0) output += `\nNext.js exited with code ${code}`
  })
  try {
    await waitForServer(baseUrl)
  } catch (error) {
    server.kill('SIGTERM')
    throw new Error(`${String(error)}\n${output.slice(-6000)}`)
  }
}

async function main() {
  await startServer()
  const browser = await chromium.launch({ headless: true })
  const failures = []

  try {
    for (const viewport of [
      { name: 'mobile', width: 390, height: 844 },
      { name: 'desktop', width: 1440, height: 900 },
    ]) {
      for (const route of routes) {
        const page = await browser.newPage({ viewport })
        const pageErrors = []
        page.on('pageerror', (error) => pageErrors.push(error.message))
        page.on('console', (message) => {
          if (message.type() === 'error' && message.text().includes('Content Security Policy')) {
            pageErrors.push(message.text())
          }
        })

        try {
          const response = await page.goto(new URL(route, baseUrl).toString(), {
            waitUntil: 'domcontentloaded',
            timeout: 30_000,
          })
          assert.ok(response, `${route}: navigation returned no response`)
          assert.equal(response.status(), 200, `${route}: expected HTTP 200, got ${response.status()}`)
          const csp = response.headers()['content-security-policy']
          assert.ok(csp, `${route}: Content-Security-Policy header is missing`)
          assert.match(csp, /object-src 'none'/, `${route}: CSP must block plugin content`)
          assert.match(csp, /frame-ancestors 'self'/, `${route}: CSP must restrict framing`)
          assert.match(csp, /connect-src 'self' https:\/\/api\.github\.com/, `${route}: CSP must allow only required remote API connections`)

          const bodyText = await page.locator('body').innerText()
          assert.ok(bodyText.trim().length > 20, `${route}: page body is unexpectedly empty`)

          const dimensions = await page.evaluate(() => ({
            viewportWidth: document.documentElement.clientWidth,
            documentWidth: document.documentElement.scrollWidth,
          }))
          assert.ok(
            dimensions.documentWidth <= dimensions.viewportWidth + 2,
            `${route}: horizontal overflow at ${viewport.name} (${dimensions.documentWidth}px > ${dimensions.viewportWidth}px)`
          )
          assert.deepEqual(pageErrors, [], `${route}: uncaught browser page errors`)
          process.stdout.write(`PASS ${viewport.name} ${route}\n`)
        } catch (error) {
          failures.push(`${viewport.name} ${route}: ${String(error)}`)
          process.stderr.write(`FAIL ${viewport.name} ${route}: ${String(error)}\n`)
        } finally {
          await page.close()
        }
      }
    }
  // Verify the real production worker scripts and their CDN runtime import.
  // This preflight imports Transformers.js only; it deliberately does not download model weights.
  for (const config of [
    {
      route: '/models/local',
      workerPath: '/workers/local-model.worker.js',
      label: 'Hugging Face model worker',
      initialMessage: 'model',
    },
    {
      route: '/models/local/speech',
      workerPath: '/workers/local-speech.worker.js',
      label: 'local speech worker',
      initialMessage: 'speech',
    },
  ]) {
    const workerPage = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    try {
      const response = await workerPage.goto(new URL(config.route, baseUrl).toString(), {
        waitUntil: 'domcontentloaded',
        timeout: 30_000,
      })
      assert.equal(response?.status(), 200, `${config.label}: page should load`)
      const result = await workerPage.evaluate(async ({ workerPath, initialMessage }) => {
        return await new Promise((resolve) => {
          let finished = false
          let requestedRuntime = false
          let worker
          const finish = (value) => {
            if (finished) return
            finished = true
            clearTimeout(timer)
            worker?.terminate()
            resolve(value)
          }
          const timer = setTimeout(() => finish({
            ok: false,
            stage: 'runtime-import',
            message: 'Timed out waiting for the worker runtime-ready handshake.',
          }), 45_000)
          try {
            worker = new Worker(workerPath, { type: 'module' })
          } catch (error) {
            finish({ ok: false, stage: 'constructor', message: error instanceof Error ? error.message : String(error) })
            return
          }
          worker.addEventListener('message', (event) => {
            const message = event.data || {}
            const isReady = initialMessage === 'model'
              ? message.type === 'status' && message.message === 'Browser model worker ready.'
              : message.type === 'ready'
            if (isReady && !requestedRuntime) {
              requestedRuntime = true
              worker.postMessage({ type: 'runtime-check' })
              return
            }
            if (message.type === 'runtime-ready') {
              finish({ ok: true })
              return
            }
            if (message.type === 'error') {
              finish({ ok: false, stage: 'runtime-import', message: message.message || 'Worker reported an unknown error.' })
            }
          })
          worker.addEventListener('error', (event) => finish({
            ok: false,
            stage: 'worker-script',
            message: event.message || 'The browser blocked the worker script.',
            filename: event.filename,
            line: event.lineno,
          }))
          worker.addEventListener('messageerror', () => finish({
            ok: false,
            stage: 'worker-message',
            message: 'The worker emitted an unreadable message.',
          }))
        })
      }, { workerPath: config.workerPath, initialMessage: config.initialMessage })
      assert.equal(result.ok, true, `${config.label}: ${result.stage || 'startup'} failed: ${result.message || 'unknown error'}`)
      const bodyText = await workerPage.locator('body').innerText()
      assert.doesNotMatch(bodyText, /worker could not start|Runtime failed to start/i,
        `${config.label}: the page must not show a worker startup failure`)
      process.stdout.write(`PASS ${config.label} starts and imports Transformers.js without downloading model weights\\n`)
    } catch (error) {
      failures.push(`${config.label}: ${String(error)}`)
      process.stderr.write(`FAIL ${config.label}: ${String(error)}\\n`)
    } finally {
      await workerPage.close()
    }
  }

  // Verify that the Hugging Face browser model controls fail closed until the worker is ready.
  const localModelPage = await browser.newPage({ viewport: { width: 390, height: 844 } })
  try {
    await localModelPage.route('**/workers/local-model.worker.js', (route) => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: '// Intentionally omit the ready handshake to verify fail-closed controls.',
    }))
    const response = await localModelPage.goto(new URL('/models/local', baseUrl).toString(), {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    assert.equal(response?.status(), 200, 'local model hub: page should load')
    await localModelPage.getByRole('heading', { name: 'Local Model Hub' }).waitFor({ state: 'visible' })
    // The first-run guide intentionally blocks the page until the visitor dismisses it.
    const firstRunButton = localModelPage.getByRole('button', { name: 'Start learning' })
    await firstRunButton.waitFor({ state: 'visible', timeout: 5_000 }).catch(() => undefined)
    if (await firstRunButton.isVisible().catch(() => false)) await firstRunButton.click()
    await firstRunButton.waitFor({ state: 'detached', timeout: 5_000 }).catch(() => undefined)
    const downloadButton = localModelPage.getByRole('button', { name: 'Download & load model' })
    assert.equal(await downloadButton.isDisabled(), false,
      'local model hub: download action should remain clickable while the worker starts')
    assert.equal(await localModelPage.getByRole('button', { name: 'Run locally' }).isDisabled(), true,
      'local model hub: inference must remain disabled before the worker-ready handshake')
    await downloadButton.click()
    await localModelPage.getByRole('alert').getByText(/worker is still starting/i).waitFor({ state: 'visible' })
    process.stdout.write('PASS download action is clickable and reports worker-not-ready state\\n')
  } catch (error) {
    failures.push(`local model worker readiness: ${String(error)}`)
    process.stderr.write(`FAIL local model worker readiness: ${String(error)}\\n`)
  } finally {
    await localModelPage.close()
  }

  // Verify that the main Companion uses the local browser worker and never calls the hosted companion API.
  const localCompanionPage = await browser.newPage({ viewport: { width: 390, height: 844 } })
  let hostedCompanionRequest = false
  try {
    await localCompanionPage.route('**/api/companion', (route) => {
      hostedCompanionRequest = true
      return route.abort()
    })
    await localCompanionPage.route('**/workers/local-model.worker.js', (route) => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `
        self.postMessage({ type: 'status', message: 'Browser model worker ready.' });
        self.onmessage = (event) => {
          if (event.data.type === 'load') {
            self.postMessage({ type: 'loaded', modelId: event.data.modelId, device: event.data.device });
          }
          if (event.data.type === 'generate') {
            self.postMessage({ type: 'token', text: 'Try one small evidence check before deciding.' });
            self.postMessage({ type: 'result', text: 'Try one small evidence check before deciding.' });
          }
          if (event.data.type === 'cancel') {
            self.postMessage({ type: 'error', message: 'Inference was cancelled.' });
          }
        };
      `,
    }))
    const response = await localCompanionPage.goto(new URL('/companion', baseUrl).toString(), {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    assert.equal(response?.status(), 200, 'local Companion: page should load')
    const firstRun = localCompanionPage.getByRole('button', { name: 'Start learning' })
    await firstRun.waitFor({ state: 'visible', timeout: 2_000 }).catch(() => undefined)
    if (await firstRun.isVisible().catch(() => false)) await firstRun.click()
    await localCompanionPage.getByRole('button', { name: /Qwen 2\.5/ }).click()
    await localCompanionPage.getByRole('heading', { name: 'Choose your on-device learning model' }).waitFor({ state: 'visible' })
    await localCompanionPage.getByRole('button', { name: 'Load selected model' }).click()
    await localCompanionPage.getByText(/Ready on (this device|wasm|webgpu)/i).waitFor({ state: 'visible' })
    const modelDialog = localCompanionPage.getByRole('dialog')
    await modelDialog.getByRole('button', { name: 'Close' }).click()
    await localCompanionPage.getByRole('heading', { name: 'Choose your on-device learning model' }).waitFor({ state: 'hidden' })
    await localCompanionPage.locator('#companion-composer').fill('Help me test a claim using evidence.')
    await localCompanionPage.getByRole('button', { name: 'Send message' }).click()
    await localCompanionPage.getByText(/Try one small evidence check/).waitFor({ state: 'visible' })
    assert.equal(hostedCompanionRequest, false, 'local Companion must not call the hosted companion API')
    const companionText = await localCompanionPage.locator('body').innerText()
    assert.doesNotMatch(companionText, /Vercel AI Gateway/)
    process.stdout.write('PASS main Companion loads and streams through the local browser model worker\\n')
  } catch (error) {
    failures.push(`local Companion integration: ${String(error)}`)
    process.stderr.write(`FAIL local Companion integration: ${String(error)}\\n`)
  } finally {
    await localCompanionPage.close()
  }

  // Verify that the Local AI page exposes a clear setup sequence and honest status explanation.
  const localAiGuidePage = await browser.newPage({ viewport: { width: 390, height: 844 } })
  try {
    const response = await localAiGuidePage.goto(new URL('/models/local/runtime', baseUrl).toString(), {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    assert.equal(response?.status(), 200, 'local AI guide: page should load')
    await localAiGuidePage.getByRole('heading', { name: 'Start here · 4 steps' }).waitFor({ state: 'visible' })
    await localAiGuidePage.getByText(/Connected only means Avenra can read the runtime model list/).waitFor({ state: 'visible' })
    process.stdout.write('PASS local AI guide explains setup and connection status\\n')
  } catch (error) {
    failures.push(`local AI setup guide: ${String(error)}`)
    process.stderr.write(`FAIL local AI setup guide: ${String(error)}\\n`)
  } finally {
    await localAiGuidePage.close()
  }

// Verify that a guest inquiry survives a full page reload in browser IndexedDB.
  const persistencePage = await browser.newPage({ viewport: { width: 390, height: 844 } })
  try {
    const response = await persistencePage.goto(new URL('/workspace/new', baseUrl).toString(), {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    assert.equal(response?.status(), 200, 'session persistence: new inquiry page should load')
    const welcome = persistencePage.getByRole('button', { name: 'Start learning' })
    await welcome.waitFor({ state: 'visible', timeout: 5_000 }).catch(() => undefined)
    if (await welcome.isVisible().catch(() => false)) await welcome.click()
    const topic = `IndexedDB persistence smoke ${Date.now()}`
    await persistencePage.locator('textarea').first().fill(topic)
    await persistencePage.locator('form').first().locator('button[type="submit"]').click()
    await persistencePage.waitForURL((url) => url.pathname.startsWith('/workspace/') && url.pathname !== '/workspace/new', { timeout: 15_000 })
    await persistencePage.reload({ waitUntil: 'domcontentloaded', timeout: 30_000 })
    await persistencePage.getByText(topic, { exact: false }).first().waitFor({ state: 'visible', timeout: 15_000 })

    // Walk all seven stages by URL state, reloading between each stage to exercise session recovery.
    for (const stage of ['encounter', 'think', 'attempt', 'investigate', 'challenge', 'verify', 'reflect']) {
      await persistencePage.evaluate((nextStage) => { window.location.hash = nextStage }, stage)
      await persistencePage.reload({ waitUntil: 'domcontentloaded', timeout: 30_000 })
      await persistencePage.locator(`#stage-title-${stage}`).waitFor({ state: 'visible', timeout: 15_000 })
      await delay(150)
    }
    process.stdout.write('PASS seven-stage journey restores the selected stage after reload\\n')

    const savedCount = await persistencePage.evaluate(() => new Promise((resolve, reject) => {
      const request = indexedDB.open('avenra-local-data', 1)
      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const transaction = request.result.transaction('learning-sessions', 'readonly')
        const countRequest = transaction.objectStore('learning-sessions').count()
        countRequest.onsuccess = () => resolve(countRequest.result)
        countRequest.onerror = () => reject(countRequest.error)
      }
    }))
    assert.ok(savedCount >= 1, 'session persistence: IndexedDB should contain the saved inquiry')
    process.stdout.write('PASS browser persistence survives reload\\n')

    // Verify the explicit no-source path through the real Investigate and Verify UI.
    await persistencePage.evaluate(() => { window.location.hash = 'investigate' })
    await persistencePage.reload({ waitUntil: 'domcontentloaded', timeout: 30_000 })
    await persistencePage.locator('#stage-title-investigate').waitFor({ state: 'visible', timeout: 15_000 })
    await persistencePage.getByRole('button', { name: 'Add', exact: true }).click()
    await persistencePage.getByRole('textbox', { name: 'Questions to investigate 1' }).fill(
      'Where is the original announcement, who published it, and when?'
    )
    await persistencePage.getByRole('button', { name: 'Add a note' }).click()
    await persistencePage.getByRole('textbox', { name: 'Working notes 1' }).fill(
      'NO-SOURCE-EVIDENCE-SMOKE: I could not find a relevant dated source. The author and original publication date remain unknown.'
    )
    const noSourceSwitch = persistencePage.getByRole('switch', { name: 'I could not find a relevant source' })
    await noSourceSwitch.click()
    assert.equal(await noSourceSwitch.getAttribute('aria-checked'), 'true',
      'Investigate: the learner must explicitly acknowledge that no relevant source was found')
    const investigateContinue = persistencePage.getByRole('button', { name: 'Continue', exact: true })
    assert.equal(await investigateContinue.isDisabled(), false,
      'Investigate: an explicit no-source outcome with a question and working note should be allowed')
    await investigateContinue.click()
    await persistencePage.locator('#stage-title-challenge').waitFor({ state: 'visible', timeout: 15_000 })
    await delay(500)

    await persistencePage.evaluate(() => { window.location.hash = 'verify' })
    await persistencePage.reload({ waitUntil: 'domcontentloaded', timeout: 30_000 })
    await persistencePage.locator('#stage-title-verify').waitFor({ state: 'visible', timeout: 15_000 })
    await persistencePage.getByRole('button', { name: 'Insufficient Evidence', exact: true }).click()
    await persistencePage.getByRole('textbox', { name: 'Justification' }).fill(
      'I cannot determine whether the claim is true because I could not identify a reliable, dated source to assess it.'
    )
    const verifyNoSourceSwitch = persistencePage.getByRole('switch', { name: 'I could not verify a source for this claim' })
    await verifyNoSourceSwitch.click()
    assert.equal(await verifyNoSourceSwitch.getAttribute('aria-checked'), 'true',
      'Verify: the no-source acknowledgement should be available only with Insufficient Evidence')
    const verifyContinue = persistencePage.getByRole('button', { name: 'Continue', exact: true })
    assert.equal(await verifyContinue.isDisabled(), false,
      'Verify: Insufficient Evidence with a justification and explicit no-source acknowledgement should be allowed')
    await verifyContinue.click()
    await persistencePage.locator('#stage-title-reflect').waitFor({ state: 'visible', timeout: 15_000 })
    await delay(500)

    await persistencePage.evaluate(() => { window.location.hash = 'investigate' })
    await persistencePage.reload({ waitUntil: 'domcontentloaded', timeout: 30_000 })
    await persistencePage.locator('#stage-title-investigate').waitFor({ state: 'visible', timeout: 15_000 })
    assert.equal(
      await persistencePage.getByRole('switch', { name: 'I could not find a relevant source' }).getAttribute('aria-checked'),
      'true',
      'Investigate: the explicit no-source acknowledgement must persist after reload'
    )

    await persistencePage.evaluate(() => { window.location.hash = 'verify' })
    await persistencePage.reload({ waitUntil: 'domcontentloaded', timeout: 30_000 })
    await persistencePage.locator('#stage-title-verify').waitFor({ state: 'visible', timeout: 15_000 })
    assert.equal(
      await persistencePage.getByRole('switch', { name: 'I could not verify a source for this claim' }).getAttribute('aria-checked'),
      'true',
      'Verify: the explicit no-source acknowledgement must persist after reload'
    )
    process.stdout.write('PASS no-source investigation and Insufficient Evidence can be completed and restored after reload\\n')

    // Verify the opt-in saved-work context reaches the local Companion worker.
    await persistencePage.route('**/workers/local-model.worker.js', (route) => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `
        self.postMessage({ type: 'status', message: 'Browser model worker ready.' });
        self.onmessage = (event) => {
          if (event.data.type === 'load') {
            self.postMessage({ type: 'loaded', modelId: event.data.modelId, device: event.data.device });
          }
          if (event.data.type === 'generate') {
            self.postMessage({ type: 'token', text: event.data.prompt });
            self.postMessage({ type: 'result', text: event.data.prompt });
          }
        };
      `,
    }))
    await persistencePage.goto(new URL('/companion', baseUrl).toString(), {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    const contextToggle = persistencePage.getByRole('checkbox', {
      name: /Attach Dashboard & saved Avenra work to Companion messages/,
    })
    await contextToggle.waitFor({ state: 'visible', timeout: 15_000 })
    await assert.doesNotReject(async () => {
      const started = Date.now()
      while (await contextToggle.isDisabled()) {
        if (Date.now() - started > 10_000) throw new Error('Saved-work context toggle remained disabled.')
        await delay(150)
      }
    })
    assert.equal(await contextToggle.isChecked(), false,
      'Companion: saved-work context must remain opt-in by default')
    await persistencePage.getByRole('button', { name: /Qwen 2\\.5/ }).click()
    await persistencePage.getByRole('heading', { name: 'Choose your on-device learning model' }).waitFor({ state: 'visible' })
    await persistencePage.getByRole('button', { name: 'Load selected model' }).click()
    await persistencePage.getByText(/Ready on (this device|wasm|webgpu)/i).waitFor({ state: 'visible', timeout: 10_000 })
    await persistencePage.getByRole('dialog').getByRole('button', { name: 'Close' }).click()
    await contextToggle.check()
    await persistencePage.getByText('Local workspace context will be attached to outgoing messages.').waitFor({ state: 'visible' })
    await persistencePage.locator('#companion-composer').fill('Review my saved inquiry and identify one limitation.')
    await persistencePage.getByRole('button', { name: 'Send message' }).click()
    await persistencePage.getByText(/Explicitly attached Avenra dashboard and saved-work context/).waitFor({
      state: 'visible',
      timeout: 15_000,
    })
    const companionOutput = await persistencePage.locator('body').innerText()
    assert.ok(companionOutput.includes('NO-SOURCE-EVIDENCE-SMOKE'),
      'Companion: the attached local context must include the specific saved inquiry note')
    assert.ok(companionOutput.includes('"noRelevantSourcesFound":true'),
      'Companion: the attached record must preserve the explicit no-source Investigate outcome')
    assert.ok(companionOutput.includes('"noSourcesVerified":true'),
      'Companion: the attached record must preserve the explicit no-source Verify outcome')
    assert.equal(companionOutput.includes('Vercel AI Gateway'), false,
      'Companion: saved-work review must remain on the local worker path')
    process.stdout.write('PASS Companion requires opt-in and receives the saved inquiry context through its local worker\\n')

    await persistencePage.goto(new URL('/preferences', baseUrl).toString(), {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    await persistencePage.getByRole('tab', { name: 'Privacy & data' }).click()
    const [download] = await Promise.all([
      persistencePage.waitForEvent('download'),
      persistencePage.getByRole('button', { name: 'Export JSON' }).click(),
    ])
    const exportPath = await download.path()
    assert.ok(exportPath, 'privacy export: browser should produce a downloadable file')
    const exported = JSON.parse(await readFile(exportPath, 'utf8'))
    assert.ok(
      JSON.stringify(exported).includes(topic),
      'privacy export: JSON should contain the saved inquiry'
    )
    process.stdout.write('PASS browser session export includes saved inquiry\\n')

    await persistencePage.getByRole('button', { name: 'Clear all sessions' }).click()
    await persistencePage.getByRole('button', { name: 'Clear all sessions' }).click()
    const remainingSessions = await persistencePage.evaluate(() => new Promise((resolve, reject) => {
      const request = indexedDB.open('avenra-local-data', 1)
      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const transaction = request.result.transaction('learning-sessions', 'readonly')
        const countRequest = transaction.objectStore('learning-sessions').count()
        countRequest.onsuccess = () => resolve(countRequest.result)
        countRequest.onerror = () => reject(countRequest.error)
      }
    }))
    assert.equal(remainingSessions, 0, 'privacy clear: IndexedDB should contain no saved inquiries')
    process.stdout.write('PASS browser session clear removes saved inquiry\\n')
  } catch (error) {
    failures.push(`browser persistence: ${String(error)}`)
    process.stderr.write(`FAIL browser persistence: ${String(error)}\\n`)
  } finally {
    await persistencePage.close()
  }

  } finally {
    await browser.close()
    if (server && !server.killed) server.kill('SIGTERM')
  }

  if (failures.length) {
    throw new Error(`Browser smoke tests failed (${failures.length}):\n${failures.join('\n')}`)
  }
  process.stdout.write(`\nPassed ${routes.length * 2} route/viewport smoke checks.\n`)
}

main().catch((error) => {
  process.stderr.write(`${String(error)}\n`)
  process.exitCode = 1
})
