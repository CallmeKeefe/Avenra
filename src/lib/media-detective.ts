/**
 * Media Detective — curated investigations, manipulation techniques, synthetic
 * media guidance, claim-spotting helpers and session mapping.
 *
 * Avenra cannot browse the web, watch video, transcribe audio or verify whether
 * a file is synthetic. Nothing here pretends it can. The case files are written
 * from real, checkable publications; the learner performs the investigation and
 * records their own conclusion with the existing four-state evidence labels.
 */
import type {
  EvidenceLabel,
  LearningSession,
  ResearchNote,
  Source,
} from '@/types/session'
import { getSessionDisplayTitle } from './session-utils'

export interface DetectiveSource {
  id: string
  title: string
  authors: string
  year: string
  publisher: string
  url?: string
  kind: 'meta-analysis' | 'experiment' | 'review' | 'research' | 'book' | 'primary-account'
  note: string
  limitations?: string
}

const SOURCES: Record<string, DetectiveSource> = {
  huang2024: {
    id: 'huang2024',
    title:
      'Media literacy interventions improve resilience to misinformation: A meta-analytic investigation of overall effect and moderating factors',
    authors: 'Huang, G., Jia, W., & Yu, W.',
    year: '2024',
    publisher: 'Communication Research',
    url: 'https://doi.org/10.1177/00936502241288103',
    kind: 'meta-analysis',
    note: 'Synthesises 49 experiments (N = 81,155). Overall improvement in resilience d = 0.60; misinformation belief d = 0.27; discernment d = 0.76; sharing d = 1.04. Multiple sessions outperformed a single session.',
    limitations:
      'Most primary studies are short-term; delayed effects rested on a small subset. The authors note possible negative spill-over (warnings may prompt distrust in real news) and that two research groups contributed many of the included studies.',
  },
  simchon2025: {
    id: 'simchon2025',
    title: 'A signal detection theory meta-analysis of psychological inoculation against misinformation',
    authors: 'Simchon, A., Zipori, T., Teitelbaum, L., Lewandowsky, S., & van der Linden, S.',
    year: '2025',
    publisher: 'Current Opinion in Psychology',
    url: 'https://doi.org/10.1016/j.copsyc.2025.102194',
    kind: 'meta-analysis',
    note: 'Re-analysed 33 inoculation experiments (N = 37,025) within a signal-detection framework. Inoculation improved discrimination between reliable and manipulative content without increasing blanket scepticism (response bias did not shift meaningfully).',
    limitations:
      'Technique-based interventions only; samples largely from the US, UK and Western Europe; outcome measures relied on Likert ratings of headlines.',
  },
  nguyen2025: {
    id: 'nguyen2025',
    title:
      'Feeds, feelings, and focus: A systematic review and meta-analysis examining the cognitive and mental health correlates of short-form video use',
    authors: 'Nguyen, L., Walters, J., Paul, S., et al.',
    year: '2025',
    publisher: 'Psychological Bulletin',
    url: 'https://doi.org/10.1037/bul0000498',
    kind: 'review',
    note: 'Synthesised 71 studies (N = 98,299). Heavier short-form video use was associated with poorer cognition (r = −0.34; attention −0.38, inhibitory control −0.41) and poorer mental health (r = −0.21).',
    limitations:
      'Most designs are cross-sectional or correlational, so direction of effect is not established. Few studies examined memory or reasoning; no association was found with body image or self-esteem.',
  },
  guess2023: {
    id: 'guess2023',
    title: 'How do social media feed algorithms affect attitudes and behavior in an election campaign?',
    authors: 'Guess, A. M., Malhotra, N., Pan, J., et al.',
    year: '2023',
    publisher: 'Science',
    url: 'https://doi.org/10.1126/science.abp9364',
    kind: 'experiment',
    note: 'A field experiment on Facebook and Instagram during the 2020 US election campaign. Replacing the default ranked feed with a reverse-chronological feed changed exposure and reduced time and engagement, but had no measurable effect on political attitudes or participation.',
    limitations:
      'Tied to one campaign and two platforms; not a test of every recommendation system or every outcome. “No measurable effect” does not mean “no effect”.',
  },
  varol2017: {
    id: 'varol2017',
    title: 'Online human-bot interactions: Detection, estimation, and characterization',
    authors: 'Varol, O., Ferrara, E., Davis, C. A., Menczer, F., & Flammini, A.',
    year: '2017',
    publisher: 'Proceedings of the International AAAI Conference on Web and Social Media (arXiv:1703.03107)',
    url: 'https://arxiv.org/abs/1703.03107',
    kind: 'research',
    note: 'A detection framework using over a thousand features estimated that roughly 9% to 15% of active Twitter accounts were bots — a sizeable minority, not a majority.',
    limitations:
      'An estimate from a specific platform and time period, based on a classifier. Bot detection has error rates and cannot be treated as a census of “the internet”.',
  },
  allen2020: {
    id: 'allen2020',
    title: 'Evaluating the fake news problem at the scale of the information ecosystem',
    authors: 'Allen, J., Howland, B., Mobius, M., Rothschild, D., & Watts, D. J.',
    year: '2020',
    publisher: 'Science Advances',
    kind: 'research',
    note: 'Argues that people’s media diets are dominated by a small number of mainstream sources, and that misinformation represents a small share of overall news consumption in the data they examined.',
    limitations:
      'US-focused and about consumption of news, not all online activity. What circulates or is generated is not the same as what people actually see.',
  },
  asch1956: {
    id: 'asch1956',
    title: 'Studies of independence and conformity: I. A minority of one against a unanimous majority',
    authors: 'Asch, S. E.',
    year: '1956',
    publisher: 'Psychological Monographs: General and Applied',
    url: 'https://doi.org/10.1037/h0093718',
    kind: 'experiment',
    note: 'In classic line-judgment experiments, a substantial share of participants conformed at least once to a unanimous group giving a visibly wrong answer.',
    limitations:
      'Laboratory tasks with confederates; conformity rates varied with group size and unanimity. It shows a tendency under specific conditions, not that people always follow crowds.',
  },
  przybylski2013: {
    id: 'przybylski2013',
    title: 'Motivational, emotional, and behavioral correlates of fear of missing out',
    authors: 'Przybylski, A. K., Murayama, K., DeHaan, C. R., & Gladwell, V.',
    year: '2013',
    publisher: 'Computers in Human Behavior',
    url: 'https://doi.org/10.1016/j.chb.2013.02.014',
    kind: 'research',
    note: 'Developed a scale for fear of missing out (FOMO); higher FOMO was associated with lower need satisfaction and mood and with greater social-media engagement.',
    limitations: 'Correlational survey evidence; associations do not show that social media causes FOMO or vice versa.',
  },
  rogers2017: {
    id: 'rogers2017',
    title: 'Artful paltering: The risks and rewards of using truthful statements to mislead others',
    authors: 'Rogers, T., Zeckhauser, R., Gino, F., Norton, M. I., & Schweitzer, M. E.',
    year: '2017',
    publisher: 'Journal of Personality and Social Psychology',
    url: 'https://doi.org/10.1037/pspi0000081',
    kind: 'experiment',
    note: 'Examined “paltering” — using true statements strategically to create a false impression. It was common in negotiation experiments, and its discovery harmed trust.',
    limitations: 'Primarily negotiation settings; tells us that truthful statements can mislead, not that every omission is intended to deceive.',
  },
  bohannon2015: {
    id: 'bohannon2015',
    title: 'I fooled millions into thinking chocolate helps weight loss',
    authors: 'Bohannon, J.',
    year: '2015',
    publisher: 'io9 (journalist’s first-hand account)',
    kind: 'primary-account',
    note: 'The science journalist describes how he ran a deliberately flawed small trial, got it accepted by a pay-to-publish journal, and watched it turn into international health headlines before revealing the hoax. The paper was later retracted.',
    limitations: 'A first-hand account by the person who staged the hoax, not a peer-reviewed study. Read it as a documented case study of how weak evidence travels.',
  },
  wineburg2019: {
    id: 'wineburg2019',
    title: 'Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information',
    authors: 'Wineburg, S., & McGrew, S.',
    year: '2019',
    publisher: 'Teachers College Record',
    url: 'https://doi.org/10.1177/016146811912101102',
    kind: 'research',
    note: 'Professional fact-checkers judged unfamiliar websites more accurately than historians and students, largely by leaving the page to investigate who ran it (“lateral reading”).',
    limitations: 'Small samples of experts evaluating websites; it describes how expertise works rather than proving a specific classroom intervention transfers.',
  },
}

export type DetectiveCaseId = 'viral-claim' | 'missing-context' | 'artificial-internet' | 'popular-opinion'

export interface DetectiveEvidenceCard {
  id: string
  headline: string
  finding: string
  sourceId?: string
  /** How this card bears on the case’s focal claim. */
  label: EvidenceLabel
}

export interface DetectiveCase {
  id: DetectiveCaseId
  number: number
  title: string
  subtitle: string
  difficulty: 'foundation' | 'intermediate' | 'advanced'
  premise: string
  investigationQuestion: string
  focalClaim: string
  whatToCheck: string[]
  sourceIds: string[]
  evidence: DetectiveEvidenceCard[]
  timeline: { when: string; what: string }[]
  techniquesAtWork: { techniqueId: string; explanation: string }[]
  assessment: { established: string[]; uncertain: string[]; unsupported: string[] }
  suggestedLabel: EvidenceLabel
  nextStep: string
}

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'viral-claim',
    number: 1,
    title: 'The Viral Claim',
    subtitle: 'A chocolate headline that travelled around the world',
    difficulty: 'foundation',
    premise:
      'In 2015, headlines reported that a study proved dark chocolate helps weight loss. The study was real, was published, and had a doctor among its authors. It was also a deliberate hoax staged by science journalist John Bohannon to show how easily weak research turns into confident health news.',
    investigationQuestion: 'Does a published study show that dark chocolate helps weight loss?',
    focalClaim: 'A study proves that eating dark chocolate helps you lose weight.',
    whatToCheck: [
      'Who ran the study, and what was their goal?',
      'How many people took part?',
      'Was the journal peer-reviewed, or did authors pay to publish?',
      'How many outcomes were measured, and which one was reported?',
      'Did reporters check the study before running the headline?',
    ],
    sourceIds: ['bohannon2015'],
    evidence: [
      {
        id: 'viral-study',
        headline: '“A study proves dark chocolate helps weight loss.”',
        finding:
          'The trial existed, but it was designed to be unreliable: a very small number of participants, many measurements, and only a flattering subgroup difference reported. The journalist then revealed the hoax and the paper was retracted. A study existing is not the same as the study supporting the claim.',
        sourceId: 'bohannon2015',
        label: 'Insufficient Evidence',
      },
      {
        id: 'viral-journal',
        headline: '“It appeared in a peer-reviewed medical journal.”',
        finding:
          'The International Archives of Medicine accepted the paper for a fee without external peer review. The word “journal” was being used as a credibility cue, but the check that matters — independent review — had not happened.',
        sourceId: 'bohannon2015',
        label: 'Contradicted',
      },
      {
        id: 'viral-headlines',
        headline: '“News sites around the world reported it.”',
        finding:
          'Outlets repeated the finding in headlines, some without contacting the researcher or reading the paper. Repetition multiplied the visibility of the claim but added no new evidence for it.',
        sourceId: 'bohannon2015',
        label: 'Insufficient Evidence',
      },
    ],
    timeline: [
      { when: '2015', what: 'A deliberately flawed small trial is run and written up.' },
      { when: '2015', what: 'A pay-to-publish journal accepts the paper without external peer review.' },
      { when: '2015', what: 'Media outlets run headlines saying chocolate helps weight loss.' },
      { when: '2015', what: 'Bohannon publishes his first-hand account; the paper is retracted.' },
    ],
    techniquesAtWork: [
      { techniqueId: 'misleading-statistics', explanation: 'Many outcomes were measured; the one that looked significant was the one reported.' },
      { techniqueId: 'cherry-picking', explanation: 'A flattering subgroup result was presented as the finding of the whole study.' },
      { techniqueId: 'fabricated-authority', explanation: '“Published in a medical journal” was used as an authority signal even though there had been no peer review.' },
    ],
    assessment: {
      established: [
        'The study was a deliberately flawed hoax and was later retracted.',
        'The journal accepted payment without external peer review.',
        'Headlines spread far beyond what the data could support.',
      ],
      uncertain: [
        'How many readers went on to check the study (not measured here).',
      ],
      unsupported: [
        'That dark chocolate helps weight loss.',
        'That publication alone makes a finding reliable.',
      ],
    },
    suggestedLabel: 'Insufficient Evidence',
    nextStep: 'Before sharing a health claim, find the original study and ask who funded it, how large it was and what was measured.',
  },
  {
    id: 'missing-context',
    number: 2,
    title: 'The Missing Context',
    subtitle: 'A real sentence pulled from a real meta-analysis',
    difficulty: 'intermediate',
    premise:
      'A viral post quotes a real sentence from a 2024 meta-analysis and concludes that media-literacy training “backfires”. The sentence exists. The question is whether it means what the post says. This case uses a constructed post built from an actual passage in the published paper.',
    investigationQuestion: 'Did a 2024 meta-analysis find that media-literacy training increases distrust in real news?',
    focalClaim: 'A 2024 meta-analysis found that media-literacy training makes people distrust real news.',
    whatToCheck: [
      'Is the quoted sentence a finding of the study or a remark about other research?',
      'What did the study actually measure, and what was the overall result?',
      'What caveats did the authors themselves list?',
      'Does the post link to the original?',
    ],
    sourceIds: ['huang2024'],
    evidence: [
      {
        id: 'context-quote',
        headline: '“Media-literacy warnings increase distrust in real news.”',
        finding:
          'A similar sentence appears in the paper’s discussion of negative spill-over effects: the authors note that misinformation warnings may prime people with “the heightened prevalence of fake news, resulting in an increased distrust in real news”. It is a caution about a possible side effect drawn from other research, not the result of the meta-analysis.',
        sourceId: 'huang2024',
        label: 'Mixed/Contested',
      },
      {
        id: 'context-result',
        headline: '“The meta-analysis found training backfires.”',
        finding:
          'Across 49 experiments (N = 81,155), interventions improved resilience to misinformation overall (d = 0.60), improved discernment (d = 0.76) and reduced sharing intention (d = 1.04). The authors describe the evidence as supporting media-literacy education.',
        sourceId: 'huang2024',
        label: 'Contradicted',
      },
      {
        id: 'context-limits',
        headline: '“The evidence is stronger than the authors admit.”',
        finding:
          'The paper lists real limits: delayed effects were measured in few studies, most evidence came from short-term experiments, and two research groups contributed many of the included studies. A careful reader reports both the positive effect and the limits.',
        sourceId: 'huang2024',
        label: 'Mixed/Contested',
      },
    ],
    timeline: [
      { when: '2022', what: 'Systematic literature searches are completed.' },
      { when: '2024', what: 'The meta-analysis is published in Communication Research.' },
      { when: 'Constructed example', what: 'A social post quotes one caveat and claims the study “found training backfires”.' },
    ],
    techniquesAtWork: [
      { techniqueId: 'out-of-context-media', explanation: 'A genuine sentence is lifted from a discussion section and presented as the study’s conclusion.' },
      { techniqueId: 'cherry-picking', explanation: 'One caveat is selected while the main result of the study is omitted.' },
    ],
    assessment: {
      established: [
        'The meta-analysis reports an overall medium-sized improvement in resilience to misinformation (d = 0.60).',
        'The authors discuss possible negative spill-over effects of misinformation warnings.',
      ],
      uncertain: [
        'How durable the effects are over longer periods; the authors call for more delayed measurement.',
        'How much moderation by cultural context and sample type generalises beyond the studies included.',
      ],
      unsupported: [
        'That the meta-analysis found media-literacy training “backfires”.',
      ],
    },
    suggestedLabel: 'Contradicted',
    nextStep: 'Open the original article and read the abstract and conclusion alongside the quoted passage.',
  },
  {
    id: 'artificial-internet',
    number: 3,
    title: 'Is the Internet Becoming Artificial?',
    subtitle: 'The Dead Internet Theory investigated as a hypothesis',
    difficulty: 'advanced',
    premise:
      '“Dead Internet Theory” claims that most of what we see online is now bots, automated accounts and synthetic content. It is an online hypothesis, not an established fact. Your task is to separate what is documented from what is extrapolated — and to notice evidence that cuts both ways.',
    investigationQuestion: 'Is most of the internet now run by bots and artificially generated content?',
    focalClaim: 'Most of the internet is now artificial — automated accounts and AI-generated content.',
    whatToCheck: [
      'What is the difference between a documented estimate and a claim about “the internet”?',
      'Who measured automated accounts, on which platform, and in which year?',
      'What share of people’s actual media diet comes from mainstream sources?',
      'Which parts of the claim could be checked, and which cannot?',
    ],
    sourceIds: ['varol2017', 'allen2020', 'guess2023', 'simchon2025'],
    evidence: [
      {
        id: 'art-bots',
        headline: '“Automated accounts are everywhere.”',
        finding:
          'A widely cited 2017 detection framework estimated that roughly 9% to 15% of active Twitter accounts were bots. That is a substantial minority on one platform at one time — not a majority of the internet, and the estimate itself comes from a classifier.',
        sourceId: 'varol2017',
        label: 'Mixed/Contested',
      },
      {
        id: 'art-cheap',
        headline: '“AI makes synthetic content cheap.”',
        finding:
          'Generative tools have lowered the cost of producing plausible text, images and audio, and misinformation research takes synthetic media seriously. Availability is documented; the prevalence of synthetic content across the whole internet is not measured by this.',
        sourceId: 'simchon2025',
        label: 'Mixed/Contested',
      },
      {
        id: 'art-diet',
        headline: '“People live inside an artificial feed.”',
        finding:
          'Research on the information ecosystem argues that people’s news diets are dominated by a small number of mainstream sources and that misinformation is a small share of what people actually consume. What is generated and circulating is not the same as what people see.',
        sourceId: 'allen2020',
        label: 'Contradicted',
      },
      {
        id: 'art-ranking',
        headline: '“The feed decides what is real.”',
        finding:
          'A large field experiment changed Facebook and Instagram feeds to reverse-chronological order and changed what people saw and how much they engaged — but found no measurable change in political attitudes. Ranking shapes exposure; that is not proof of total control.',
        sourceId: 'guess2023',
        label: 'Mixed/Contested',
      },
    ],
    timeline: [
      { when: '2017', what: 'Bot-detection research estimates 9–15% of active Twitter accounts are bots.' },
      { when: '2020', what: 'Researchers argue misinformation is a small part of people’s media diet.' },
      { when: '2022–2025', what: 'Generative AI tools become widely available; synthetic content gets cheaper.' },
      { when: 'Today', what: '“Dead Internet Theory” circulates as a claim that the internet is mostly artificial.' },
    ],
    techniquesAtWork: [
      { techniqueId: 'misleading-statistics', explanation: 'A platform-specific estimate (9–15% of Twitter accounts) can be stretched into “most of the internet”.' },
      { techniqueId: 'conspiracy-reasoning', explanation: 'Strong versions treat missing evidence as hidden confirmation. The hypothesis must stay testable.' },
      { techniqueId: 'false-consensus', explanation: '“Everyone knows the internet is bots now” presents a contested claim as settled agreement.' },
    ],
    assessment: {
      established: [
        'Automated accounts exist and have been estimated at a sizeable minority on some platforms.',
        'Generative AI has made synthetic text, images and audio cheaper to produce.',
      ],
      uncertain: [
        'The global share of online activity, content or accounts that is automated or synthetic.',
        'How quickly synthetic content is spreading across different platforms and languages.',
      ],
      unsupported: [
        'That most of the internet is artificial as an established fact.',
      ],
    },
    suggestedLabel: 'Insufficient Evidence',
    nextStep: 'When you meet a sweeping claim about “the internet”, ask what was measured, where, and when — then ask what would count as evidence against it.',
  },
  {
    id: 'popular-opinion',
    number: 4,
    title: 'The Popular Opinion',
    subtitle: 'When agreement starts to feel like evidence',
    difficulty: 'foundation',
    premise:
      'A post has two hundred thousand likes and a comment section full of agreement. A class poll says ninety percent agree. It is tempting to treat the numbers as evidence. This case asks you to separate how many people agree from what is actually known.',
    investigationQuestion: 'Does widespread agreement show that a claim is accurate or a choice is right?',
    focalClaim: 'A claim is probably right because almost everyone agrees with it.',
    whatToCheck: [
      'What does the like count measure?',
      'Could the people agreeing be copying each other or seeing the same promoted post?',
      'Is there any independent evidence beyond the agreement?',
      'How would you feel if the majority disagreed?',
    ],
    sourceIds: ['asch1956', 'guess2023', 'przybylski2013'],
    evidence: [
      {
        id: 'popular-asch',
        headline: '“So many people agree, they can’t all be wrong.”',
        finding:
          'In Asch’s line-judgment studies, a substantial share of participants conformed at least once to a unanimous group giving a visibly wrong answer. Agreement is a social force; it can override what a person can check with their own eyes.',
        sourceId: 'asch1956',
        label: 'Contradicted',
      },
      {
        id: 'popular-algorithm',
        headline: '“Two hundred thousand likes means two hundred thousand independent people approved.”',
        finding:
          'Feed algorithms influence what is shown and how much people engage; a field experiment found that changing the ranking changed exposure and engagement. Visibility is partly designed, so a big number is not a clean sample of independent judgements.',
        sourceId: 'guess2023',
        label: 'Mixed/Contested',
      },
      {
        id: 'popular-fomo',
        headline: '“Everyone is joining — I should too.”',
        finding:
          'Higher fear of missing out is associated with lower need satisfaction and mood and with more social-media engagement. The pull to align with the crowd is a real feeling — it is not evidence that the crowd’s choice is right for you.',
        sourceId: 'przybylski2013',
        label: 'Mixed/Contested',
      },
      {
        id: 'popular-information',
        headline: '“Crowds sometimes know things individuals don’t.”',
        finding:
          'Agreement can carry real information when many people have independent experience and similar goals. The useful test is whether they are independent or merely copying the same signal.',
        label: 'Mixed/Contested',
      },
    ],
    timeline: [
      { when: '1950s', what: 'Asch’s conformity experiments show unanimous groups shifting judgements.' },
      { when: '2013', what: 'Research on fear of missing out links it to social-media engagement.' },
      { when: '2023', what: 'A field experiment shows feed ranking shapes exposure and engagement.' },
    ],
    techniquesAtWork: [
      { techniqueId: 'bandwagon', explanation: '“Everyone is doing it” is presented as a reason the claim is true.' },
      { techniqueId: 'false-consensus', explanation: 'A loud or counted group is treated as representing almost everyone.' },
    ],
    assessment: {
      established: [
        'Unanimous groups can influence judgements, as Asch’s experiments showed.',
        'Like and view counts reflect attention, reactions and platform ranking — not accuracy.',
      ],
      uncertain: [
        'Whether any particular popular claim is accurate; you have to check the evidence itself.',
      ],
      unsupported: [
        'That agreement is evidence of truth, or that popularity makes a choice right for you.',
      ],
    },
    suggestedLabel: 'Insufficient Evidence',
    nextStep: 'Before you cite a majority, ask: independent or copying, evidence or exposure?',
  },
]

export function getDetectiveCase(id: string): DetectiveCase | undefined {
  return DETECTIVE_CASES.find((item) => item.id === id)
}

export function getDetectiveSource(id: string | undefined): DetectiveSource | undefined {
  return id ? SOURCES[id] : undefined
}

export const DETECTIVE_SOURCE_COUNT = Object.keys(SOURCES).length

// ---------------------------------------------------------------------------
// Manipulation techniques library
// ---------------------------------------------------------------------------

export interface ManipulationTechnique {
  id: string
  name: string
  whatItIs: string
  example: string
  whatToCheck: string
}

export const TECHNIQUES: ManipulationTechnique[] = [
  {
    id: 'false-expert',
    name: 'False expert',
    whatItIs: 'A person is presented as an authority without the relevant credentials or experience.',
    example: '“A scientist says this supplement works” — the “scientist” has no background in medicine or nutrition.',
    whatToCheck: 'What field is the person trained in, and is their expertise relevant to this claim?',
  },
  {
    id: 'misleading-statistics',
    name: 'Misleading statistics',
    whatItIs: 'Numbers are used accurately in isolation but create a distorted picture of the risk, size or trend.',
    example: '“Risk doubles!” — when it goes from 1 in a million to 2 in a million.',
    whatToCheck: 'What are the absolute numbers, the baseline and the denominator?',
  },
  {
    id: 'emotional-framing',
    name: 'Emotional framing',
    whatItIs: 'Language is chosen to provoke fear, anger, outrage or hope before the facts are examined.',
    example: '“This shocking decision will destroy everything you love.”',
    whatToCheck: 'Separate the facts from the feeling; what does the evidence say without the adjectives?',
  },
  {
    id: 'cherry-picking',
    name: 'Cherry-picking',
    whatItIs: 'Selected facts are true, but the selection hides a contrary pattern or the main finding.',
    example: 'Citing only the one year a trend rose, while ignoring ten years of decline.',
    whatToCheck: 'What would the full data set or the whole study show?',
  },
  {
    id: 'false-dilemma',
    name: 'False dilemma',
    whatItIs: 'A choice is reduced to two extremes when other options exist.',
    example: '“Either you support this policy, or you don’t care about students.”',
    whatToCheck: 'What third, fourth or mixed options are being left out?',
  },
  {
    id: 'out-of-context-media',
    name: 'Out-of-context media',
    whatItIs: 'A real photo, clip or quote is placed in a time, place or discussion that changes its meaning.',
    example: 'A photo from a different year presented as “today’s protest”.',
    whatToCheck: 'Find the original upload, date and full footage or paragraph.',
  },
  {
    id: 'fabricated-authority',
    name: 'Fabricated authority',
    whatItIs: 'Institutions, publication or awards are invoked in a way that suggests credibility the source does not actually have.',
    example: '“Published in a medical journal” — where the journal does not conduct peer review.',
    whatToCheck: 'What does the institution actually do, and what checks were applied to this item?',
  },
  {
    id: 'polarisation',
    name: 'Polarisation',
    whatItIs: 'Content frames a complex issue as “us versus them”, making agreement a matter of identity.',
    example: '“There are two kinds of people: those who see the truth and those who support them.”',
    whatToCheck: 'Can you describe the strongest version of the other side in good faith?',
  },
  {
    id: 'bandwagon',
    name: 'Bandwagon appeal',
    whatItIs: 'Popularity or shared behaviour is offered as a reason the claim is true or the choice is good.',
    example: '“Millions have already joined — why would you miss out?”',
    whatToCheck: 'What evidence supports the claim apart from how many people agree?',
  },
  {
    id: 'false-consensus',
    name: 'False consensus',
    whatItIs: 'A loud or unrepresentative group is presented as “everyone”.',
    example: 'A thread full of agreement is treated as a poll of a whole country.',
    whatToCheck: 'Who was counted, how were they selected, and who is missing?',
  },
  {
    id: 'impersonation',
    name: 'Impersonation',
    whatItIs: 'A person, brand or outlet is imitated to borrow their credibility.',
    example: 'A fake account using a familiar name and logo to post a “statement”.',
    whatToCheck: 'Check the official account, domain or website linked from a verified source.',
  },
  {
    id: 'selective-editing',
    name: 'Selective editing',
    whatItIs: 'A recording or quotation is trimmed so the remaining part reverses or distorts the meaning.',
    example: '“Our results show no danger in this case” — trimmed before “though more data are needed”.',
    whatToCheck: 'Find the full recording or paragraph and read the last sentence too.',
  },
  {
    id: 'conspiracy-reasoning',
    name: 'Conspiracy-style reasoning',
    whatItIs: 'Evidence against the claim is reframed as proof of cover-up, so nothing could ever count against it.',
    example: '“There’s no record — that’s how you know they hid it.”',
    whatToCheck: 'Ask what concrete evidence could genuinely change your mind. If nothing could, the claim is not testable.',
  },
  {
    id: 'ai-impersonation',
    name: 'AI-generated impersonation',
    whatItIs: 'Synthetic voice, image or video imitates a real person (or a real-looking source) at low cost.',
    example: 'A “voice note” of a public figure saying something they never said.',
    whatToCheck: 'Trace the original upload and look for independent reporting; a detector’s output is not proof.',
  },
]

export const TECHNIQUE_EXPLANATIONS: Record<string, string> = Object.fromEntries(
  TECHNIQUES.map((technique) => [technique.id, technique.whatItIs])
)

export function getTechniqueName(id: string): string | undefined {
  return TECHNIQUES.find((technique) => technique.id === id)?.name
}

// ---------------------------------------------------------------------------
// Synthetic media guide
// ---------------------------------------------------------------------------

export interface SyntheticMediaNote {
  id: string
  title: string
  body: string
  check: string
}

export const SYNTHETIC_MEDIA_NOTES: SyntheticMediaNote[] = [
  {
    id: 'images',
    title: 'AI-generated images',
    body: 'Image models can produce photorealistic scenes and can subtly edit real photos. Not every clean-looking image is generated, and not every odd detail is proof of generation.',
    check: 'Reverse-search the image, find the first upload, check the photographer or institution, and compare with other photos or reporting of the same event.',
  },
  {
    id: 'videos',
    title: 'AI-generated videos',
    body: 'Video tools can create short clips and lip-synced faces. Many published “edits” combine real footage with changed audio or captions rather than being fully synthetic.',
    check: 'Find the full original video, compare the audio to official recordings and check whether reliable outlets report the event.',
  },
  {
    id: 'voices',
    title: 'Synthetic voices',
    body: 'Voice cloning needs only a short sample and is now cheap. A convincing familiar voice on a voicemail or clip is not sufficient proof of who spoke.',
    check: 'Verify through a second channel you already trust. Do not act on instructions that create urgency or ask for money or secrets.',
  },
  {
    id: 'deepfake-claims',
    title: '“Deepfake” accusations',
    body: 'Calling authentic footage a deepfake has become a way to dismiss real evidence. The label itself proves nothing.',
    check: 'Ask for the full recording and independent confirmation; evaluate the specific claim rather than the label.',
  },
  {
    id: 'screenshots',
    title: 'Fabricated screenshots',
    body: 'A screenshot of a post, message or headline is easy to edit or produce from scratch, even when it looks exactly like a real app.',
    check: 'Find the original post by searching the exact wording or handle; if it cannot be found, treat the screenshot as unverified.',
  },
  {
    id: 'engagement',
    title: 'Artificial engagement',
    body: 'Likes, views and comments can be purchased, coordinated or generated. A large count is not a count of independently persuaded people.',
    check: 'Look at the accounts engaging: are they varied, long-standing and specific, or repetitive and created recently?',
  },
  {
    id: 'bot-like',
    title: 'Bot-like activity',
    body: 'Automated accounts exist, but calling a disagreeable account “a bot” is not evidence. Detection estimates apply to populations, not single accounts.',
    check: 'Describe behaviour you can observe: posting frequency, repetition, posting-hours patterns, signs of copied content. Avoid accusations you cannot support.',
  },
  {
    id: 'recycled',
    title: 'Context-stripped and recycled content',
    body: 'Old photos, quotes and clips are routinely recycled for new events because they are real and therefore convincing.',
    check: 'Check the date of the first upload and the date of the event it is now being attached to.',
  },
]

// ---------------------------------------------------------------------------
// Spot-the-technique practice (constructed examples)
// ---------------------------------------------------------------------------

export type PracticeAnswer = string | 'credible' | 'unclear'

export interface PracticeItem {
  id: string
  difficulty: 'foundation' | 'intermediate'
  post: { displayName: string; handle: string; context: string; text: string }
  answer: PracticeAnswer
  explanation: string
}

export const PRACTICE_ITEMS: PracticeItem[] = [
  {
    id: 'practice-1',
    difficulty: 'foundation',
    post: {
      displayName: 'Daily Health Digest',
      handle: '@dailyhealthdigest',
      context: 'Shared 4,200 times',
      text: 'BREAKING: A new study proves 100% of people who drink water every day die eventually. “Water is a threat to your life,” say experts. Share before it’s deleted!',
    },
    answer: 'misleading-statistics',
    explanation:
      'Every statement is technically true (people who drink water do die) but the framing implies water causes death. The statistic is used without a comparison group or baseline.',
  },
  {
    id: 'practice-2',
    difficulty: 'foundation',
    post: {
      displayName: 'Anna Reyes',
      handle: '@anna_reads',
      context: 'Reply to a post about the school timetable',
      text: 'I checked the board minutes from Tuesday: the new timetable starts next term, not this week. The minutes are on the school website, page 4.',
    },
    answer: 'credible',
    explanation:
      'A specific, checkable source is named, the document can be opened independently, and the claim is stated precisely. Credible does not mean “proven forever” — it means the source gives you something you can actually verify.',
  },
  {
    id: 'practice-3',
    difficulty: 'foundation',
    post: {
      displayName: 'Verified Truth Network',
      handle: '@truthnetwork_',
      context: 'Account created 3 days ago',
      text: 'Dr. Marcus Vale, PhD, confirms the energy drink is safe. “In my 40 years of research, I have never seen a single problem,” he wrote.',
    },
    answer: 'false-expert',
    explanation:
      'The account has no track record, and the expert’s field and qualifications are not given. “PhD” alone does not establish relevant expertise.',
  },
  {
    id: 'practice-4',
    difficulty: 'intermediate',
    post: {
      displayName: 'Local News Updates',
      handle: '@localnews_today',
      context: 'Shared 12,000 times',
      text: 'Photo shows flooded streets in our city right now. Everyone is saying it’s the worst flood in history. More rain expected!',
    },
    answer: 'out-of-context-media',
    explanation:
      'A real photo can be attached to the wrong day or city. Before accepting it, find the first upload and date, and compare with official weather and news reports.',
  },
  {
    id: 'practice-5',
    difficulty: 'intermediate',
    post: {
      displayName: 'Students for Better Schools',
      handle: '@sbs_local',
      context: 'Posted 2 hours ago',
      text: 'If you care about students, you support the new grading plan. There is no third option: either you want students to succeed, or you want them to fail.',
    },
    answer: 'false-dilemma',
    explanation:
      'The post narrows a complex policy debate to two extremes and attaches moral worth to one of them. Opposition to a specific plan is not opposition to students.',
  },
  {
    id: 'practice-6',
    difficulty: 'intermediate',
    post: {
      displayName: 'TechWatch Daily',
      handle: '@techwatchdaily',
      context: 'Reply to a viral clip',
      text: 'This clip is a deepfake. You can tell because the face looks blurry. Do not trust anything you see from them.',
    },
    answer: 'unclear',
    explanation:
      '“It’s a deepfake” is a claim that needs evidence, not a conclusion from blur. Bring the full original recording and independent reporting before accepting either the clip or the accusation.',
  },
  {
    id: 'practice-7',
    difficulty: 'foundation',
    post: {
      displayName: 'School Science Club',
      handle: '@sch_scienceclub',
      context: 'Posted by a teacher account',
      text: 'Our results: the bean plants in sunlight grew an average of 2.3 cm in week one, compared with 0.9 cm in the cupboard. Small sample (n=6), so we’re repeating it next month.',
    },
    answer: 'credible',
    explanation:
      'The claim is specific, the method is stated, the sample size is disclosed and the limitations are named. That is what a trustworthy report looks like — even a small one.',
  },
  {
    id: 'practice-8',
    difficulty: 'intermediate',
    post: {
      displayName: 'BigTrend HQ',
      handle: '@bigtrendhq',
      context: 'Sponsored post',
      text: 'Everyone is switching to this drink. 120,000 people can’t be wrong. Because it’s so popular, it must be the healthiest choice in the shop. Hurry — offer ends tonight.',
    },
    answer: 'bandwagon',
    explanation:
      'Popularity and urgency are doing the persuasive work. The post gives no evidence that the drink is healthy beyond how many people bought it.',
  },
]

export const PRACTICE_ANSWER_LABELS: Record<string, string> = {
  credible: 'This looks reliable',
  unclear: 'Not enough information to tell',
}

// ---------------------------------------------------------------------------
// Claim extraction (local, deterministic — no AI call)
// ---------------------------------------------------------------------------

export interface ExtractedClaim {
  id: string
  text: string
  cues: string[]
  score: number
}

const CLAIM_CUES: { pattern: RegExp; label: string; weight: number }[] = [
  { pattern: /\b(\d+(?:\.\d+)?\s?%|percent|statistic|data|study|studies|research|survey|report|scientists?|experts?)\b/i, label: 'cites a number or authority', weight: 2 },
  { pattern: /\b(proves?|shows?|means?|causes?|leads? to|results? in|increases?|reduces?|prevents?)\b/i, label: 'makes a causal or evidential claim', weight: 2 },
  { pattern: /\b(always|never|all|every|most|none|only|best|worst|guaranteed)\b/i, label: 'uses absolute wording', weight: 1 },
  { pattern: /\b(should|must|will|can|could)\b/i, label: 'predicts or prescribes', weight: 1 },
]

const OPINION_PATTERN = /\b(i think|i feel|i believe|in my opinion|imo|i like|i love|i hate)\b/i

/**
 * Splits pasted text into candidate claims and marks simple cues. This is a
 * reading aid, not a truth judgement: it never decides whether a claim is true.
 */
export function extractCandidateClaims(text: string): ExtractedClaim[] {
  const cleaned = text.replace(/\r/g, '\n').replace(/[•*]\s+/g, '').trim()
  if (!cleaned) return []

  const sentences = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((part) => part.replace(/\s+/g, ' ').trim())
    .filter(Boolean)

  const candidates: ExtractedClaim[] = []
  sentences.forEach((sentence, index) => {
    if (sentence.length < 24 || sentence.length > 360) return
    if (sentence.endsWith('?')) return

    const cues: string[] = []
    let score = 0
    for (const cue of CLAIM_CUES) {
      if (cue.pattern.test(sentence)) {
        cues.push(cue.label)
        score += cue.weight
      }
    }
    if (OPINION_PATTERN.test(sentence)) score -= 2
    if (/\bhttps?:\/\//i.test(sentence)) score -= 1
    if (score <= 0) return

    candidates.push({ id: `claim-${index}`, text: sentence, cues, score })
  })

  if (candidates.length === 0) {
    return sentences
      .filter((sentence) => sentence.length >= 24 && sentence.length <= 360 && !sentence.endsWith('?'))
      .slice(0, 3)
      .map((sentence, index) => ({
        id: `claim-${index}`,
        text: sentence,
        cues: ['read closely — no obvious claim cues'],
        score: 0,
      }))
  }

  return [...candidates].sort((a, b) => b.score - a.score).slice(0, 6)
}

export interface WorkbenchInput {
  pastedText: string
  focalClaim: string
  evidenceNeeded: string
  sourceFound: string
  sourceUrl: string
  corroboration: string
  contextAndDate: string
  manipulationNotes: string
  alternativeExplanation: string
  label: EvidenceLabel | ''
  reasoning: string
  unresolved: string
}

export function createEmptyWorkbench(): WorkbenchInput {
  return {
    pastedText: '',
    focalClaim: '',
    evidenceNeeded: '',
    sourceFound: '',
    sourceUrl: '',
    corroboration: '',
    contextAndDate: '',
    manipulationNotes: '',
    alternativeExplanation: '',
    label: '',
    reasoning: '',
    unresolved: '',
  }
}

export function formatWorkbenchExport(input: WorkbenchInput, at: string = new Date().toISOString()): string {
  const lines = [
    'Avenra — Media Detective investigation notes',
    `Recorded: ${at}`,
    '',
    `Claim under investigation: ${input.focalClaim.trim() || '(not named)'}`,
    `Evidence needed: ${input.evidenceNeeded.trim() || '—'}`,
    `Original source: ${input.sourceFound.trim() || '—'}${input.sourceUrl.trim() ? ` (${input.sourceUrl.trim()})` : ''}`,
    `Independent corroboration: ${input.corroboration.trim() || '—'}`,
    `Date and context: ${input.contextAndDate.trim() || '—'}`,
    `Possible manipulation: ${input.manipulationNotes.trim() || '—'}`,
    `Alternative explanation: ${input.alternativeExplanation.trim() || '—'}`,
    `Evidence label: ${input.label || 'Not selected'}`,
    `My reasoning: ${input.reasoning.trim() || '—'}`,
    `Still unresolved: ${input.unresolved.trim() || '—'}`,
    '',
    'Avenra does not verify claims. This record contains the learner’s own notes.',
  ]
  return lines.join('\n')
}

export function formatCaseExport(
  caseItem: DetectiveCase,
  draft: DetectiveCaseDraft,
  at: string = new Date().toISOString()
): string {
  const lines = [
    `Avenra — Media Detective: ${caseItem.title}`,
    `Recorded: ${at}`,
    `Case question: ${caseItem.investigationQuestion}`,
    `Focal claim: ${caseItem.focalClaim}`,
    '',
    `Evidence needed: ${draft.evidenceNeeded.trim() || '—'}`,
    `Evidence notes: ${draft.evidenceNotes.trim() || '—'}`,
    `Context and date notes: ${draft.contextNotes.trim() || '—'}`,
    `Most ordinary alternative explanation: ${draft.alternativeExplanation.trim() || '—'}`,
    `Techniques I identified: ${
      draft.selectedTechniqueIds.length > 0
        ? draft.selectedTechniqueIds
            .map((id) => TECHNIQUES.find((technique) => technique.id === id)?.name ?? id)
            .join(', ')
        : '—'
    }`,
    `Evidence label: ${draft.label || 'Not selected'}`,
    `My conclusion: ${draft.conclusion.trim() || '—'}`,
    `My reasoning: ${draft.reasoning.trim() || '—'}`,
    `Still uncertain: ${draft.uncertainty.trim() || '—'}`,
    '',
    'Avenra does not verify claims. This record contains the learner’s own notes and the case’s cited sources.',
  ]
  return lines.join('\n')
}

// ---------------------------------------------------------------------------
// Session mapping
// ---------------------------------------------------------------------------

export interface DetectiveCaseDraft {
  checkedSourceIds: string[]
  evidenceNeeded: string
  evidenceNotes: string
  contextNotes: string
  alternativeExplanation: string
  selectedTechniqueIds: string[]
  label: EvidenceLabel | ''
  conclusion: string
  reasoning: string
  uncertainty: string
  confidence: number | ''
}

export function createEmptyDetectiveDraft(): DetectiveCaseDraft {
  return {
    checkedSourceIds: [],
    evidenceNeeded: '',
    evidenceNotes: '',
    contextNotes: '',
    alternativeExplanation: '',
    selectedTechniqueIds: [],
    label: '',
    conclusion: '',
    reasoning: '',
    uncertainty: '',
    confidence: '',
  }
}

function pushNote(notes: ResearchNote[], label: string, content: string) {
  const text = content.trim()
  if (!text) return
  notes.push({ content: text, label, timestamp: new Date().toISOString() })
}

export function buildDetectiveSessionUpdate(
  caseItem: DetectiveCase,
  draft: DetectiveCaseDraft
): Partial<LearningSession> {
  const sources: Source[] = caseItem.sourceIds
    .map((id) => SOURCES[id])
    .filter((source): source is DetectiveSource => Boolean(source))
    .map((source) => ({
      id: source.id,
      title: source.title,
      publisher: source.publisher,
      date: source.year,
      url: source.url,
      excerpt: source.note.slice(0, 320),
    }))

  const notes: ResearchNote[] = []
  pushNote(notes, 'Evidence notes', draft.evidenceNotes)
  pushNote(notes, 'Date and context', draft.contextNotes)
  pushNote(notes, 'Which techniques might be at work', TECHNIQUES.filter((t) => draft.selectedTechniqueIds.includes(t.id)).map((t) => t.name).join(', '))

  return {
    title: caseItem.title,
    origin: 'media-detective',
    caseId: caseItem.id,
    currentStage: 'verify',
    encounter: {
      stage: 'encounter',
      topic: caseItem.title,
      question: caseItem.investigationQuestion,
      claim: caseItem.focalClaim,
      understanding: caseItem.premise,
    },
    think: { stage: 'think', confidence: '' },
    attempt: { stage: 'attempt' },
    investigate: {
      stage: 'investigate',
      investigableQuestions: draft.evidenceNeeded.trim() ? [draft.evidenceNeeded.trim()] : [],
      sources,
      notes,
    },
    challenge: {
      stage: 'challenge',
      alternativeExplanations: draft.alternativeExplanation.trim()
        ? [draft.alternativeExplanation.trim()]
        : [],
    },
    verify: {
      stage: 'verify',
      claim: caseItem.focalClaim,
      ...(draft.label ? { claimLabel: draft.label } : {}),
      justification: draft.reasoning,
    },
    reflect: {
      stage: 'reflect',
      finalPosition: draft.conclusion,
      finalRationale: draft.reasoning,
      finalConfidence: draft.confidence,
      ...(draft.uncertainty.trim() ? { remainingUncertainty: draft.uncertainty } : {}),
    },
  }
}

export function buildWorkbenchSessionUpdate(input: WorkbenchInput): Partial<LearningSession> {
  const claim = input.focalClaim.trim()
  const notes: ResearchNote[] = []
  pushNote(notes, 'Evidence needed', input.evidenceNeeded)
  pushNote(notes, 'Independent corroboration', input.corroboration)
  pushNote(notes, 'Date and context', input.contextAndDate)
  pushNote(notes, 'Possible manipulation', input.manipulationNotes)

  const sourceTitle = input.sourceFound.trim() || input.sourceUrl.trim()
  const sourceUrl = input.sourceUrl.trim()
  const sources: Source[] = sourceTitle
    ? [{ title: sourceTitle, ...(sourceUrl ? { url: sourceUrl } : {}) }]
    : []

  return {
    title: claim || 'Media Detective investigation',
    origin: 'media-detective',
    currentStage: 'verify',
    encounter: {
      stage: 'encounter',
      topic: claim || 'Claim investigation',
      question: claim ? `How reliable is the claim: “${claim}”?` : 'How reliable is this claim?',
      claim,
    },
    think: { stage: 'think', confidence: '' },
    attempt: { stage: 'attempt' },
    investigate: {
      stage: 'investigate',
      investigableQuestions: input.evidenceNeeded.trim() ? [input.evidenceNeeded.trim()] : [],
      sources,
      notes,
    },
    challenge: {
      stage: 'challenge',
      alternativeExplanations: input.alternativeExplanation.trim()
        ? [input.alternativeExplanation.trim()]
        : [],
    },
    verify: {
      stage: 'verify',
      claim,
      ...(input.label ? { claimLabel: input.label } : {}),
      justification: input.reasoning,
    },
    reflect: {
      stage: 'reflect',
      finalPosition: '',
      finalRationale: input.reasoning,
      finalConfidence: '',
      ...(input.unresolved.trim() ? { remainingUncertainty: input.unresolved } : {}),
    },
  }
}

/** A readable title for a session derived without changing learner text. */
export function detectiveSessionTitle(session: LearningSession): string {
  return session.origin === 'media-detective' ? getSessionDisplayTitle(session) : session.title
}
