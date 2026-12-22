# Avenra — Research Basis

**Status:** Working document for product specification. Not a systematic review.
**Last updated:** 2026-12-20
**Purpose:** Separate what research establishes, what Avenra hypothesizes, and what is assumed — so that product claims are traceable and no unsupported evidence is used.

---

## 1. How to use this document

Avenra's product rationale draws on education, cognitive science, and misinformation research. That research informs **design hypotheses and guardrails**; it does not prove that Avenra will improve learning.

Each entry is classified as:

- **Established finding** — a peer-reviewed study, meta-analysis, or authoritative guidance document reports a result relevant to the design. "Established" means the source reports it and it is directly relevant; it does **not** mean the effect generalizes to ages 12–18, to Indonesian classrooms, or to Avenra's workflow.
- **Product hypothesis** — a design bet that should be tested with a pilot. No citation is used as proof.
- **Assumption** — something the design needs to be true but has not been verified. Assumptions must be validated or made explicit before they are relied on.

This document does not estimate percentages of AI use in education, does not claim Avenra reduces hallucinations, and does not claim that any model is locally runnable on all devices.

---

## 2. Established findings used in the specification

### 2.1 Metacognition and self-regulated learning

**S1. Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. *Theory into Practice*, 41(2), 64–70. DOI: 10.1207/s15430421tip4102_2**
- *Link:* https://doi.org/10.1207/s15430421tip4102_2
- *Finding:* Self-regulated learning is commonly described as a cyclical process with forethought (goal setting, planning, self-efficacy), performance (self-control, self-observation), and self-reflection (self-evaluation, attribution, self-reaction) phases.
- *Relevance:* Supports a workflow that makes planning, in-action monitoring, and post-task reflection explicit rather than implicit. Avenra's stages are a product interpretation of this cycle, not a direct implementation of Zimmerman's model.
- *Caveat:* The model is a descriptive framework; it does not by itself establish that any particular app sequence improves learning.

**S2. Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: A meta-analysis. *Educational Psychology Review*, 30(3), 703–725. DOI: 10.1007/s10648-018-9427-5** *(DOI to be re-checked before external publication)*
- *Link:* https://doi.org/10.1007/s10648-018-9427-5
- *Finding:* A meta-analysis of self-explanation prompts/interventions reported a moderate average effect (g ≈ 0.55) across included studies.
- *Relevance:* Supports prompting students to explain reasoning in their own words as a core learning activity.
- *Caveat:* Effects vary by content, learner, and implementation; a prompt is not a guarantee of deep processing.

**S3. Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*, 14(1), 4–58. DOI: 10.1177/1529100612453266**
- *Link:* https://doi.org/10.1177/1529100612453266
- *Finding:* Practice testing and distributed practice were rated high utility; elaborative interrogation, self-explanation, and interleaved practice moderate utility; summarization, highlighting, rereading, and keyword mnemonics were rated low utility for most learners.
- *Relevance:* Informs the product's emphasis on retrieval, explanation, and repeated use rather than passive review. It does not dictate the interface.
- *Caveat:* Utility ratings are judgements based on the evidence base at the time; they are learner- and material-dependent.

### 2.2 Cognitive offloading and AI-assisted reasoning

**S4. Risko, E. F., & Gilbert, S. (2016). Cognitive offloading. *Trends in Cognitive Sciences*, 20(9), 676–688.**
- *Link:* https://scholar.google.com/scholar?q=%22Cognitive+offloading%22+Risko+Gilbert+2016
- *Finding:* People routinely offload cognitive work to external tools and environments; offloading can be adaptive and strategic, and it changes what people remember and attend to.
- *Relevance:* Provides the rationale for designing AI use that protects productive struggle rather than optimizing for answer delivery. It also cautions against assuming that any tool "remembers for" the student in a way that is always beneficial.
- *Caveat:* The paper is a conceptual/review synthesis; it does not measure a specific tutoring product.

**S5. Bastani, H., et al. (2025). Generative AI can harm learning. *PNAS*, 122(25). DOI: 10.1073/pnas.2422633122**
- *Link:* https://doi.org/10.1073/pnas.2422633122
- *Finding:* In a randomized study with roughly 1,000 Turkish high-school students, access to GPT-4 during practice improved practice performance substantially (reported +48%) but was associated with worse performance on an unassisted exam (reported −17%). A hint-based "GPT Tutor" version improved practice more (reported +127%) and did not show the same harm in the reported results.
- *Relevance:* Central motivation for graduated hints, student-owned attempts, and a no-AI transfer condition. It directly supports the claim that answer delivery can improve practiced performance while undermining unassisted performance.
- *Caveat:* One study, one subject domain, one model version, one country; not evidence about all AI tutors or all subjects. The preprint/preregistration and exact conditions should be checked before quoting numbers externally. (This is the same author group as a separate, non-peer-reviewed preprint with a different design — see §4.)

**S6. Buçinca, Z., Malaya, M. L., & Gajos, K. Z. (2021). To trust or to think: Cognitive forced functions can reduce overreliance on AI in AI-assisted decision-making. *Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems*. DOI: 10.1145/3449250.3463386** *(DOI to be re-checked before external publication)*
- *Link:* https://doi.org/10.1145/3449250.3463386
- *Finding:* Cognitive forcing functions that required users to engage with their own judgment before seeing an AI recommendation reduced overreliance relative to AI-only assistance; participants made better decisions but reported the task as less enjoyable, with effects moderated by individual differences such as need for cognition.
- *Relevance:* Supports requiring a student's initial reasoning before AI output, and for showing that engagement can feel harder. It warns that "more effort" is not automatically better for every learner.
- *Caveat:* Lab decision-making tasks, not a full curriculum; enjoyment effects matter for adoption.

**S7. Kasneci, E., et al. (2023). ChatGPT for good? On opportunities and challenges of large language models for education. *Learning and Individual Differences*, 103, 102274.**
- *Link:* https://scholar.google.com/scholar?q=%22ChatGPT+for+good%22+Kasneci+2023+education
- *Finding:* A commentary/review discusses opportunities (e.g., tutoring, feedback, accessibility support) and risks (hallucination, bias, over-reliance, academic integrity), and argues for critical use, guardrails, and educator design rather than prohibition or uncritical adoption.
- *Relevance:* Supports the product's stance: AI can be useful when it scaffolds thinking, but the design must address hallucination, bias, and dependence.
- *Caveat:* A commentary, not an empirical trial; recommendations are expert-oriented.

### 2.3 Evidence evaluation, misinformation, and source literacy

**S8. Wineburg, S., & McGrew, S. (2019). Lateral reading: Reading less and learning more when evaluating digital information. *Teachers College Record*, 121(11), 1–40. DOI: 10.1177/016146811912101102**
- *Link:* https://doi.org/10.1177/016146811912101102
- *Finding:* In comparisons of professional fact-checkers with students and historians, fact-checkers tended to leave a site and evaluate the source's credibility through lateral, cross-site reading; the other groups often relied on the site's own presentation and were more easily misled.
- *Relevance:* Supports teaching students to inspect sources and check who is behind them, rather than judging a page only by its appearance. Avenra's source-inspection and source-comparison features draw on this idea.
- *Caveat:* The studies involve specific populations and tasks; "lateral reading" is a strategy, not a universal guarantee.

**S9. Pennycook, G., & Rand, D. G. (2021). The psychology of fake news. *Trends in Cognitive Sciences*, 25(5), 388–402. DOI: 10.1016/j.tics.2021.02.007**
- *Link:* https://doi.org/10.1016/j.tics.2021.02.007
- *Finding:* Belief and sharing of fake news are influenced by familiarity, partisanship, and attention; people often skip deliberate evaluation, and accuracy prompts can improve the quality of sharing. Reasoning is not a simple on/off switch, and more reasoning does not always correct biased belief.
- *Relevance:* Supports showing claims and sources, prompting accuracy-focused evaluation, and not assuming that a "critical thinking" label alone changes behavior.
- *Caveat:* Much evidence concerns short-lab tasks and social-media sharing; transfer to sustained academic work is uncertain.

**S10. Lewandowsky, S., Cook, J., Ecker, U. K. H., Albarracín, D., Amazeen, M. A., Kendeou, P., Lombrozo, T., Newman, E. J., Pennycook, G., Porter, E., Rand, D. G., Rapp, D. N., Reifler, J., Roozenbeek, J., Seifert, C. M., Sinatra, G. M., Swire, B., & van der Linden, S. (2020). *The Debunking Handbook 2020*. DOI: 10.17910/b7.1182**
- *Link:* https://doi.org/10.17910/b7.1182
- *Finding:* A practitioner guide to correction and misinformation communication, recommending approaches such as leading with the fact, explaining the misleading technique, and avoiding unnecessary repetition of the myth.
- *Relevance:* Informs how Avenra presents corrections and challenges: explain why a claim is unsupported or misleading, do not over-amplify the false claim, and avoid a false-balance effect.
- *Caveat:* Guidance is informed by research but is not itself a single experimental result; recommendations are context-dependent.

**S11. Facciani, L., Apriliawati, & Weninger, C. (2024). Playing Gali Fakta: How inoculation training affects Indonesian students' perceptions of AI-generated misinformation. *Harvard Kennedy School Misinformation Review*.**
- *Link:* https://scholar.google.com/scholar?q=%22Playing+Gali+Fakta%22+inoculation+Indonesian+AI+misinformation
- *Finding:* In a randomized study with about 1,006 Indonesian students, inoculation training improved judgment of false headlines and reduced sharing intent; it did not improve judgment of factual headlines and did not change self-reported media literacy.
- *Relevance:* Directly relevant to the Indonesian initial focus and to a realistic expectation: training can improve discrimination of false content without changing self-perception or helping with true content. It argues against overclaiming "media literacy" gains.
- *Caveat:* One intervention, one population, one outcome set; short-term measures; self-report limitations.

**S12. Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys*, 55(12), Article 248. DOI: 10.1145/3571730**
- *Link:* https://doi.org/10.1145/3571730
- *Finding:* Hallucination in natural language generation is a broad, multifaceted problem with causes spanning data, model, and decoding/decision processes; the survey taxonomizes types and evaluation approaches and notes that detection and mitigation remain open problems.
- *Relevance:* Supports the no-fabricated-citations rule, provenance requirements, and the refusal to claim zero hallucination. It also supports treating retrieved content as untrusted data.
- *Caveat:* A survey, not a guarantee that any particular system will hallucinate less; it describes a problem space.

### 2.4 Learning assistance and tutoring

**S13. Kulik, J. A., & Fletcher, J. D. (2016). Effectiveness of intelligent tutoring systems: A meta-analytic review. *Review of Educational Research*, 86(1), 42–78.**
- *Link:* https://scholar.google.com/scholar?q=%22Effectiveness+of+Intelligent+Tutoring+Systems%22+Kulik+Fletcher+2016
- *Finding:* A meta-analysis of intelligent tutoring systems reported a moderate-to-large average advantage over control conditions (g ≈ 0.66) across roughly 50 studies.
- *Relevance:* Shows that structured tutoring can be effective, which supports investing in a guided workflow rather than a generic chatbot.
- *Caveat:* ITS are highly structured systems, not open-ended assistants; the average hides variation by content, learner, and comparison condition.

---

## 3. Product hypotheses (not proven)

These are design bets. They should be stated as hypotheses in any pilot report, not as findings.

- **H1 — Graduated hints reduce harmful offloading.** A hint ladder (question → nudge → partial guidance → explanation on request) should improve unassisted transfer compared with answer-first assistance. *Test:* randomized or matched pilot with a no-AI or answer-first condition and a transfer task.
- **H2 — Student-recorded initial reasoning before AI output reduces overreliance.** Requiring a position and rationale before any AI reply should reduce acceptance of AI conclusions without reducing task success. *Test:* measure acceptance, reasoning quality, and transfer.
- **H3 — Visible initial/final reasoning with reasons (not a change score) improves reflection.** Comparing reasoning, rather than rewarding agreement, should help students notice continuity and revision. *Test:* rubric-scored reflection and interview data.
- **H4 — Source provenance and explicit "Insufficient Evidence" states improve calibration.** Showing what was retrieved, what was not, and why a claim is unsupported should improve discrimination between Supported, Contradicted, Mixed / Contested (one label), and Insufficient Evidence claims. *Test:* claim-assessment tasks with ground truth.
- **H5 — Transfer without AI is the right independence measure.** A short no-AI task after a session is a more meaningful independence indicator than self-report. *Test:* compare transfer performance and self-reported confidence.
- **H6 — English/Indonesian parity is achievable in the core workflow.** Careful translation and review can preserve usability and meaning across both languages. *Test:* parallel usability and comprehension checks.

---

## 4. Assumptions and claims deliberately excluded

### Assumptions to validate

- **A1.** Middle/high-school students in the initial community can use a browser-based workflow on commonly available devices and networks. *Not verified by user research.*
- **A2.** Students will tolerate prompts that ask for their own reasoning before receiving help, at least in a guided pilot. *Not verified.*
- **A3.** A guest, local-first mode is acceptable to students, teachers, and the competition context. *Not verified.*
- **A4.** Indonesian translation and review can maintain the pedagogical meaning of the workflow. *Not verified by a native-speaker review yet.*
- **A5.** The competition's judging criteria reward a coherent, demonstrable workflow more than a broad feature set. *Based on the published rubric summary in `COMPETITION_PLAN.md`, not a guarantee.*

### Claims deliberately not made

- **No claim of zero hallucination.** Models can produce false content; the design must show uncertainty, provenance, and verification paths.
- **No claim that local models cannot hallucinate**, and no claim that all devices can run all models. Local AI is a later, hardware-aware phase with no downloads or model claims in V1.
- **No claim that Avenra has been proven to improve learning.** A hackathon pilot can demonstrate feasibility and generate hypotheses, not causal long-term impact.
- **No claim that popularity, engagement, or a confident tone is evidence of truth.**
- **No claim that one disagreeing source makes an argument false.** A single counter-source is evidence to examine, not a verdict.
- **No claim that a person is a bot or AI-generated.** Bot/automated-account detection is out of scope and not a product claim.

### Excluded or unverified research claims

- A circulated claim that a 2025 *Science* study of Taiwanese high-school students found that students using AI were more likely to stop trying hard problems **could not be verified** and is excluded from this document. A different Bastani et al. preprint (arXiv:2608.16907, not peer-reviewed, roughly 770 students across 10 Taipei high schools, comparing LLM-guided and fixed problem sequences) exists; its design and findings are not used here, and the direction of any "effort" result in the circulated claim may be reversed or conflated with a separate effort study. Treat the circulated claim as unverified.
- A search result attributed a self-explanation prompt paper to Samtani ("Self-explanation Prompts in STEM," *American Journal of Computer Science and Technology*, 2026, DOI 10.11648/j.ajcst.20260901.13, N=150, ages 10–50). That attribution conflicts with the established self-explanation meta-analysis (S2) and the source is a lower-tier journal; it is **not used** as support. The verified meta-analysis in S2 is used instead.

---

## 5. Evidence gaps

1. No direct evidence exists for Avenra's exact seven-stage workflow, hint ladder, or reflection design.
2. Most cited research concerns laboratory tasks, specific subjects, or other populations; generalization to Indonesian middle/high-school students is an assumption.
3. There is no pilot data yet on learning, transfer, calibration, or engagement.
4. Long-term effects, developmental differences by age, and equity effects are not established by the sources cited here.
5. The evidence retrieval path and its effect on source evaluation are untested in Avenra.

---

## 6. Source list (for traceability)

| # | Source | Type | Link |
|---|---|---|---|
| S1 | Zimmerman (2002), *Theory into Practice* | Review/framework | https://doi.org/10.1207/s15430421tip4102_2 |
| S2 | Bisra et al. (2018), *Educational Psychology Review* | Meta-analysis | https://doi.org/10.1007/s10648-018-9427-5 |
| S3 | Dunlosky et al. (2013), *Psychological Science in the Public Interest* | Review/meta-analytic ratings | https://doi.org/10.1177/1529100612453266 |
| S4 | Risko & Gilbert (2016), *Trends in Cognitive Sciences* | Review | https://scholar.google.com/scholar?q=%22Cognitive+offloading%22+Risko+Gilbert+2016 |
| S5 | Bastani et al. (2025), *PNAS* | Randomized study | https://doi.org/10.1073/pnas.2422633122 |
| S6 | Buçinca, Malaya & Gajos (2021), CHI | Conference paper | https://doi.org/10.1145/3449250.3463386 |
| S7 | Kasneci et al. (2023), *Learning and Individual Differences* | Commentary/review | https://scholar.google.com/scholar?q=%22ChatGPT+for+good%22+Kasneci+2023+education |
| S8 | Wineburg & McGrew (2019), *Teachers College Record* | Comparative study | https://doi.org/10.1177/016146811912101102 |
| S9 | Pennycook & Rand (2021), *Trends in Cognitive Sciences* | Review | https://doi.org/10.1016/j.tics.2021.02.007 |
| S10 | Lewandowsky et al. (2020), *The Debunking Handbook 2020* | Guidance document | https://doi.org/10.17910/b7.1182 |
| S11 | Facciani, Apriliawati & Weninger (2024), *HKS Misinformation Review* | Randomized study | https://scholar.google.com/scholar?q=%22Playing+Gali+Fakta%22+inoculation+Indonesian+AI+misinformation |
| S12 | Ji et al. (2023), *ACM Computing Surveys* | Survey | https://doi.org/10.1145/3571730 |
| S13 | Kulik & Fletcher (2016), *Review of Educational Research* | Meta-analysis | https://scholar.google.com/scholar?q=%22Effectiveness+of+Intelligent+Tutoring+Systems%22+Kulik+Fletcher+2016 |

**Verification note:** Bibliographic details were checked during research on 2026-12-20. Entries marked "DOI to be re-checked" should have their DOI resolved and page/article numbers confirmed before any external publication or submission. Search links are provided where a direct DOI was not captured; they locate the record but are not permanent identifiers.