/**
 * Opinion Arena — curated cases, modes and session mapping.
 *
 * Everything in a case is written and reviewed by Avenra (not generated live
 * by AI), and each research card points to a real, checkable publication.
 * The Arena never sends anything to Companion: the learner forms a position
 * first, then records it in the same LearningSession model the Thinking
 * Ledger reads.
 */
import type {
  EvidenceLabel,
  LearningSession,
  PositionShift,
  ReflectStage,
  ResearchNote,
  Source,
} from '@/types/session'

export type ArenaMode = 'independent-first' | 'steelman' | 'social-pressure' | 'fomo-lab'

export const ARENA_MODES: ArenaMode[] = ['independent-first', 'steelman', 'social-pressure', 'fomo-lab']

export type ArenaDifficulty = 'foundation' | 'intermediate' | 'advanced'

export type ArenaDecision = 'retain' | 'refine' | 'change' | 'suspend'

export const ARENA_DECISIONS: ArenaDecision[] = ['retain', 'refine', 'change', 'suspend']

export interface ArenaReading {
  id: string
  title: string
  authors: string
  year: string
  publication: string
  url?: string
  note?: string
}

const READINGS: Record<string, ArenaReading> = {
  huang2024: {
    id: 'huang2024',
    title:
      'Media literacy interventions improve resilience to misinformation: A meta-analytic investigation of overall effect and moderating factors',
    authors: 'Huang, G., Jia, W., & Yu, W.',
    year: '2024',
    publication: 'Communication Research',
    url: 'https://doi.org/10.1177/00936502241288103',
    note: 'Meta-analysis of 49 experiments (N = 81,155).',
  },
  simchon2025: {
    id: 'simchon2025',
    title: 'A signal detection theory meta-analysis of psychological inoculation against misinformation',
    authors: 'Simchon, A., Zipori, T., Teitelbaum, L., Lewandowsky, S., & van der Linden, S.',
    year: '2025',
    publication: 'Current Opinion in Psychology',
    url: 'https://doi.org/10.1016/j.copsyc.2025.102194',
    note: 'Re-analysis of 33 experiments (N = 37,025) separating discernment from general scepticism.',
  },
  nguyen2025: {
    id: 'nguyen2025',
    title:
      'Feeds, feelings, and focus: A systematic review and meta-analysis examining the cognitive and mental health correlates of short-form video use',
    authors: 'Nguyen, L., Walters, J., Paul, S., et al.',
    year: '2025',
    publication: 'Psychological Bulletin',
    url: 'https://doi.org/10.1037/bul0000498',
    note: 'Review of 71 studies (N = 98,299); largely correlational evidence.',
  },
  axelsson2024: {
    id: 'axelsson2024',
    title: 'Bad News in the civics classroom: How serious gameplay fosters teenagers’ ability to discern misinformation techniques',
    authors: 'Axelsson, C.-A. W., Nygren, T., Roozenbeek, J., & van der Linden, S.',
    year: '2024',
    publication: 'Journal of Research on Technology in Education',
    url: 'https://doi.org/10.1080/15391523.2024.2338451',
    note: 'Classroom study with 516 upper-secondary students in Sweden.',
  },
  wineburg2019: {
    id: 'wineburg2019',
    title: 'Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information',
    authors: 'Wineburg, S., & McGrew, S.',
    year: '2019',
    publication: 'Teachers College Record',
    url: 'https://doi.org/10.1177/016146811912101102',
    note: 'Comparison of professional fact-checkers, historians and students evaluating websites.',
  },
  pennycook2019: {
    id: 'pennycook2019',
    title:
      'Lazy, not biased: Susceptibility to partisan fake news is better explained by lack of reasoning than by motivated reasoning',
    authors: 'Pennycook, G., & Rand, D. G.',
    year: '2019',
    publication: 'Cognition',
    url: 'https://doi.org/10.1016/j.cognition.2018.06.011',
  },
  guess2023: {
    id: 'guess2023',
    title: 'How do social media feed algorithms affect attitudes and behavior in an election campaign?',
    authors: 'Guess, A. M., Malhotra, N., Pan, J., et al.',
    year: '2023',
    publication: 'Science',
    url: 'https://doi.org/10.1126/science.abp9364',
    note: 'Field experiment on Facebook and Instagram during the 2020 US election campaign.',
  },
  przybylski2013: {
    id: 'przybylski2013',
    title: 'Motivational, emotional, and behavioral correlates of fear of missing out',
    authors: 'Przybylski, A. K., Murayama, K., DeHaan, C. R., & Gladwell, V.',
    year: '2013',
    publication: 'Computers in Human Behavior',
    url: 'https://doi.org/10.1016/j.chb.2013.02.014',
  },
  asch1956: {
    id: 'asch1956',
    title: 'Studies of independence and conformity: I. A minority of one against a unanimous majority',
    authors: 'Asch, S. E.',
    year: '1956',
    publication: 'Psychological Monographs: General and Applied',
    url: 'https://doi.org/10.1037/h0093718',
  },
  rogers2017: {
    id: 'rogers2017',
    title: 'Artful paltering: The risks and rewards of using truthful statements to mislead others',
    authors: 'Rogers, T., Zeckhauser, R., Gino, F., Norton, M. I., & Schweitzer, M. E.',
    year: '2017',
    publication: 'Journal of Personality and Social Psychology',
    url: 'https://doi.org/10.1037/pspi0000081',
  },
  lyons2021: {
    id: 'lyons2021',
    title: 'Overconfidence in news judgments is associated with false news susceptibility',
    authors: 'Lyons, B. A., Montgomery, J. M., Guess, A. M., Nyhan, B., & Reifler, J.',
    year: '2021',
    publication: 'Proceedings of the National Academy of Sciences',
    url: 'https://doi.org/10.1073/pnas.2019527118',
  },
  qian2022: {
    id: 'qian2022',
    title:
      'Fighting cheapfakes: Using a digital media literacy intervention to motivate reverse search of out-of-context visual misinformation',
    authors: 'Qian, S., Shen, C., & Zhang, J.',
    year: '2022',
    publication: 'Journal of Computer-Mediated Communication',
    url: 'https://doi.org/10.1093/jcmc/zmac024',
  },
  bastani2024: {
    id: 'bastani2024',
    title: 'Generative AI can harm learning',
    authors: 'Bastani, O., Bastani, H., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R.',
    year: '2024',
    publication: 'Working paper',
    note: 'Randomized field experiment; working paper, not yet peer-reviewed. Treat as one line of evidence, not settled fact.',
  },
  kahneman2011: {
    id: 'kahneman2011',
    title: 'Thinking, Fast and Slow',
    authors: 'Kahneman, D.',
    year: '2011',
    publication: 'Farrar, Straus and Giroux (book)',
    note: 'Conceptual framework from cognitive psychology, not a study of convenience itself.',
  },
  cialdini2007: {
    id: 'cialdini2007',
    title: 'Influence: The Psychology of Persuasion',
    authors: 'Cialdini, R. B.',
    year: '2007',
    publication: 'HarperCollins (book)',
    note: 'Conceptual account of social proof and other persuasion principles.',
  },
  galef2021: {
    id: 'galef2021',
    title: 'The Scout Mindset',
    authors: 'Galef, J.',
    year: '2021',
    publication: 'Portfolio (book)',
    note: 'Conceptual distinction between wanting to see clearly and defending a position.',
  },
}

export interface ArenaAssumption {
  id: string
  text: string
  note: string
}

export type ArenaStance = 'supports' | 'challenges' | 'complicates'
export type ArenaBasis = 'research' | 'reasoning'

export interface ArenaEvidenceCard {
  id: string
  basis: ArenaBasis
  stance: ArenaStance
  title: string
  body: string
  readingId?: string
}

export interface ArenaPerspective {
  id: string
  label: string
  summary: string
  strongestPoint: string
}

export interface ArenaCase {
  id: string
  question: string
  learningObjective: string
  difficulty: ArenaDifficulty
  framing: string
  claim: string
  assumptions: ArenaAssumption[]
  evidence: ArenaEvidenceCard[]
  perspectives: ArenaPerspective[]
  challenges: { ifAgree: string; ifDisagree: string }
  furtherReading: string[]
  socialPressure?: { group: string; consensus: string; note: string }
  fomo?: string
  steelman?: { target: string; prompt: string }
}

export const ARENA_CASES: ArenaCase[] = [
  {
    id: 'popularity-quality',
    question: 'Is popularity evidence of quality?',
    learningObjective: 'Separate attention from quality, and notice when social proof is doing the thinking for you.',
    difficulty: 'foundation',
    framing:
      'A study guide with thousands of likes sits beside a plain one with a dozen. A clip with millions of views feels more convincing than a quiet article. Does the crowd’s attention tell you what is good, or only what is noticed?',
    claim: 'If many people like or share something, it is probably good or true.',
    assumptions: [
      { id: 'many-cannot-be-wrong', text: 'Many people cannot all be wrong.', note: 'Large groups can share the same limited information or the same incentive to agree.' },
      { id: 'likes-measure-quality', text: 'Likes and views measure quality.', note: 'They measure reactions. Reactions can follow marketing, habit, outrage or a recommendation.' },
      { id: 'popular-is-trustworthy', text: 'Something popular is probably trustworthy.', note: 'Popularity is a clue about attention, not a check of accuracy.' },
    ],
    evidence: [
      {
        id: 'pop-heuristic',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Popularity can be a useful shortcut — under conditions',
        body: 'When many independent people with similar needs choose the same thing after trying it, their choices carry information. The shortcut weakens when people copy each other, when reviews are manufactured, or when the goal is attention rather than usefulness.',
      },
      {
        id: 'pop-asch',
        basis: 'research',
        stance: 'challenges',
        title: 'Unanimous groups can bend what looks obvious',
        body: 'In Asch’s classic line-judgment experiments, a substantial share of participants conformed to a unanimous group’s visibly wrong answer at least once. Agreement from others can override evidence a person can see directly.',
        readingId: 'asch1956',
      },
      {
        id: 'pop-feeds',
        basis: 'research',
        stance: 'challenges',
        title: 'Visibility is designed, not discovered',
        body: 'In a large field experiment, switching Facebook and Instagram feeds to reverse-chronological order changed what users saw and how much they engaged, but did not measurably change political attitudes or behaviour. What is “most popular” in a feed is shaped by ranking choices.',
        readingId: 'guess2023',
      },
      {
        id: 'pop-social-proof',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Social proof is a normal shortcut — and a lever',
        body: 'Cialdini’s account of social proof explains why “everyone is doing it” works when a decision is uncertain. Shortcuts are not irrational; they are just easy to exploit by anyone who can make a number look larger.',
      },
    ],
    perspectives: [
      {
        id: 'signal',
        label: 'Popularity is a weak signal',
        summary: 'Large audiences sometimes discover genuinely good work, so popularity is not meaningless — it is simply noisy.',
        strongestPoint: 'It is cheap to check and sometimes beats endless deliberation.',
      },
      {
        id: 'loop',
        label: 'Popularity is a feedback loop',
        summary: 'Ranking systems turn early clicks into later visibility, so “popular” can mean “promoted first” rather than “best”.',
        strongestPoint: 'It explains why mediocre work can look dominant without a conspiracy.',
      },
      {
        id: 'plural',
        label: 'Quality depends on the question',
        summary: 'A popular song is good at being widely enjoyed. That says little about whether it is original, useful or true.',
        strongestPoint: 'It asks you to name the standard before counting the votes.',
      },
    ],
    challenges: {
      ifAgree:
        'If popularity is evidence of quality, what would you say about something that became famous through marketing, outrage or bots rather than being any good?',
      ifDisagree:
        'Can you name a case where widespread approval gave you genuinely useful evidence you would otherwise have missed? What made that crowd reliable?',
    },
    furtherReading: ['asch1956', 'guess2023', 'cialdini2007'],
    socialPressure: {
      group: 'Your study group',
      consensus: 'Everyone in the group has already rated this guide five stars and says questioning it is a waste of time.',
      note: 'Nobody has actually opened the guide yet. You are the only one who has not rated it.',
    },
    fomo:
      'A limited edition course is trending in your group chat. Forty friends joined this week and the countdown says the price doubles tomorrow.',
    steelman: {
      target: 'Popularity is a poor guide to quality.',
      prompt: 'State the strongest honest case for using popularity as evidence of quality, even though you may disagree with it.',
    },
  },
  {
    id: 'viral-video',
    question: 'Can a viral video tell the complete story?',
    learningObjective: 'Notice selection, editing and missing context, and practise checking a clip beyond what it shows.',
    difficulty: 'foundation',
    framing:
      'A thirty-second clip is everywhere. It shows one exchange, one reaction, one moment — and comments say it reveals the truth. Does a short clip give you the whole story?',
    claim: 'A viral clip tells you what really happened.',
    assumptions: [
      { id: 'seeing-is-complete', text: 'Seeing a moment is the same as seeing the event.', note: 'A recording is a selection with a frame, a start time and an end time.' },
      { id: 'edited-is-accurate', text: 'An edited clip still reflects what happened.', note: 'Editing can keep every frame honest and still create a misleading impression.' },
      { id: 'viral-is-verified', text: 'If it went viral, someone must have checked it.', note: 'Sharing is not checking. Popularity spreads faster than verification.' },
    ],
    evidence: [
      {
        id: 'video-primary',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Recordings can be genuine evidence',
        body: 'A primary recording made at the scene can show exactly what was in front of the camera. Video is real evidence — the question is what else was happening before, after and off-frame.',
      },
      {
        id: 'video-lateral',
        basis: 'research',
        stance: 'challenges',
        title: 'Experts leave the page to judge it',
        body: 'Wineburg and McGrew compared professional fact-checkers, historians and students evaluating unfamiliar websites. Fact-checkers were more accurate partly because they read laterally — opening other sources to learn who was behind the site — instead of judging it from the page alone.',
        readingId: 'wineburg2019',
      },
      {
        id: 'video-context',
        basis: 'research',
        stance: 'challenges',
        title: 'Out-of-context visuals can be checked',
        body: 'Researchers have tested brief interventions that prompt people to reverse-search images and trace them to their original context. Detecting a “cheapfake” is less about spotting pixels than finding where the clip first appeared.',
        readingId: 'qian2022',
      },
      {
        id: 'video-technique',
        basis: 'research',
        stance: 'complicates',
        title: 'Learning technique cues helps without blanket cynicism',
        body: 'In a classroom study, 516 upper-secondary students who played a game about manipulation techniques improved at telling manipulative posts from credible ones, without rating credible content as less reliable. The lesson is to question specific techniques, not every video.',
        readingId: 'axelsson2024',
      },
    ],
    perspectives: [
      {
        id: 'clip-as-evidence',
        label: 'Clips are evidence, not verdicts',
        summary: 'A clip can prove what it shows inside its frame and prove nothing about what happened outside it.',
        strongestPoint: 'It stays useful without claiming too much.',
      },
      {
        id: 'frame-as-argument',
        label: 'Every cut is an argument',
        summary: 'Whoever chooses the start, end and caption decides which story the footage seems to tell.',
        strongestPoint: 'It tells you where to look: the edges of the clip.',
      },
      {
        id: 'context-first',
        label: 'Trace it before you trust it',
        summary: 'Find the original upload, full-length footage and independent accounts before forming a view.',
        strongestPoint: 'It is checkable, even when the answer is “not enough information”.',
      },
    ],
    challenges: {
      ifAgree:
        'If a viral clip tells the complete story, what would you expect to find if you searched for the full footage — and what would that change?',
      ifDisagree:
        'Is there a situation where a short clip is actually the clearest, most reliable source available? What makes that case different?',
    },
    furtherReading: ['wineburg2019', 'qian2022', 'axelsson2024'],
    socialPressure: {
      group: 'The comment section',
      consensus: '“Watch till the end — this changes everything.” Thousands of shares, one short clip, nobody posting the full context.',
      note: 'The clip is real footage. The question is what was left out before it started.',
    },
    fomo:
      'Everyone in the group chat is talking about a clip you have not seen. You feel behind, and sharing it would show you are in the loop.',
    steelman: {
      target: 'A short clip can never tell you what really happened.',
      prompt: 'State the strongest honest case for trusting a well-filmed primary clip, even though you may disagree with it.',
    },
  },
  {
    id: 'convenient-choice',
    question: 'Is the most convenient choice always the best choice?',
    learningObjective: 'Notice the pull of the easy answer — from a first instinct to a ready-made AI response — without treating speed as the enemy.',
    difficulty: 'intermediate',
    framing:
      'A ready-made answer is one click away. A friend’s summary saves an hour. A chatbot drafts the essay before you have thought about it. Is convenience a sign you found the best option, or a sign you stopped looking?',
    claim: 'If an answer is easy to get, it is probably good enough.',
    assumptions: [
      { id: 'easy-is-best', text: 'Easier means better.', note: 'Ease speaks to effort, not necessarily to accuracy or fit.' },
      { id: 'first-answer-reasoned', text: 'My first answer is my reasoned answer.', note: 'The first answer is often fast intuition, which can be right — or confidently wrong.' },
      { id: 'quick-answer-good-answer', text: 'A convenient answer is a good answer.', note: 'Convenience tells you how fast something arrived, not whether it holds up.' },
    ],
    evidence: [
      {
        id: 'convenient-economy',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Mental shortcuts are usually useful',
        body: 'Thinking effort is limited. Fast, intuitive judgement handles most everyday decisions well, and asking people to deliberate about everything is neither practical nor wise. Convenience is a feature, not a flaw.',
      },
      {
        id: 'convenient-dual',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Fast and slow thinking answer different questions',
        body: 'Kahneman’s dual-process account suggests fast intuition is accurate in familiar, well-practised areas and systematically biased in unfamiliar or statistical ones. The useful question is which kind of decision you are making.',
        readingId: 'kahneman2011',
      },
      {
        id: 'convenient-lazy',
        basis: 'research',
        stance: 'challenges',
        title: 'Less reasoning, not bias, explains much fake-news belief',
        body: 'Across experiments, Pennycook and Rand found that susceptibility to false headlines was better explained by a tendency to think less analytically than by motivated reasoning. The convenient headline was accepted because it was not examined.',
        readingId: 'pennycook2019',
      },
      {
        id: 'convenient-ai',
        basis: 'research',
        stance: 'challenges',
        title: 'A ready-made AI answer can help practice and hurt learning',
        body: 'In one randomized field experiment (a working paper, not yet peer-reviewed), students who used a general-purpose chatbot during practice performed better with help but worse on an unassisted exam. A more safeguarded tutoring version did not show the same decrement. Convenience during practice is not the same as learning.',
        readingId: 'bastani2024',
      },
    ],
    perspectives: [
      {
        id: 'effort-economy',
        label: 'Efficiency is a real value',
        summary: 'Saving effort on low-stakes steps frees attention for the hard parts. Convenience becomes a problem when it silently replaces judgement.',
        strongestPoint: 'It avoids romanticising struggle.',
      },
      {
        id: 'first-draft',
        label: 'The first answer is a draft',
        summary: 'Treat a quick answer as a hypothesis: useful to start, unsafe to finish without a check.',
        strongestPoint: 'It is practical — a ten-second check, not a research project.',
      },
      {
        id: 'displaced-thinking',
        label: 'Convenience can displace thinking',
        summary: 'When a tool gives the answer before you form a question, you may lose the chance to practise the reasoning yourself.',
        strongestPoint: 'It explains why independent-first help can outperform instant answers.',
      },
    ],
    challenges: {
      ifAgree:
        'If easy answers are good enough, where would you draw the line? Name a decision you would never make from a one-click answer, and say why.',
      ifDisagree:
        'When has a convenient shortcut genuinely produced a better result than a slower process would have? What made that shortcut safe?',
    },
    furtherReading: ['kahneman2011', 'pennycook2019', 'bastani2024'],
    fomo:
      'A new AI tool promises to finish your assignment outline in thirty seconds. Everyone else has started using it and you worry about falling behind.',
    steelman: {
      target: 'The most convenient choice is rarely the best choice.',
      prompt: 'State the strongest honest case for choosing the convenient option, even though you may disagree with it.',
    },
  },
  {
    id: 'ai-trust',
    question: 'Does AI-generated content make information less trustworthy?',
    learningObjective: 'Judge content by provenance and evidence rather than by whether AI might have touched it — and avoid both blind trust and blanket cynicism.',
    difficulty: 'intermediate',
    framing:
      'AI can write articles, compose images and clone voices. Some people say nothing online can be trusted now; others say AI is only a tool. Does the presence of AI make information less trustworthy?',
    claim: 'Because AI can generate anything, digital information is less trustworthy than before.',
    assumptions: [
      { id: 'ai-means-fake', text: 'If AI can make it, it is probably fake.', note: 'AI can also copy, edit, translate and summarise real material.' },
      { id: 'detector-proof', text: 'Detectors can tell us what is real.', note: 'AI-detection tools give probabilistic signals, not proof.' },
      { id: 'trust-nothing', text: 'The safest response is to trust nothing digital.', note: 'Blanket scepticism also switches off the signal: it treats reliable material like unreliable material.' },
    ],
    evidence: [
      {
        id: 'ai-cheap-fabrication',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Fabrication is cheaper than ever',
        body: 'Generative tools lower the cost of producing plausible text, images and audio. When fabrication is cheap, provenance and verification matter more — and poorly sourced content should carry more suspicion.',
      },
      {
        id: 'ai-literacy',
        basis: 'research',
        stance: 'challenges',
        title: 'Media-literacy training improves discernment',
        body: 'A meta-analysis of 49 experiments (N = 81,155) found that media-literacy interventions improved people’s ability to tell reliable from misleading information (overall d = 0.60; discernment d = 0.76). Technique-focused training still helps in an AI-saturated environment.',
        readingId: 'huang2024',
      },
      {
        id: 'ai-inoculation',
        basis: 'research',
        stance: 'challenges',
        title: 'Prebunking sharpens judgement without making people cynical',
        body: 'A re-analysis of 33 inoculation experiments (N = 37,025) found that gamified and video-based interventions improved discrimination between reliable and misleading content without shifting people toward blanket scepticism. Knowing the techniques did not make them distrust everything.',
        readingId: 'simchon2025',
      },
      {
        id: 'ai-provenance',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Detectors are signals, provenance is evidence',
        body: 'AI-detection tools produce estimates with false positives and false negatives, so “detected as AI” is not proof of fabrication. Provenance signals can help, but metadata can be stripped or forged. The durable question is who published it, when, and what independent evidence supports it.',
      },
    ],
    perspectives: [
      {
        id: 'erosion',
        label: 'Trust gets harder',
        summary: 'Cheap synthetic media makes it rational to verify more, especially for audio, images and screenshots.',
        strongestPoint: 'It takes the risk seriously without declaring everything fake.',
      },
      {
        id: 'calibrated',
        label: 'Calibrate trust, don’t cancel it',
        summary: 'Trust should attach to sources with a track record and verifiable evidence, not to the absence of AI.',
        strongestPoint: 'It keeps good information usable.',
      },
      {
        id: 'same-questions',
        label: 'The old questions still work',
        summary: 'Who made this? How do they know? Who benefits? What independent source confirms it?',
        strongestPoint: 'These questions work on AI-assisted and human-made content alike.',
      },
    ],
    challenges: {
      ifAgree:
        'If AI-generated content makes information less trustworthy overall, how would you spot a genuinely reliable report that happened to use AI to transcribe or translate its interviews?',
      ifDisagree:
        'Which kinds of content become harder to verify because synthetic media is cheap, and what should a reader demand before believing them?',
    },
    furtherReading: ['huang2024', 'simchon2025'],
    socialPressure: {
      group: 'Online comments',
      consensus: '“You can’t trust anything anymore — assume every image is AI.”',
      note: 'Blanket suspicion feels smart. Does it help you tell reliable from unreliable — or just make you stop checking?',
    },
    fomo:
      'A dramatic AI-generated-looking image is going viral. Everyone is sharing it with certainty; you feel pressure to share or condemn it immediately.',
    steelman: {
      target: 'AI-generated content makes it harder to trust what we see online.',
      prompt: 'State the strongest honest case for thinking AI has made information less trustworthy, even if you lean the other way.',
    },
  },
  {
    id: 'others-opinions',
    question: 'How much should other people’s opinions influence a decision?',
    learningObjective: 'Distinguish evidence from social pressure, and separate what you want from what you fear missing.',
    difficulty: 'foundation',
    framing:
      'Friends are choosing a course. Your feed says everyone is switching to a new tool. Your family has a view about your plans. Other people’s opinions are information — and pressure. How much weight should they get?',
    claim: 'A decision is probably right when the people around me agree with it.',
    assumptions: [
      { id: 'others-know-better', text: 'Other people know what is best for me better than I do.', note: 'Others know their own experience; they do not live your trade-offs.' },
      { id: 'preference-subjective', text: 'My own preference is just subjective, so it should not count much.', note: 'Values and goals are legitimate inputs to a decision — not noise.' },
      { id: 'agreement-correct', text: 'Agreement means correct.', note: 'Agreement can reflect shared information, shared pressure or shared blind spots.' },
    ],
    evidence: [
      {
        id: 'others-asch',
        basis: 'research',
        stance: 'challenges',
        title: 'Groups can move us away from what we see',
        body: 'In Asch’s line-judgment studies, a substantial share of participants conformed to a unanimous group’s visibly incorrect answer at least once. Social pressure can override direct evidence, especially when the group is unanimous.',
        readingId: 'asch1956',
      },
      {
        id: 'others-fomo',
        basis: 'research',
        stance: 'challenges',
        title: 'Fear of missing out is measurable — and it is a signal, not a guide',
        body: 'Przybylski and colleagues developed a scale for fear of missing out and found it correlated with lower mood and need satisfaction and with more social-media engagement. These are associations: FOMO describes a pull, not evidence that the missed thing was right for you.',
        readingId: 'przybylski2013',
      },
      {
        id: 'others-social-proof',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Other people also hold real information',
        body: 'Social proof is not irrational. When a decision is uncertain, other people’s choices often encode information you lack. The skill is asking whether they have independent evidence or are copying the same cue.',
        readingId: 'cialdini2007',
      },
      {
        id: 'others-values',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Your goals are data too',
        body: 'A decision that fits your values, constraints and goals is not “merely subjective”. It is the criterion the decision is supposed to serve. Other people can inform it; they cannot define it for you.',
      },
    ],
    perspectives: [
      {
        id: 'inform',
        label: 'Others inform',
        summary: 'Use other people’s experience as evidence about consequences, effort and hidden costs.',
        strongestPoint: 'It keeps dialogue and mentorship valuable.',
      },
      {
        id: 'pressure',
        label: 'Others pressure',
        summary: 'Unanimity, FOMO and status can crowd out your own assessment of trade-offs.',
        strongestPoint: 'It gives you a way to notice when you are being pushed.',
      },
      {
        id: 'align',
        label: 'Others help you see your values',
        summary: 'Other people’s questions can clarify what you actually want — as long as the decision stays yours.',
        strongestPoint: 'It turns disagreement into useful reflection.',
      },
    ],
    challenges: {
      ifAgree:
        'If group agreement is good evidence, how would you tell the difference between a group that knows something and a group that is simply copying each other?',
      ifDisagree:
        'When should you let others’ opinions outvote your own preference? Think of a decision where experience matters more than taste.',
    },
    furtherReading: ['asch1956', 'przybylski2013', 'cialdini2007'],
    socialPressure: {
      group: 'Your closest friends',
      consensus: 'Everyone has already decided. “Just go with it — everyone who skipped it regretted it.”',
      note: 'None of them has asked what you actually want. They have only shared what they chose.',
    },
    fomo:
      'Your friends are signing up for a trip next holiday. They keep posting photos from the last one; the deadline for joining is tonight.',
    steelman: {
      target: 'Other people’s opinions should have little influence on personal decisions.',
      prompt: 'State the strongest honest case for giving other people’s opinions real weight, even though you may disagree.',
    },
  },
  {
    id: 'confident-speaker',
    question: 'Is a confident speaker necessarily knowledgeable?',
    learningObjective: 'Separate confidence from calibration, and notice how fluent certainty persuades.',
    difficulty: 'foundation',
    framing:
      'One speaker answers instantly, no hedging, full eye contact. Another pauses, says “it depends” and names what they do not know. Who is more likely to be right?',
    claim: 'A confident, fluent speaker is usually more knowledgeable.',
    assumptions: [
      { id: 'confidence-expertise', text: 'Confidence shows expertise.', note: 'Confidence can reflect practice, status or habit — or genuine competence.' },
      { id: 'hedging-weak', text: 'Hedging is a sign of weakness.', note: 'Hedging can be accurate calibration when evidence is partial.' },
      { id: 'fluency-knowledge', text: 'Fast, fluent answers mean the person knows the subject.', note: 'Fluent wrong answers are a known hazard of fast intuition.' },
    ],
    evidence: [
      {
        id: 'confident-overconfidence',
        basis: 'research',
        stance: 'challenges',
        title: 'Overconfidence about judging news tracks with being fooled',
        body: 'Lyons and colleagues found that people who were overconfident in their ability to tell true from false headlines — rating themselves as more accurate than they actually were — were more susceptible to false news. Feeling certain was not the same as being right.',
        readingId: 'lyons2021',
      },
      {
        id: 'confident-analytic',
        basis: 'research',
        stance: 'challenges',
        title: 'Analytic thinking predicts better discernment',
        body: 'Pennycook and Rand found that a tendency to think analytically was associated with better discrimination between true and false headlines, while lack of reasoning explained more susceptibility than partisan motivation. The person who pauses to check may beat the smoothly confident one.',
        readingId: 'pennycook2019',
      },
      {
        id: 'confident-appropriate',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Confidence can be warranted',
        body: 'In domains with clear feedback and verified expertise — medicine, engineering, chess — confident answers are often accurate. The question is whether the speaker has earned confidence through track record, not whether they display it.',
      },
      {
        id: 'confident-signal',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Fluency is a social signal',
        body: 'Speaking quickly and without hesitation increases persuasiveness regardless of accuracy. That makes confidence a useful clue for a speaker to display — and a risky clue for a listener to reward.',
      },
    ],
    perspectives: [
      {
        id: 'calibration',
        label: 'Look for calibration',
        summary: 'A well-calibrated expert states ranges, names uncertainty and revises when challenged.',
        strongestPoint: 'It rewards accuracy about one’s own accuracy.',
      },
      {
        id: 'record',
        label: 'Look for a track record',
        summary: 'Has this person been right before, on questions that could be checked?',
        strongestPoint: 'It is evidence about the person, not just the performance.',
      },
      {
        id: 'content',
        label: 'Judge the argument',
        summary: 'Could the claim be checked even if a nervous person had said it? Confidence is not an argument.',
        strongestPoint: 'It keeps your decision tied to reasons you can examine.',
      },
    ],
    challenges: {
      ifAgree:
        'If confidence is good evidence of knowledge, how would you explain confident statements that turned out to be wrong — or people who are right but speak hesitantly?',
      ifDisagree:
        'When should you trust a confident expert over your own hesitation? What would make their confidence justified?',
    },
    furtherReading: ['lyons2021', 'pennycook2019'],
    socialPressure: {
      group: 'A seminar audience',
      consensus: 'Everyone is nodding at the speaker who answered in three seconds without blinking. You were about to ask for the evidence.',
      note: 'The room’s reaction is not the evidence.',
    },
    steelman: {
      target: 'A confident speaker is not necessarily more knowledgeable.',
      prompt: 'State the strongest honest case for treating confidence as a useful clue to expertise, even though you may disagree.',
    },
  },
  {
    id: 'recommendations',
    question: 'Does a recommendation system understand what we actually want?',
    learningObjective: 'Tell engagement apart from your own goals, and read “for you” as a prediction shaped by design.',
    difficulty: 'intermediate',
    framing:
      'The next video, the next product, the next post — chosen for you. It often feels right, and sometimes it knows your taste better than you do. Is “for you” the same as what you actually want?',
    claim: 'Recommendations show what I genuinely want.',
    assumptions: [
      { id: 'recs-reflect-wants', text: 'Recommendations reflect what I want.', note: 'They predict what you are likely to click or watch next, given past behaviour.' },
      { id: 'engaging-is-good', text: 'What is engaging is what is good for me.', note: 'Engagement is a measure of attention captured, not of value received.' },
      { id: 'algorithm-knows-me', text: 'The algorithm knows me better than I do.', note: 'It knows your patterns of reaction; it does not know your goals or how you feel afterwards.' },
    ],
    evidence: [
      {
        id: 'recs-design',
        basis: 'research',
        stance: 'complicates',
        title: 'Feeds are a design choice with measurable effects on exposure',
        body: 'In a large field experiment, replacing Facebook and Instagram’s default feed algorithms with reverse-chronological feeds changed what users saw, reduced time spent and engagement, and changed exposure to political and untrustworthy content — without measurably changing political attitudes. Ranking shapes experience by design.',
        readingId: 'guess2023',
      },
      {
        id: 'recs-shortform',
        basis: 'research',
        stance: 'challenges',
        title: 'Short-form use is associated with attention and mood outcomes',
        body: 'A review of 71 studies (N = 98,299) found that heavier short-form video use was associated with poorer cognition (r = −0.34), especially attention and inhibitory control, and poorer mental health (r = −0.21). The evidence is largely correlational, so it does not prove the feed caused the difference — and it does not mean all entertainment is harmful.',
        readingId: 'nguyen2025',
      },
      {
        id: 'recs-fomo',
        basis: 'research',
        stance: 'challenges',
        title: 'Fear of missing out pulls against intention',
        body: 'Przybylski and colleagues’ FOMO scale showed that people who more strongly feared missing out reported more social-media engagement and lower need satisfaction and mood. The pull to keep checking is real — and it is not the same as choosing worthwhile content.',
        readingId: 'przybylski2013',
      },
      {
        id: 'recs-goals',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Recommendations can serve you well',
        body: 'A good recommendation reduces search costs and surfaces things you would have loved but never found. The difference between a helpful recommendation and a capture is whether it serves the goal you actually hold.',
      },
    ],
    perspectives: [
      {
        id: 'assistant',
        label: 'A useful assistant',
        summary: 'Recommendations expand discovery and can know neighbourhoods of taste you would not have explored.',
        strongestPoint: 'It explains the genuine value of “for you”.',
      },
      {
        id: 'engagement',
        label: 'An engagement engine',
        summary: 'The system is optimised for a measurable proxy — watch time, clicks, returns — and that proxy can drift from your goals.',
        strongestPoint: 'It names the incentive you should inspect.',
      },
      {
        id: 'user-agency',
        label: 'A mirror for your habits',
        summary: 'Recommendations reflect what you have done before, which may be habits rather than intentions.',
        strongestPoint: 'It invites you to audit your own feed.',
      },
    ],
    challenges: {
      ifAgree:
        'If recommendations show what you genuinely want, why does stopping after an hour often feel different from how you expected before starting?',
      ifDisagree:
        'When has a recommendation genuinely given you something you wanted and would never have found alone? What made it work?',
    },
    furtherReading: ['guess2023', 'nguyen2025', 'przybylski2013'],
    socialPressure: {
      group: 'Your feed',
      consensus: '“Everyone is watching this right now.” The counter is rising, the next clip is already queued.',
      note: 'A trending counter measures attention, not what you set out to do.',
    },
    fomo:
      'A new trend is filling your feed. You have not joined, and the algorithm keeps showing you everyone who has.',
    steelman: {
      target: 'Recommendation systems do not understand what we actually want.',
      prompt: 'State the strongest honest case for trusting a recommendation system to know what you want, even though you may disagree.',
    },
  },
  {
    id: 'changing-mind',
    question: 'Is changing your mind a weakness or a sign of learning?',
    learningObjective: 'Distinguish evidence-based updating from caving to pressure, and decide when changing your mind is the right move.',
    difficulty: 'foundation',
    framing:
      'Someone who never changes their mind is called principled — or stubborn. Someone who changes it is called open-minded — or weak. When is changing your mind learning, and when is it something else?',
    claim: 'Changing your mind usually shows weakness or inconsistency.',
    assumptions: [
      { id: 'changing-inconsistent', text: 'Changing my view means I was inconsistent.', note: 'It can mean the evidence changed or you understood it better.' },
      { id: 'sticking-shows-strength', text: 'Sticking to my view shows strength of character.', note: 'Persistence is only a virtue when the reasons still hold.' },
      { id: 'evidence-only-confirms', text: 'Taking in evidence should mostly confirm what I already think.', note: 'Evidence that fits perfectly gives you nothing to learn from.' },
    ],
    evidence: [
      {
        id: 'mind-scout',
        basis: 'reasoning',
        stance: 'challenges',
        title: 'Wanting to see clearly is different from defending a view',
        body: 'Julia Galef’s “scout mindset” describes wanting to see the world as it is rather than protecting a position. From that stance, changing your mind when evidence warrants it is a calibration success, not a defeat.',
        readingId: 'galef2021',
      },
      {
        id: 'mind-reasoning',
        basis: 'research',
        stance: 'challenges',
        title: 'Reasoning is about how you think, not whether you flip',
        body: 'Pennycook and Rand found that analytic thinking predicts better discrimination between true and false headlines, while lack of reasoning explained more susceptibility than partisan motivation. The skill is examining evidence — which can end in either revising or keeping a position.',
        readingId: 'pennycook2019',
      },
      {
        id: 'mind-conformity',
        basis: 'research',
        stance: 'complicates',
        title: 'Not every change of mind is learning',
        body: 'When a unanimous group visibly disagreed, many participants in Asch’s experiments came around to the group’s answer. Changing under social pressure is the opposite of updating on evidence — the evidence here is what makes the two cases different.',
        readingId: 'asch1956',
      },
      {
        id: 'mind-keep',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Keeping a view can be learning too',
        body: 'After examining counterarguments, someone who keeps their original position with better reasons has learned just as much as someone who revises. The goal is a view that is responsive to reasons.',
      },
    ],
    perspectives: [
      {
        id: 'update',
        label: 'Revision is a feature',
        summary: 'If your view cannot change in the face of better evidence, it is not evidence-based to begin with.',
        strongestPoint: 'It makes updating a sign of calibration.',
      },
      {
        id: 'pressure-change',
        label: 'Some change is surrender',
        summary: 'Changing mainly to fit a group, avoid conflict or stop the discomfort is social conformity, not learning.',
        strongestPoint: 'It gives you the test: what exactly changed your mind, and was it evidence?',
      },
      {
        id: 'keep-refined',
        label: 'Keeping can also be learning',
        summary: 'Testing a view against strong objections and retaining it with sharper reasons is a real outcome.',
        strongestPoint: 'It refuses to reward mere contrarianism.',
      },
    ],
    challenges: {
      ifAgree:
        'If changing your mind is a weakness, what would it take for evidence to earn the right to change your view?',
      ifDisagree:
        'Not every change is learning. How would you tell the difference between updating on evidence and caving to social pressure?',
    },
    furtherReading: ['galef2021', 'pennycook2019', 'asch1956'],
    socialPressure: {
      group: 'A class debate',
      consensus: 'Everyone in the room now thinks one way, and the teacher is nodding. You caught a fact that contradicts the room.',
      note: 'Updating on evidence and changing to fit the room can look identical from outside.',
    },
    steelman: {
      target: 'Changing your mind is a sign of learning.',
      prompt: 'State the strongest honest case for treating consistency as a virtue, even though you may disagree.',
    },
  },
  {
    id: 'true-but-misleading',
    question: 'Can a true statement still create a misleading impression?',
    learningObjective: 'Notice cherry-picked facts, missing context and paltering — accuracy of individual sentences is not the same as accuracy of the picture.',
    difficulty: 'advanced',
    framing:
      'Every sentence in a post checks out. The numbers are real, the quotes are genuine — and yet the overall impression is wrong. Can true statements still mislead?',
    claim: 'If each fact is true, the overall message is trustworthy.',
    assumptions: [
      { id: 'true-cannot-mislead', text: 'True statements cannot mislead.', note: 'Which true facts you choose, and what you leave out, shapes the conclusion.' },
      { id: 'facts-sound-conclusion', text: 'If the facts are accurate, the conclusion is sound.', note: 'Relevant facts are needed, not just accurate ones.' },
      { id: 'quotes-guarantee-meaning', text: 'An accurate quote guarantees the original meaning.', note: 'A quote can be real and still be trimmed from a sentence that said the opposite.' },
    ],
    evidence: [
      {
        id: 'true-paltering',
        basis: 'research',
        stance: 'challenges',
        title: 'Truthful statements can be used to create false impressions',
        body: 'Rogers and colleagues studied “paltering”: using true statements to mislead. In their negotiation experiments it was common, and when the other side later discovered the truth, it damaged trust. People are persuaded by literal accuracy even when the impression is wrong.',
        readingId: 'rogers2017',
      },
      {
        id: 'true-caveat',
        basis: 'research',
        stance: 'challenges',
        title: 'A real caveat can invert a real conclusion',
        body: 'The 2024 meta-analysis by Huang, Jia and Yu reports a medium-sized overall improvement in resilience to misinformation (d = 0.60) — and also discusses possible “negative spill-over effects”, such as warnings that might increase distrust in real news. A post quoting only the caveat would be literally accurate and would misrepresent the study.',
        readingId: 'huang2024',
      },
      {
        id: 'true-selection',
        basis: 'reasoning',
        stance: 'complicates',
        title: 'Accuracy is necessary, not sufficient',
        body: 'A fact can be true, relevant to someone in some context, and still irrelevant to the question at hand. Checking whether each statement is true does not tell you whether the selection of statements is representative.',
      },
      {
        id: 'true-disclosure',
        basis: 'reasoning',
        stance: 'supports',
        title: 'True statements are still useful',
        body: 'None of this makes accuracy unimportant. The right response is to ask what was left out and what standard the facts would need to meet — not to assume every accurate statement is part of a trick.',
      },
    ],
    perspectives: [
      {
        id: 'framing',
        label: 'Framing is unavoidable',
        summary: 'Every summary selects. The question is whether the selection fairly reflects the whole picture.',
        strongestPoint: 'It avoids a naïve “just the facts” standard.',
      },
      {
        id: 'paltering',
        label: 'Selection can be manipulation',
        summary: 'When sources are chosen to create an impression they know is false, literal truth becomes a tool.',
        strongestPoint: 'It names the tactic without alleging every omission is deliberate.',
      },
      {
        id: 'read-the-whole',
        label: 'Go to the original context',
        summary: 'Open the study, the transcript, the full quote; compare what the source concludes with what the post says.',
        strongestPoint: 'It is practical: one click, often resolves it.',
      },
    ],
    challenges: {
      ifAgree:
        'If accurate facts guarantee a trustworthy message, how would you evaluate a post that quotes only a study’s caveat and not its main finding?',
      ifDisagree:
        'If every selection can mislead, how should a careful person summarise evidence at all? What would a fair summary include?',
    },
    furtherReading: ['rogers2017', 'huang2024'],
    socialPressure: {
      group: 'A comment thread',
      consensus: '“She’s literally quoting the study — check the sentence, it’s right there.”',
      note: 'The sentence is real. The question is what the rest of the paragraph says.',
    },
    steelman: {
      target: 'True statements can still create a misleading impression.',
      prompt: 'State the strongest honest case for trusting an accurate quote at face value, even though you may disagree.',
    },
  },
  {
    id: 'trustworthy-source',
    question: 'What makes a source trustworthy?',
    learningObjective: 'Replace “this looks trustworthy” with concrete checks: authorship, independence, proximity, track record and corrections.',
    difficulty: 'intermediate',
    framing:
      'A polished site, a confident writer, a screenshot with a lot of text — or an unfamiliar blog that links its evidence. What actually makes a source worth trusting?',
    claim: 'A source is trustworthy when it looks professional and states things confidently.',
    assumptions: [
      { id: 'confidence-trust', text: 'Trust depends on confident wording.', note: 'Confidence is cheap; calibration and track record are harder to fake.' },
      { id: 'famous-always-right', text: 'A famous publisher is always right.', note: 'Reputation raises the prior, but it is not a guarantee for each claim.' },
      { id: 'one-source-enough', text: 'One good source is enough.', note: 'Independence matters: two sources copying one original are not two sources.' },
    ],
    evidence: [
      {
        id: 'source-lateral',
        basis: 'research',
        stance: 'challenges',
        title: 'Better evaluators leave the page',
        body: 'In Wineburg and McGrew’s comparisons, professional fact-checkers judged unfamiliar sites more accurately than students or historians, largely because they read laterally — opening other sources to learn who was behind the site — instead of relying on the site’s own signals of authority.',
        readingId: 'wineburg2019',
      },
      {
        id: 'source-inoculation',
        basis: 'research',
        stance: 'challenges',
        title: 'Technique training improves source judgement',
        body: 'Media-literacy and inoculation interventions improve people’s ability to distinguish reliable from misleading material, and the evidence suggests technique-focused training does not turn people into blanket sceptics. Trust is a skill of calibration.',
        readingId: 'simchon2025',
      },
      {
        id: 'source-literacy',
        basis: 'research',
        stance: 'complicates',
        title: 'Effects are stronger with repeated practice',
        body: 'The Huang, Jia and Yu meta-analysis found that media-literacy interventions had stronger effects when they involved multiple sessions rather than a single session (for beliefs, d = 0.58 vs 0.23). One lesson is a start; checking sources repeatedly is what builds the habit.',
        readingId: 'huang2024',
      },
      {
        id: 'source-criteria',
        basis: 'reasoning',
        stance: 'supports',
        title: 'Five checks that travel well',
        body: 'Ask who is responsible for the claim, whether they were close to the event, what they have to gain, whether independent sources agree, and whether the outlet publishes corrections. These questions work for websites, videos, screenshots and AI-assisted content alike.',
      },
    ],
    perspectives: [
      {
        id: 'institution',
        label: 'Trust institutions with track records',
        summary: 'Outlets and experts with correction practices and transparency reduce your checking burden.',
        strongestPoint: 'It acknowledges that checking everything yourself is impossible.',
      },
      {
        id: 'inspect',
        label: 'Inspect the specific claim',
        summary: 'Even a reliable outlet can get a particular story wrong; check the claim, not just the logo.',
        strongestPoint: 'It prevents halo effects.',
      },
      {
        id: 'distributed',
        label: 'Triangulate across independence',
        summary: 'Look for sources that do not copy each other — different evidence, not the same press release.',
        strongestPoint: 'It makes “multiple sources” actually mean something.',
      },
    ],
    challenges: {
      ifAgree:
        'If professional polish and confident wording make a source trustworthy, how would you sort a slick site that cites nothing from a plain page that links its primary documents?',
      ifDisagree:
        'Is there any shortcut you still use — a brand you trust, a researcher you follow? What earns that trust, and what would break it?',
    },
    furtherReading: ['wineburg2019', 'huang2024', 'simchon2025'],
    socialPressure: {
      group: 'A shared screenshot',
      consensus: '“It’s from a real news site — look at the logo.” The screenshot has no link and no date.',
      note: 'A logo is a design element. A source is a traceable original.',
    },
    steelman: {
      target: 'Trust should depend on the source’s track record, not how it looks.',
      prompt: 'State the strongest honest case for using quick visual cues to judge a source, even though you may disagree.',
    },
  },
]

export function getArenaCase(id: string): ArenaCase | undefined {
  return ARENA_CASES.find((item) => item.id === id)
}

export function getArenaReading(id: string | undefined): ArenaReading | undefined {
  return id ? READINGS[id] : undefined
}

export const ARENA_EVIDENCE_LABEL_BY_STANCE: Record<ArenaStance, EvidenceLabel> = {
  supports: 'Supported',
  challenges: 'Contradicted',
  complicates: 'Mixed/Contested',
}

export interface ArenaDraft {
  mode: ArenaMode
  initialPosition: string
  rationale: string
  confidence: number | ''
  whatWouldChangeMind: string
  assumptionIds: string[]
  ownAssumptions: string[]
  examinedEvidenceIds: string[]
  evidenceNotes: string
  counterResponse: string
  steelmanResponse: string
  pressureResponse: string
  fomoWant: string
  fomoFear: string
  fomoOthers: string
  fomoTradeoffs: string
  decision: ArenaDecision | ''
  finalPosition: string
  finalRationale: string
  finalConfidence: number | ''
  transferResponse: string
}

export function createEmptyArenaDraft(mode: ArenaMode): ArenaDraft {
  return {
    mode,
    initialPosition: '',
    rationale: '',
    confidence: '',
    whatWouldChangeMind: '',
    assumptionIds: [],
    ownAssumptions: [],
    examinedEvidenceIds: [],
    evidenceNotes: '',
    counterResponse: '',
    steelmanResponse: '',
    pressureResponse: '',
    fomoWant: '',
    fomoFear: '',
    fomoOthers: '',
    fomoTradeoffs: '',
    decision: '',
    finalPosition: '',
    finalRationale: '',
    finalConfidence: '',
    transferResponse: '',
  }
}

export function positionShiftFromDecision(decision: ArenaDecision): PositionShift {
  switch (decision) {
    case 'retain':
      return 'retained'
    case 'refine':
      return 'refined'
    case 'change':
      return 'changed'
    case 'suspend':
      return 'suspended'
  }
}

function cleanLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function addNote(notes: ResearchNote[], label: string, content: string) {
  const text = content.trim()
  if (!text) return
  notes.push({ content: text, label, timestamp: new Date().toISOString() })
}

function buildNotes(caseItem: ArenaCase, draft: ArenaDraft): ResearchNote[] {
  const notes: ResearchNote[] = []
  if (draft.mode === 'fomo-lab') {
    addNote(notes, 'What I want', draft.fomoWant)
    addNote(notes, 'What I fear missing', draft.fomoFear)
    addNote(notes, 'What others expect', draft.fomoOthers)
    addNote(notes, 'Trade-offs and evidence', draft.fomoTradeoffs)
  }
  if (draft.mode === 'steelman') {
    addNote(notes, 'Strongest opposing view', draft.steelmanResponse)
  }
  if (draft.mode === 'social-pressure') {
    addNote(notes, `${caseItem.socialPressure?.group ?? 'Group'} consensus: my response`, draft.pressureResponse)
  }
  addNote(notes, 'My notes on the evidence', draft.evidenceNotes)
  addNote(notes, 'My response to the counterargument', draft.counterResponse)
  return notes
}

function buildSources(caseItem: ArenaCase, draft: ArenaDraft): Source[] {
  const seen = new Set<string>()
  const sources: Source[] = []
  for (const cardId of draft.examinedEvidenceIds) {
    const card = caseItem.evidence.find((item) => item.id === cardId)
    const reading = getArenaReading(card?.readingId)
    if (!card || !reading || seen.has(reading.id)) continue
    seen.add(reading.id)
    sources.push({
      id: reading.id,
      title: reading.title,
      publisher: reading.publication,
      date: reading.year,
      url: reading.url,
      excerpt: card.body.slice(0, 320),
    })
  }
  return sources
}

/**
 * Converts an Arena draft into updates for a LearningSession. The learner's
 * words are stored exactly as typed; curated content is never written into
 * learner fields, and nothing is sent to an AI model.
 */
export function buildArenaSessionUpdate(caseItem: ArenaCase, draft: ArenaDraft): Partial<LearningSession> {
  const ownAssumptions = draft.ownAssumptions.map((item) => item.trim()).filter(Boolean)
  const selectedAssumptions = caseItem.assumptions
    .filter((assumption) => draft.assumptionIds.includes(assumption.id))
    .map((assumption) => assumption.text)
  const shift = draft.decision ? positionShiftFromDecision(draft.decision) : undefined

  return {
    title: caseItem.question,
    origin: 'opinion-arena',
    caseId: caseItem.id,
    currentStage: 'reflect',
    encounter: {
      stage: 'encounter',
      topic: caseItem.question,
      question: caseItem.question,
      assumptions: [...selectedAssumptions, ...ownAssumptions],
    },
    think: {
      stage: 'think',
      initialPosition: draft.initialPosition,
      rationale: draft.rationale,
      confidence: draft.confidence,
      ...(draft.whatWouldChangeMind.trim()
        ? { whatWouldChangeMind: draft.whatWouldChangeMind }
        : {}),
    },
    attempt: { stage: 'attempt' },
    investigate: {
      stage: 'investigate',
      sources: buildSources(caseItem, draft),
      notes: buildNotes(caseItem, draft),
    },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: {
      stage: 'reflect',
      finalPosition: draft.finalPosition,
      finalRationale: draft.finalRationale,
      finalConfidence: draft.finalConfidence,
      ...(shift ? { positionShift: shift } : {}),
      ...(draft.transferResponse.trim() ? { transferResponse: draft.transferResponse } : {}),
    },
  }
}

/** Appends a later belief-revision note without touching earlier writing. */
export function appendArenaRevisit(
  reflect: ReflectStage,
  note: string,
  at: string = new Date().toISOString()
): ReflectStage {
  const text = note.trim()
  if (!text) return reflect
  return {
    ...reflect,
    revisits: [...(reflect.revisits ?? []), { note: text, at }],
  }
}

export const ARENA_READING_COUNT = Object.keys(READINGS).length
