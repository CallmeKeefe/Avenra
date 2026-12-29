import assert from 'node:assert/strict'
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

        try {
          const response = await page.goto(new URL(route, baseUrl).toString(), {
            waitUntil: 'domcontentloaded',
            timeout: 30_000,
          })
          assert.ok(response, `${route}: navigation returned no response`)
          assert.equal(response.status(), 200, `${route}: expected HTTP 200, got ${response.status()}`)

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
