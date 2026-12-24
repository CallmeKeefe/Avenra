# Avenra — Product Research

**Research question:** Which evidence-informed interventions can help students and adults form independent judgements, evaluate digital information, learn durably, and keep control of how AI supports them — and what are the limits of that evidence?

**Scope:** Sources were checked on **2026-12-24** by fetching publisher/PubMed pages or abstracts where available, plus secondary summaries for a working paper. This document separates systematic reviews/meta-analyses, experiments, observational/correlational evidence, and conceptual books. It records limitations and confidence so the product never turns a correlation into a promise.

> **Important:** There is no direct outcome evidence yet that Avenra's specific UI produces learning gains. The implications below are design constraints drawn from adjacent research. Testing Avenra itself is a separate evaluation task (D-016).

---

## 1. Evidence quality key

| Label | Meaning |
|---|---|
| **Meta-analysis / review** | Quantitative synthesis of multiple experiments; strongest for overall effect, still limited by included studies |
| **Experiment** | Randomised or controlled manipulation; stronger for causation in its setting |
| **Correlational** | Observed association; direction of causation is not established |
| **Conceptual** | Book/theory/framework; useful for design vocabulary, not an effect estimate |
| **Confidence in implication** | How directly the finding supports a specific Avenra design choice (High / Medium / Low) |

---

## 2. Findings by theme

### 2.1 Media literacy and misinformation resilience

**Research question:** Do media-literacy interventions improve people's ability to resist misinformation?

- **Source:** Huang, G., Jia, W., & Yu, W. (2024). *Media literacy interventions improve resilience to misinformation: A meta-analytic investigation of overall effect and moderating factors.* Communication Research. DOI: [10.1177/00936502241288103](https://doi.org/10.1177/00936502241288103)
- **Design / population:** Meta-analysis of 49 experimental studies (N = 81,155); mostly college students and adult crowdsourced samples.
- **Findings:** Overall improvement in resilience to misinformation **d = 0.60**; reduced belief in misinformation **d = 0.27**; improved misinformation discernment **d = 0.76**; reduced sharing **d = 1.04**. Multiple sessions outperformed a single session (belief reduction d = 0.58 vs 0.23); effects differed by cultural context and sample type; intervention modality (text/image, video, game) did not differ significantly.
- **Limitations:** Most primary studies measured short-term outcomes; few delayed tests; two research groups contributed many studies; the authors caution that misinformation warnings can have **negative spill-over** (increased distrust in real news) and that generalisation to real-world settings needs care.
- **Product implication:** Teach technique recognition through repeated, varied cases rather than a one-off game; do not train indiscriminate scepticism; avoid promising lasting change from one session.
- **Confidence in implication:** High for "teach discernment techniques with practice"; Medium for long-term durability.

**Related experiment (classroom game):** Axelsson, C.-A. W., Nygren, T., Roozenbeek, J., & van der Linden, S. (2024). *Bad News in the civics classroom.* Journal of Research on Technology in Education. DOI: [10.1080/15391523.2024.2338451](https://doi.org/10.1080/15391523.2024.2338451). Quasi-experiment with 516 upper-secondary students in 26 Swedish civics classrooms; playing a manipulation-technique game improved reliability ratings of manipulative vs credible posts (**d = 0.30**) without lowering ratings of credible posts; effects held across individual, pair and whole-class conditions. Limitations: ratings of social-media headlines, not full articles; short-term; one country; ~35% of the content-analysis sub-sample did not improve. **Implication:** interactive "create/investigate" practice with feedback is plausible and engaging; label constructed examples clearly.

**Caution on durability:** Capewell, G., Maertens, R., Remshard, M., van der Linden, S., Compton, J., Lewandowsky, S., & Roozenbeek, J. (2024). *Misinformation interventions decay rapidly without an immediate posttest.* Journal of Applied Social Psychology. DOI: [10.1111/jasp.13049](https://doi.org/10.1111/jasp.13049) — cited in Huang et al. (2024). **Implication:** schedule repeated practice and retrieval; do not claim durable learning from a single case.

### 2.2 Psychological inoculation ("prebunking") and scepticism

- **Source:** Simchon, A., Zipori, T., Teitelbaum, L., Lewandowsky, S., & van der Linden, S. (2025). *A signal detection theory meta-analysis of psychological inoculation against misinformation.* Current Opinion in Psychology. DOI: [10.1016/j.copsyc.2025.102194](https://doi.org/10.1016/j.copsyc.2025.102194)
- **Design / population:** Re-analysis of 33 inoculation experiments (N = 37,025), hierarchical Bayesian signal-detection model; mostly US/UK/Western Europe samples; gamified, video and hybrid interventions.
- **Findings:** Inoculation improved **discrimination** between reliable and manipulative content (within-person median d′ gain = 0.29; between-person 0.31) while **response bias did not shift meaningfully** — participants did not become uniformly sceptical.
- **Limitations:** Technique-based interventions only; self-report/Likert ratings of headlines; corpus largely from an extended research group (preregistered); samples skewed Western.
- **Product implication:** Media Detective should train discrimination between reliable and unreliable content and include **credible examples** in practice so that the goal is calibrated trust, not blanket "fake".
- **Confidence in implication:** High.

### 2.3 Short-form video, attention and mood

- **Source:** Nguyen, L., Walters, J., Paul, S., et al. (2025). *Feeds, feelings, and focus: A systematic review and meta-analysis examining the cognitive and mental health correlates of short-form video use.* Psychological Bulletin, 151(9), 1125–1146. DOI: [10.1037/bul0000498](https://doi.org/10.1037/bul0000498)
- **Design / population:** 71 studies, N = 98,299; youth and adult samples; varied platforms.
- **Findings:** Heavier short-form video use was associated with poorer cognition (mean **r = −0.34**; attention −0.38; inhibitory control −0.41) and poorer mental health (mean **r = −0.21**; stress −0.34; anxiety −0.33). Not associated with body image or self-esteem. Consistent across age groups and platforms.
- **Limitations:** Largely **correlational/cross-sectional**; direction not established; few studies on memory or reasoning; the authors call for more research on content types.
- **Product implication:** Do not claim short-form video permanently damages the brain; explain recommendation incentives and help learners audit their own voluntary habits without shame. Attention Lab is deferred (Phase 4).
- **Confidence in implication:** Medium (for careful framing), High (against causal claims).

### 2.4 Algorithmic feeds and what people actually see

- **Source:** Guess, A. M., Malhotra, N., Pan, J., et al. (2023). *How do social media feed algorithms affect attitudes and behavior in an election campaign?* Science, 381(6656), 398–404. DOI: [10.1126/science.abp9364](https://doi.org/10.1126/science.abp9364)
- **Design / population:** Large field experiment on Facebook and Instagram during the 2020 US election campaign; users' default ranked feeds were replaced with reverse-chronological feeds.
- **Findings:** Changing the feed changed **exposure** (political and untrustworthy content mix) and **reduced time and engagement**, but had **no measurable effect** on issue or affective polarisation, political knowledge or participation.
- **Limitations:** One election, two platforms, one country; "no measurable effect" is not "no effect"; not a test of every recommendation system or outcome.
- **Product implication:** Present recommendation systems as a design choice that shapes exposure without overstating their power to change beliefs. Ask learners to inspect incentives and base rates rather than claiming algorithms "control" minds.
- **Confidence in implication:** Medium–High.

### 2.5 The Dead Internet Theory as a claim to investigate

- **Sources:**
  - Varol, O., Ferrara, E., Davis, C. A., Menczer, F., & Flammini, A. (2017). *Online human-bot interactions: Detection, estimation, and characterization.* ICWSM; [arXiv:1703.03107](https://arxiv.org/abs/1703.03107).
  - Allen, J., Howland, B., Mobius, M., Rothschild, D., & Watts, D. J. (2020). *Evaluating the fake news problem at the scale of the information ecosystem.* Science Advances, 6, eaay3539. (Cited in Simchon et al., 2025; no DOI independently verified in this pass.)
  - Guess et al. (2023), above.
- **Design / findings:**
  - Varol et al. built a classifier from over a thousand Twitter features and **estimated 9%–15% of active Twitter accounts were bots** — a substantial minority on one platform at one time.
  - Allen et al. argue that people's **news diets are dominated by a small number of mainstream sources**, and misinformation is a small share of overall news consumption in the data they examined.
  - Guess et al. show ranking choices change what appears in feeds.
- **Limitations:** Bot estimates are classifier-based, platform- and period-specific; Allen et al. is US-focused and about **consumption**, not all online activity; no peer-reviewed study establishes "most of the internet is artificial".
- **Product implication:** Treat "Is the internet becoming artificial?" as an investigation with evidence for and against; separate "automation exists and synthetic content is cheaper" from "most of the internet is fake".
- **Confidence in implication:** High (that the strong claim is not established).

### 2.6 Lateral reading and source evaluation

- **Sources:**
  - Wineburg, S., & McGrew, S. (2019). *Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information.* Teachers College Record, 121(11), 1–40. DOI: [10.1177/016146811912101102](https://doi.org/10.1177/016146811912101102)
  - Breakstone, J., Smith, M., Connors, P., Ortega, T., Kerr, D., & Wineburg, S. (2021). *Lateral reading: College students learn to critically evaluate internet sources in an online course.* HKS Misinformation Review, 2(1). DOI: [10.37016/mr-2020-56](https://doi.org/10.37016/mr-2020-56) (listed in Huang et al., 2024)
  - Guess, A. M., Lerner, M., Lyons, B., et al. (2020). *A digital media literacy intervention increases discernment between mainstream and false news in the United States and India.* PNAS, 117(27), 15536–15545. DOI: [10.1073/pnas.1920498117](https://doi.org/10.1073/pnas.1920498117) (listed in Huang et al., 2024)
- **Design / findings:** Wineburg & McGrew compared professional fact-checkers, historians and students evaluating unfamiliar websites. Fact-checkers were more accurate and often **left the page** to investigate who ran a site ("lateral reading") rather than judging its own signals. Guess et al. (2020) found a short digital media-literacy intervention improved discernment of mainstream vs false news in the US and India.
- **Limitations:** Small expert samples; cross-cultural effects vary; website tasks differ from real feeds.
- **Product implication:** Build investigation checklists around leaving the page: who is behind the source, when was it published, independence, track record, corrections.
- **Confidence in implication:** High.

### 2.7 Confidence, overconfidence and analytic reasoning

- **Sources:**
  - Pennycook, G., & Rand, D. G. (2019). *Lazy, not biased: Susceptibility to partisan fake news is better explained by lack of reasoning than by motivated reasoning.* Cognition, 188, 39–50. DOI: [10.1016/j.cognition.2018.06.011](https://doi.org/10.1016/j.cognition.2018.06.011)
  - Lyons, B. A., Montgomery, J. M., Guess, A. M., Nyhan, B., & Reifler, J. (2021). *Overconfidence in news judgments is associated with false news susceptibility.* PNAS, 118(23), e2019527118. DOI: [10.1073/pnas.2019527118](https://doi.org/10.1073/pnas.2019527118)
- **Findings:** Pennycook & Rand found analytic-thinking tendency predicted better headline discernment; susceptibility was better explained by insufficient reasoning than partisan motivation. Lyons et al. found overconfidence in one's news-judgement accuracy was associated with greater susceptibility to false news.
- **Limitations:** Correlational and survey/experimental mixtures; "analytic thinking" measures have debates; overconfidence measures depend on calibration tasks; not evidence that confident speakers are always wrong.
- **Product implication:** Ask for confidence before and after; treat calibration (confidence vs accuracy) as a learning signal, not a score. Avoid "confident = unknowledgeable" as a rule.
- **Confidence in implication:** Medium–High.

### 2.8 Conformity, social proof and FOMO

- **Sources:**
  - Asch, S. E. (1956). *Studies of independence and conformity: I. A minority of one against a unanimous majority.* Psychological Monographs, 70(9). DOI: [10.1037/h0093718](https://doi.org/10.1037/h0093718)
  - Przybylski, A. K., Murayama, K., DeHaan, C. R., & Gladwell, V. (2013). *Motivational, emotional, and behavioral correlates of fear of missing out.* Computers in Human Behavior, 29(4), 1841–1848. DOI: [10.1016/j.chb.2013.02.014](https://doi.org/10.1016/j.chb.2013.02.014)
  - Cialdini, R. B. (2007). *Influence: The Psychology of Persuasion* (book, conceptual).
- **Findings:** In Asch's line-judgement experiments a substantial share of participants conformed at least once to a unanimous, visibly wrong majority. Przybylski et al. developed a FOMO scale; higher FOMO was associated with lower need satisfaction and mood and more social-media engagement. Cialdini documents social proof as a general persuasion principle.
- **Limitations:** Lab conformity tasks with confederates; FOMO evidence is largely correlational survey data; not everyone conforms, and conformity varies with unanimity and stakes.
- **Product implication:** Opinion Arena modes (Social Pressure Simulator, FOMO Decision Lab) test whether agreement is being treated as evidence, and separate wants, fears, expectations and evidence.
- **Confidence in implication:** Medium–High for classroom illustration; Medium for transfer to online life.

### 2.9 Truthful but misleading content (paltering and cherry-picking)

- **Source:** Rogers, T., Zeckhauser, R., Gino, F., Norton, M. I., & Schweitzer, M. E. (2017). *Artful paltering: The risks and rewards of using truthful statements to mislead others.* Journal of Personality and Social Psychology. DOI: [10.1037/pspi0000081](https://doi.org/10.1037/pspi0000081)
- **Design / findings:** Series of negotiation experiments. "Paltering" — using true statements to create a false impression — was common; when discovered it damaged trust.
- **Limitations:** Negotiation contexts; not every omission is intentional; does not quantify prevalence on social media.
- **Real-text case built for Media Detective:** Huang et al. (2024) report a positive overall effect (d = 0.60) and discuss possible "negative spill-over effects" such as warnings increasing distrust in real news. Quoting only the caveat is literally accurate and misrepresents the study.
- **Product implication:** Teach learners to ask "what was left out?" and to read the abstract/conclusion beside a quote.
- **Confidence in implication:** High.

### 2.10 AI dependence and human agency

- **Source:** Bastani, O., Bastani, H., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2024). *Generative AI can harm learning.* Wharton School working paper. **Status:** working paper, not yet peer-reviewed; details below come from the paper's public abstract/secondary summaries, not a re-analysis.
- **Design / findings (as reported):** Randomised field experiment with high-school mathematics students. Access to a general-purpose GPT-4 interface improved performance on practice problems (~48%) but reduced performance on subsequent unassisted exams (~17%); a safeguarded "GPT Tutor" version mitigated the harm while still improving practice.
- **Limitations:** Working paper; one subject, setting and tool version; results may not generalise; exam-score effects are short-term.
- **Product implication:** Default to independent attempt / hint-first support, but never withhold a complete explanation the learner explicitly requests. Companion's Explain Clearly mode and the Arena/Detective flows work without AI.
- **Confidence in implication:** Medium (single line of evidence; consistent with the product's principle).

### 2.11 Metacognition, self-regulated learning, retrieval and transfer

- **Sources (conceptual/classic; books and foundational papers):**
  - Flavell, J. H. (1979). *Metacognition and cognitive monitoring.* American Psychologist, 34(10), 906–911 (conceptual).
  - Zimmerman, B. J. (2002). *Becoming a self-regulated learner: An overview.* Theory Into Practice, 41(2), 64–70 (review).
  - Roediger, H. L., & Karpicke, J. D. (2006). *Test-enhanced learning: Taking memory tests improves long-term retention.* Psychological Science, 17(3), 249–255 (experiments).
  - Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). *Improving students' learning with effective learning techniques.* Psychological Science in the Public Interest, 14(1), 4–58 (review; practice testing and distributed practice rated high utility).
- **Findings:** Metacognitive monitoring and regulation (planning, monitoring, evaluating, adapting) is central to self-regulated learning. Retrieval practice and spaced/distributed practice reliably improve durable retention compared with rereading; transfer is harder and needs varied contexts.
- **Limitations:** General learning-science findings; direct evidence for a particular journaling UI is absent.
- **Product implication:** Capture initial understanding, confidence, assumptions, attempts, counterarguments, revision and reflection; reuse learner notes verbatim; add optional transfer prompts and revisit notes; avoid interrogation.
- **Confidence in implication:** High for principles; Medium for UI specifics.

### 2.12 Long-term memory, provenance and portability

- **Sources:**
  - Wu, D., Wang, H., Yu, W., Zhang, Y., Chang, K.-W., & Yu, D. (2025). *LongMemEval: Benchmarking chat assistants on long-term interactive memory.* ICLR 2025; [arXiv:2410.10813](https://arxiv.org/abs/2410.10813)
  - Ecker, U. K. H., Lewandowsky, S., Cook, J., et al. (2022). *The psychological drivers of misinformation belief and its resistance to correction.* Nature Reviews Psychology, 1, 13–29. DOI: [10.1038/s44159-021-00006-y](https://doi.org/10.1038/s44159-021-00006-y) (listed in Huang et al., 2024)
  - Provider data-export documentation: [OpenAI](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data), [Anthropic](https://support.claude.com/en/articles/9450526-export-your-claude-data), [Google Gemini](https://support.google.com/gemini/answer/16920332), [Obsidian storage](https://obsidian.md/help/How%20Obsidian%20stores%20data), [Discord OAuth](https://docs.discord.com/developers/topics/oauth2)
- **Findings:** LongMemEval defines five tested abilities: information extraction, multi-session reasoning, knowledge updates, temporal reasoning, and abstention when information is missing — establishing that memory quality must be evaluated on these dimensions, not assumed. Major AI providers support user-initiated data exports; Obsidian stores notes as local Markdown files, making them portable.
- **Limitations:** LongMemEval is a benchmark for chat assistants, not a guarantee for Avenra's design; exporting formats change over time; no connector implementation has been tested here.
- **Product implication:** Memory design must be source-linked, inspectable, correctable, deletable, permissioned and evaluated. Connector design should start with user-initiated exports (ChatGPT/Claude/Gemini) and Markdown (Obsidian); never claim personal-history access where APIs don't provide it.
- **Confidence in implication:** High for design requirements; Low for any claim that persistence works now (it does not exist in this build).

### 2.13 Unverified or brief-reported items

- The task brief mentions **"a 2025 study of 459 upper-secondary students found no significant sustained improvement at three months from several isolated interventions."** This specific study was **not independently verified** in this pass; the design caution (durability is uncertain) is supported by the Huang et al. (2024) limitations and Capewell et al. (2024).
- Claims about "AI detector" accuracy are intentionally not quantified: detectors are probabilistic; no number is asserted in the product or docs.
- Any statistics for the Dead Internet Theory beyond Varol et al. (2017) and the cited papers were deliberately not used.

---

## 3. What this means for Phase 1 (traceability)

| Product decision | Research basis |
|---|---|
| Opinion Arena asks for a position and confidence **before** perspectives; four outcomes including retain and suspend | Metacognition/self-regulated learning; Asch conformity; Pennycook & Rand; calibration (Lyons et al.) |
| Arena challenges use "if you agree / if you disagree" and named assumptions instead of telling users what to think | Ecker et al.; Cialdini; Galef; Bastani et al. (agency) |
| Steelman, Social Pressure Simulator and FOMO Decision Lab modes | Asch; Przybylski et al.; Cialdini; Axelsson et al. (active practice) |
| Media Detective case files cite real publications and separate established / uncertain / unsupported | Huang et al.; Simchon et al.; Wineburg & McGrew; Rogers et al. |
| Practice includes credible and ambiguous examples, not only manipulation | Simchon et al. (discrimination without blanket scepticism) |
| "Is the internet becoming artificial?" treats Dead Internet Theory as a hypothesis | Varol et al.; Allen et al.; Guess et al. |
| Synthetic media guidance avoids detector claims; teaches provenance | Ecker et al.; Varol et al.; no validated detector evidence |
| Teach Avenra stores explicit preferences only; no inferred traits | User-control requirement; privacy principles; LongMemEval abstention spirit |
| Companion Explain Clearly overrides hint-first for one chat; "never withhold an explanation" | Bastani et al. caution about over-scaffolding; user agency |
| Memory and Connectors are prototypes with capabilities and labels | LongMemEval; provider export docs; Obsidian local Markdown |
| No causal claims or "brain training" promises in UI | Limitations in every source above |

---

## 4. Claims Avenra will not make

- That using Avenra improves grades, intelligence or attention (no outcome evaluation yet).
- That short-form video permanently harms the brain or that "all entertainment is bad".
- That a recommendation algorithm fully controls what someone believes.
- That AI detectors reliably prove content is synthetic or authentic.
- That bot estimates equal a census of the internet.
- That a single intervention or game produces lasting immunity to misinformation.
- That memory or connectors work in this build (neither is implemented).
- That any "optimal" learning style or personality profile has been inferred.

---

## 5. Sources checked (2026-12-24)

| Source | Access | Notes |
|---|---|---|
| Huang, Jia & Yu (2024), Communication Research | Publisher page/abstract fetched | Figures checked against abstract and results text |
| Simchon et al. (2025), Current Opinion in Psychology | PubMed page fetched | Design, N, result directions checked |
| Nguyen et al. (2025), Psychological Bulletin | PubMed page fetched | Effect sizes and correlational caveat checked |
| Axelsson et al. (2024), JRTE | Taylor & Francis article fetched | N=516, d=0.30, conditions & limitations checked |
| Guess et al. (2023), Science | DOI/abstract details via search; findings summary | DOI verified: 10.1126/science.abp9364 |
| Varol et al. (2017) | arXiv listing via search | 9–15% bot estimate verified from summary |
| Wineburg & McGrew (2019); Pennycook & Rand (2019); Przybylski et al. (2013); Rogers et al. (2017); Asch (1956); Lyons et al. (2021); Qian et al. (2022) | Details/DOIs checked via search and the bibliographies of the three fetched articles | DOIs listed above; no URLs invented |
| Bastani et al. (2024) | Secondary summaries via search | Flagged as working paper; exact sample size not asserted |
| LongMemEval (2025) | arXiv/ICLR listing via search | Five abilities verified |
| Classic learning/metacognition texts | Established works; cited without DOI | Conceptual citations |
| Provider export and storage docs | URLs provided in the brief; treated as official references, not separately fetched | Connector prototypes only |

---

## 6. Next research step

Define Avenra's own evaluation (D-016): pre/post reasoning quality with a blinded rubric, evidence-label justification and source-use measures, delayed retention and transfer tasks, plus a usability/accessibility study. Engagement metrics (session time, streaks, chats) are not learning outcomes. No pilot result should be described as proof of learning gains.
