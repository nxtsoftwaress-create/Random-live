/**
 * Long-form site content.
 *
 * These pages are the publisher content AdSense reviews: real, original pages
 * a reader can land on, not just the chat flow. The same objects drive the
 * React pages, the per-route metadata and the static HTML prerendered at build
 * time (so crawlers that never run JavaScript still see the text).
 *
 * No imports here — vite.config.ts reads this file in Node during the build.
 */

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ContentFaq {
  q: string;
  a: string;
}

export interface Article {
  /** Path without a leading slash, e.g. "how-it-works" or "guides/safety". */
  slug: string;
  kind: "guide" | "legal" | "page";
  /** <title> / og:title. */
  title: string;
  /** Visible H1. */
  heading: string;
  description: string;
  updated: string;
  intro: string;
  sections: ContentSection[];
  faq?: ContentFaq[];
}

export const SITE_URL = "https://random-live.vercel.app";
export const REPO_URL = "https://github.com/nxtsoftwaress-create/Random-live";

const UPDATED = "2026-12-05";

export const ARTICLES: Article[] = [
  {
    slug: "how-it-works",
    kind: "page",
    title: "How Random Live Works — Matching, Video & Moderation",
    heading: "How Random Live works",
    description:
      "A plain-English guide to how Random Live matches you with a stranger, how peer-to-peer video works, what the filters do and how moderation and reporting are handled.",
    updated: UPDATED,
    intro:
      "Random Live is a one-to-one random chat service. You open the site, choose a few preferences if you want to, and are paired with one other person for a video or text conversation. There is no feed, no follower count and no algorithm deciding what you should watch — only a matchmaker trying to find someone who is also waiting to talk right now.",
    sections: [
      {
        heading: "The whole flow in five steps",
        paragraphs: [
          "Every conversation follows the same short path. You can leave at any point, and nothing you do is posted publicly.",
        ],
        bullets: [
          "Read the community rules and confirm you are 18 or older.",
          "Continue as a guest — no email, password or phone number is required.",
          "Optionally check your camera and microphone, then choose video or text chat.",
          "Pick filters: language, interests, a chat topic, a country or an age range.",
          "Get matched, talk, then press Next to meet someone else or End to stop.",
        ],
      },
      {
        heading: "How a match is chosen",
        paragraphs: [
          "When you start a search, your request enters a waiting queue for the mode you picked (video or text). A matchmaker running on the server looks at everyone waiting in that queue several times per second and pairs people whose preferences fit each other.",
          "Filters are mutual. If you ask to meet someone in India and the other person asks for Spain, you are not paired — the matchmaker requires both sides to agree. Shared interests and a shared topic give a pair a small boost in the ranking, because conversations with something in common tend to last longer.",
          "Strict filtering is deliberately temporary. If a queue is small, an uncommon combination of filters could leave you waiting indefinitely, so after about ten seconds the matchmaker widens the search — language first, then the optional filters — and pairs you with the closest available person instead. You are never silently dropped from the queue, and a person who has been waiting a long time is always prioritised.",
          "Two people who met recently are not immediately matched again, so pressing Next gives you a genuinely new conversation rather than the same face.",
        ],
      },
      {
        heading: "Why the video never touches our servers",
        paragraphs: [
          "Video and audio travel directly between the two browsers using WebRTC. The server's only job is to introduce the two connections and pass small setup messages between them; the media itself does not pass through our infrastructure. That keeps bandwidth costs low and means there is no recording on our side.",
          "A direct connection is not always possible. Some mobile networks and corporate firewalls block peer-to-peer traffic, in which case the connection falls back to a relay (TURN) server. When that happens the media is relayed, still encrypted in transit, and nothing is stored afterwards.",
          "Microphone and camera access is requested by your browser and can be revoked at any time from the browser's site settings. Text chat works even if you decline both.",
        ],
      },
      {
        heading: "What the filters actually filter",
        paragraphs: [
          "Every filter is optional and defaults to no restriction. They exist to make a random conversation more likely to be a good one, not to build a profile of you.",
        ],
        bullets: [
          "Language — the language you want to speak; widens to global after ten seconds.",
          "Interests — tags used only to rank compatible pairs higher.",
          "Topic — a single subject both people would like to talk about.",
          "Country — match only with people who chose the same country.",
          "Gender — you say who you are and who you would like to meet; both sides must agree.",
          "Age range — an optional range checked against the other person's self-declared age, which is never displayed.",
        ],
      },
      {
        heading: "Moderation, reporting and blocking",
        paragraphs: [
          "Chat messages pass through a content filter before they are delivered, and the in-call menu has a one-tap report and block. Reporting captures the session identifiers needed to review what happened; blocking prevents that person from being matched with you again.",
          "Reports are reviewed by a human. Accounts and guest sessions that break the rules — nudity in public areas, harassment, threats, spam, sexual content involving minors — are removed, and serious cases are reported to the relevant authority.",
          "Everyone on the site must be 18 or older. If you believe you have been matched with someone under 18, end the call and report it immediately.",
        ],
      },
      {
        heading: "What we do not do",
        paragraphs: [
          "There is no public profile, no follower graph, no timeline and no recommendation feed. We do not sell conversation data, and we do not record video or audio. The session records we keep exist so that a report can be investigated and so the service can be operated — the privacy policy explains exactly what is stored and for how long.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Random Live really free?",
        a: "Yes. Chat is free and needs no account. The site is supported by advertising, which is why some pages carry ads.",
      },
      {
        q: "Do I need to sign up?",
        a: "No. You can chat as a guest with a temporary anonymous profile. There is no email or password step.",
      },
      {
        q: "Can the other person record me?",
        a: "We never record video or audio, but no website can stop someone from using screen-recording software on their own device. Treat a random chat like a public room and never share anything you would not want repeated.",
      },
    ],
  },

  {
    slug: "guides/random-video-chat-safety",
    kind: "guide",
    title: "Random Video Chat Safety: A Practical Checklist",
    heading: "Random video chat safety: a practical checklist",
    description:
      "How to stay safe in random video chat: what to keep private, how to spot scams and pressure tactics, what to do about nudity or harassment, and when to report.",
    updated: UPDATED,
    intro:
      "Random chat pairs you with a stranger in seconds, which is exactly what makes it fun — and exactly why a little caution matters. This guide is the checklist we would give a friend before their first call: what to share, what to refuse, and how to get out of a bad conversation quickly.",
    sections: [
      {
        heading: "Before the first call",
        paragraphs: [
          "Most problems in random chat are prevented before the camera is on. Three habits cover the majority of them.",
        ],
        bullets: [
          "Look at what is behind you. A plain wall beats a bedroom; a door or a window with an address visible is worse than either.",
          "Turn off notifications that show your name, workplace or phone number on screen.",
          "Decide in advance what you will not do — share a social handle, open a link, take the call somewhere private — and stick to it.",
        ],
      },
      {
        heading: "The four things never to share",
        paragraphs: [
          "A stranger on a random chat has no way to verify anything you say, and you have no way to verify them. Treat the first conversation as public.",
        ],
        bullets: [
          "Your full name, home address, workplace or school.",
          "Phone numbers, email addresses and social media handles.",
          "Bank details, card numbers, one-time codes or crypto wallet keys.",
          "Intimate images or anything you would not want screenshotted.",
        ],
      },
      {
        heading: "Recognising pressure and scams",
        paragraphs: [
          "Scams in random chat follow a pattern rather than a script. Someone rushes you, flatters you, or creates urgency — and then asks you to move to another app where there is no moderation and no report button.",
          "A common version is the recording threat: a stranger claims to have recorded you and demands payment. In almost every case the recording does not exist; the goal is panic. Do not pay. End the call, block, report, and keep the evidence by taking a screenshot of the messages.",
          "Investment and romance pitches are the other big category. If a stranger you met minutes ago mentions a trading platform, a guaranteed return, a relative who can help you invest, or a crypto wallet, the conversation is a scam. There is no exception to this rule.",
          "Requests to move to WhatsApp, Telegram, Instagram or Discord are usually about removing the safety net. It is fine to decline. Anyone who reacts angrily to a boundary was not going to respect the next one either.",
        ],
      },
      {
        heading: "When someone behaves badly",
        paragraphs: [
          "You do not owe a stranger an explanation, a warning or a second chance. Press Next and the conversation is over.",
          "Report nudity, harassment, threats, hate speech, spam and anything involving a minor. Reports include the session reference so the conversation can actually be reviewed rather than guessed at. Blocking is separate and permanent for that person: you will not be matched with them again.",
          "If someone appears to be under 18, end the call and report it. Do not continue the conversation to confirm.",
        ],
      },
      {
        heading: "Protecting your account and devices",
        paragraphs: [
          "Random Live itself never needs your password to anything, because there is no account system to phish. If a page claiming to be us asks for a password, it is not us.",
          "Keep your browser and operating system updated, use the built-in camera indicator to confirm when the camera is live, and close the tab when you are finished. Revoking camera and microphone permission for the site takes two clicks and is worth doing if you share the computer.",
        ],
      },
      {
        heading: "If something has already gone wrong",
        paragraphs: [
          "Stop the contact first: end the call, block the person and report the session. Then write down what happened, with times and any screenshots, while it is fresh.",
          "If you shared financial details, contact your bank immediately — a payment made under pressure can often be reversed if it is reported quickly. If you are being threatened or blackmailed, report it to your local police and to the platform where the contact continued. You are not the first person this has happened to, and asking for help early is the single thing that most improves the outcome.",
        ],
      },
    ],
    faq: [
      {
        q: "Is random video chat legal?",
        a: "One-to-one video chat between consenting adults is legal in most places. What is not legal — and not allowed here — is nudity in public areas, harassment, recording someone without consent where local law requires it, and any sexual content involving minors.",
      },
      {
        q: "Should I use my real name?",
        a: "No. Use a first name or a nickname. Nothing about the service requires your real identity.",
      },
    ],
  },

  {
    slug: "guides/icebreaker-questions",
    kind: "guide",
    title: "62 Icebreaker Questions That Actually Start a Conversation",
    heading: "62 icebreaker questions that actually start a conversation",
    description:
      "A grouped list of icebreaker questions for random video chat — light, curious, funny and deeper — plus how to ask them without turning the call into an interview.",
    updated: UPDATED,
    intro:
      "\"Hi\" and then silence is the most common way a random chat ends early. The fix is not a clever opening line — it is a question specific enough to answer in one sentence and open enough to continue. Here are the ones that work, grouped by how much they ask of the other person.",
    sections: [
      {
        heading: "Easy openers (safe with anyone)",
        paragraphs: [
          "These work regardless of language level, mood or how long the other person plans to stay. Pick one, then react to the answer rather than moving to the next question.",
        ],
        bullets: [
          "Where are you calling from?",
          "What time is it there right now?",
          "Is it hot or cold where you are?",
          "What were you doing five minutes before this?",
          "Are you supposed to be working right now?",
          "How did you find this site?",
          "First time doing random chat, or a veteran?",
          "What is the weather doing outside your window?",
          "Coffee, tea or something else entirely?",
          "What is the last thing you ate?",
          "Are you a morning person or a night person?",
          "What is within arm's reach of you right now?",
        ],
      },
      {
        heading: "Light and funny",
        paragraphs: [
          "Humour lowers the stakes, but avoid anything that requires the other person to perform. A question with an obvious silly answer is better than a joke that can land badly across cultures.",
        ],
        bullets: [
          "What is the most useless talent you have?",
          "What is a food you will defend with your life?",
          "What is the worst haircut you have ever had?",
          "If your week had a soundtrack, what song is playing?",
          "What is the strangest thing you have searched for this month?",
          "What would your pet say about you if it could talk?",
          "What is the most overrated movie of all time?",
          "What is a hill you are willing to die on that does not matter at all?",
          "What is the best bad decision you have made recently?",
          "If you had to delete one app forever, which one goes?",
        ],
      },
      {
        heading: "Curious and specific",
        paragraphs: [
          "Specific questions produce stories, and stories are what make a five-minute conversation memorable. Ask about something real rather than hypothetical.",
        ],
        bullets: [
          "What is something you learned this year that surprised you?",
          "What is the best thing in your city that tourists never find?",
          "What did you want to be when you were ten?",
          "What is a hobby you have abandoned and occasionally miss?",
          "What is the most interesting job you have heard of?",
          "What is a small thing that instantly improves your day?",
          "What is something everyone should try once?",
          "Who is the most interesting person you have met by accident?",
          "What is a book, film or song that changed how you see something?",
          "What are you slowly getting better at?",
          "What is a tradition in your family that outsiders find strange?",
          "What is the last thing that made you laugh out loud alone?",
        ],
      },
      {
        heading: "Travel and culture",
        paragraphs: [
          "Random chat is at its best when the other person is somewhere you have never been. Ask about the place, not the postcard version of it.",
        ],
        bullets: [
          "What is a local dish I should try if I visit?",
          "What is the one thing about your country that surprises visitors?",
          "Where would you go tomorrow if the flight were free?",
          "What is the longest journey you have made?",
          "What is a word in your language that has no English translation?",
          "Which city disappointed you, and why?",
          "What does a normal Sunday look like where you live?",
          "What is the best street food you have ever eaten?",
          "What is a custom visitors always get wrong?",
          "What is the most beautiful place within an hour of your home?",
        ],
      },
      {
        heading: "Work, study and ambition",
        paragraphs: [
          "Keep this light unless the other person leans in. Nobody wants to be interviewed about their career by a stranger.",
        ],
        bullets: [
          "What is the best part of your job?",
          "What is a skill you would learn if you had six free months?",
          "What is something you are working on right now, outside of work?",
          "What is the worst advice you have ever been given?",
          "What did you study, and do you use any of it?",
          "What is a small win you had this week?",
          "Would you rather work alone or in a team?",
          "What is a rule at your job that makes no sense?",
          "If money were not a factor, what would you do all day?",
          "What is the best piece of advice you have actually used?",
        ],
      },
      {
        heading: "Deeper questions (once the call has warmed up)",
        paragraphs: [
          "Save these for someone who has already stayed a few minutes and is asking questions back. They are personal but not invasive, which is the line worth holding with a stranger.",
        ],
        bullets: [
          "What is something you have changed your mind about?",
          "What is a moment you would happily live again?",
          "What is something you are proud of that nobody knows about?",
          "What is the kindest thing a stranger has done for you?",
          "What is a fear you have mostly got over?",
          "What does a good life look like to you?",
          "What is something you wish you had said to someone?",
          "What do you do when everything feels like too much?",
          "What is a lesson you learned the hard way?",
          "What would you tell yourself five years ago?",
        ],
      },
      {
        heading: "How to ask without turning it into an interview",
        paragraphs: [
          "A question is an invitation, not a form. Answer it yourself in a sentence before or after you ask — that makes it a conversation rather than an interrogation.",
          "Follow up on one detail instead of moving to the next item on the list. If they mention a dog, ask about the dog. The second question is where rapport happens; the first is just the door.",
          "If you get a short answer twice in a row, change direction rather than pressing. Some people are shy, some are distracted, and some are not interested in talking — all three are fine and none of them require you to work harder.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the best opening line?",
        a: "A specific, easy question about the other person's situation — where they are, what time it is there — works far better than a joke or a compliment.",
      },
      {
        q: "What if the conversation dies anyway?",
        a: "That is normal. Not every random match clicks. Press Next; the next conversation costs nothing.",
      },
    ],
  },

  {
    slug: "guides/video-chat-etiquette",
    kind: "guide",
    title: "Video Chat Etiquette: How to Be a Good Random Chat Partner",
    heading: "Video chat etiquette: how to be a good random chat partner",
    description:
      "Simple etiquette for random video chat — camera framing, sound, boundaries, what to do when a conversation is not working, and how to leave well.",
    updated: UPDATED,
    intro:
      "Random chat works because both people are taking a small risk on a stranger. A few habits make you the partner people are glad they met rather than the one they press Next on, and none of them require you to be extroverted.",
    sections: [
      {
        heading: "Set up before you press start",
        paragraphs: [
          "Most of what reads as rudeness on video is actually a setup problem. Check these once and they stop being issues.",
        ],
        bullets: [
          "Face a light source, not a window behind you — backlight turns you into a silhouette.",
          "Put the camera at eye level; a laptop on a low table is the least flattering angle there is.",
          "Use headphones when you can: it removes echo for both of you.",
          "Mute yourself if you are in a noisy place instead of making the other person listen to it.",
          "Fill the frame with your face and shoulders. Ceiling and empty room are not a conversation.",
        ],
      },
      {
        heading: "The first ten seconds",
        paragraphs: [
          "Say hello, say where you are, and ask one question. That is the entire opening. It does not need to be witty, and a smile does more work than a script.",
          "Do not open with a compliment about the other person's appearance. It is the most common opener and the one most likely to make someone uncomfortable, especially when English is not their first language and the tone is hard to read.",
        ],
      },
      {
        heading: "Boundaries are normal",
        paragraphs: [
          "Anyone can end a conversation at any time, for any reason, without explaining. That includes you. Pressing Next is not rude — it is the entire mechanic of the service.",
          "Ask before changing the subject to something personal, and accept a deflection the first time. If someone says they would rather not share where they work, that is the end of the topic, not an opening for a follow-up question.",
          "Never ask someone to do something on camera they have not offered. Nudity in public areas is against the rules and against the law in many places; a request alone is enough to be reported.",
        ],
      },
      {
        heading: "Language, accents and patience",
        paragraphs: [
          "You will meet people whose English is worse than yours, better than yours, or a different dialect entirely. Speak a little slower, avoid idioms in the first minute, and type the key word in chat when a word does not land — it is faster than repeating yourself three times.",
          "Do not correct someone's grammar unless they ask. Do not switch to a fake accent or baby-talk. If the language gap is too wide to make the conversation enjoyable, ending politely is kinder than pretending.",
        ],
      },
      {
        heading: "How to leave well",
        paragraphs: [
          "A short, friendly exit costs nothing and leaves both people feeling fine about the site.",
        ],
        bullets: [
          "If you are enjoying it but have to go: \u201cSorry, I have to run — nice talking to you.\u201d",
          "If it is not working: \u201cNot quite my vibe, but good luck!\u201d then press Next.",
          "If it is uncomfortable or inappropriate: end the call and report. No explanation needed.",
          "Do not disappear mid-sentence if you can help it, and do not promise to stay in touch you do not intend to keep.",
        ],
      },
      {
        heading: "Things that read badly across cultures",
        paragraphs: [
          "Random chat is a cross-cultural space by default, and some ordinary habits land differently elsewhere.",
        ],
        bullets: [
          "Asking someone's age, salary or relationship status in the first minute.",
          "Politics and religion as an opener — they are not small talk in most countries.",
          "Comments about someone's country's government, even as a joke.",
          "Eating loudly on camera, or taking a call on another device mid-conversation.",
          "Assuming someone's gender, nationality or language from how they look or sound.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Be the person you would want to be matched with: camera ready, sound working, curious about the other person, quick to respect a boundary and quick to end a conversation that is not working. That is the whole etiquette guide, and everything above is just detail.",
        ],
      },
    ],
  },

  {
    slug: "guides/language-exchange",
    kind: "guide",
    title: "Using Random Chat for Language Practice That Works",
    heading: "Using random chat for language practice that works",
    description:
      "How to practise a language in random video chat: setting expectations, useful phrases, correcting without derailing, and getting past the first awkward minute.",
    updated: UPDATED,
    intro:
      "Random chat is one of the few places you can speak a new language to a native speaker within thirty seconds, for free, with no scheduling. It is also chaotic, and a little structure makes the difference between five useful minutes and five awkward ones.",
    sections: [
      {
        heading: "Set the filter and say what you want",
        paragraphs: [
          "Choose the language you are practising in Preferences so the matchmaker looks for someone who selected the same one. Say it in your first sentence: \u201cHi, I'm learning Spanish — is it okay if I practise with you?\u201d Almost everyone says yes, and people are far more patient once they know why you are slow.",
          "If nobody is available, the search widens after about ten seconds. That is useful in its own way: a conversation across a language gap is harder, but it is also good practice at describing things when you do not have the word.",
        ],
      },
      {
        heading: "Have three questions ready",
        paragraphs: [
          "You do not need a lesson plan, just three questions you can ask without preparation, so the conversation does not stall while you translate in your head.",
        ],
        bullets: [
          "Where are you from, and what is it like there?",
          "What do you do on a normal day?",
          "What should I see if I visit your city?",
        ],
      },
      {
        heading: "Ask for corrections you can use",
        paragraphs: [
          "Unfiltered correction is exhausting and breaks the flow. Ask for something specific instead: \u201cCorrect me if I say something really wrong, but don't stop me for small mistakes.\u201d",
          "When you do not know a word, describe it instead of switching to English. That is where the actual learning happens: \u201cthe thing you use to open a bottle\u201d teaches you more than a translation you will forget.",
          "Type new words in the chat box as you go. The conversation keeps moving and you leave with a list instead of a vague memory.",
        ],
      },
      {
        heading: "Trade, do not take",
        paragraphs: [
          "A language exchange is a trade. Offer your own language in return, and give the other person room to practise it even if their level is lower than yours. The most common reason these conversations end early is one person turning the call into a free lesson.",
          "Be honest about your level up front. Saying \u201cI only know about fifty words\u201d sets an expectation and stops the other person from launching into a fast monologue you cannot follow.",
        ],
      },
      {
        heading: "When it is not working",
        paragraphs: [
          "Some matches will be a mismatch: someone wants a different language, someone is not interested in talking at all, or the level gap is too wide for either of you to enjoy it. Ending the call after a minute is normal here, and it is not a failure of your language skills.",
          "Practise in short bursts. Ten five-minute conversations teach more than one fifty-minute one, because each restart forces you through the introductions, the questions and the small talk that real fluency is built from.",
        ],
      },
    ],
  },

  {
    slug: "guides/making-friends-online-safely",
    kind: "guide",
    title: "Making Friends Online as an Adult — Safely, Without Oversharing",
    heading: "Making friends online as an adult, without oversharing",
    description:
      "How adults actually turn random chats into real friendships: pacing trust, moving to other apps safely, spotting one-sided connections, and keeping boundaries that hold.",
    updated: "2026-12-19",
    intro:
      "Adult friendship is harder than it used to be. Work is remote, school friends have scattered, and most social apps are built around broadcasting rather than talking. One-to-one random chat is one of the few places left where you simply meet a stranger and talk — which is why people do make genuine friends there. This guide is about doing that well: how a five-minute conversation becomes a friendship, and how to pace trust so that getting closer never means getting exposed.",
    sections: [
      {
        heading: "Why random chat works for friendship (and where it does not)",
        paragraphs: [
          "Random matching removes the two things that make adult friendship awkward: there is no audience, and there is no history. You are not performing for followers or worrying about mutual friends, so people tend to be more honest in the first five minutes than they would be at a party. The flip side is that there is also no shared context to fall back on. If the conversation stalls, there is no group activity to carry it, and either person can leave with one click.",
          "That combination means random chat is excellent for discovering whether you click with someone, and poor at doing the slow work of friendship by itself. Treat it as an introduction service you run for yourself: meet widely, notice who you genuinely enjoy, and then deliberately build the friendship somewhere with continuity — a regular call, a shared game, a language exchange, a hobby group.",
        ],
      },
      {
        heading: "The first conversation: aim for a second one",
        paragraphs: [
          "The goal of a first chat is not to exchange life stories. It is to find out whether talking to this person is easy, and to leave a thread you can pick up next time. Ask about something specific and current — what they are working on, learning, watching or cooking this week — rather than trading biographies. Specific answers give you something to remember and ask about later, which is most of what early friendship is made of.",
          "Notice how the conversation feels, not just what is said. A good sign is balanced curiosity: they ask you things back, they remember what you said ten minutes ago, and silence does not feel like a test. A bad sign is intensity — someone who declares you their best friend, soulmate or business partner within one call is not being friendly, they are skipping steps, and skipping steps is how manipulation usually starts.",
        ],
        bullets: [
          "Share opinions and stories before facts: what you enjoy, not where you live.",
          "Use a first name or nickname until you have talked several times.",
          "End while it is going well and say you would like to talk again — that is a compliment, not a rejection.",
          "If someone pushes for personal details early, treat the push itself as the answer about them.",
        ],
      },
      {
        heading: "Moving to another app without losing the safety net",
        paragraphs: [
          "At some point a real friendship needs a way to continue, and random chat deliberately has no accounts or friend lists. Moving to another platform is normal — but it is also the moment most scams and most boundary problems begin, because you leave moderation, reporting and blocking behind. The rule that keeps you safe is simple: move slowly, and move to a place where you control what is visible.",
          "Prefer a platform where you can use a username instead of your phone number, keep your profile private, and block without the other person being notified. Share that handle only after a few good conversations on different days — not in the first call, however well it went. Someone who is genuinely interested in friendship will happily talk again tomorrow; someone running a script needs you off the moderated platform today.",
          "Keep early contact on that one platform. Do not hand over your email, your main social accounts, your workplace or your location in the same week. Each of those is a separate door, and you get to open them one at a time, weeks apart, as trust is actually earned.",
        ],
      },
      {
        heading: "Building the friendship on purpose",
        paragraphs: [
          "Friendships that survive are built on rhythm, not intensity. A short call at a regular time — Sunday coffee, a weekly language swap, watching the same series and comparing notes — does more than one marathon conversation followed by silence. Suggest something concrete and low-pressure, and notice whether they show up. Reliability in small things is the best predictor of reliability in big ones.",
          "Give the friendship a shared activity as well as conversation. Playing a game together, practising a language, cooking the same recipe on a call or working through a course gives you things to talk about when life is quiet, and it shows you how someone behaves when they are losing, learning or bored — information pure chat never gives you.",
          "Expect asymmetry at times and do not panic about it. Adult lives get busy; a friend who replies slowly for two weeks is usually just busy. What matters is the pattern over months: do they come back, do they ask about your life too, and do you feel better or worse after talking to them?",
        ],
      },
      {
        heading: "Boundaries that protect the friendship",
        paragraphs: [
          "Clear boundaries are not the opposite of closeness; they are what makes closeness sustainable. Decide in advance what you do not do with online friends — lend money, share intimate photos, keep secrets from everyone else in your life, be available at 3 a.m. every night — and hold those lines kindly and consistently. A real friend may be disappointed by a boundary, but they will respect it. Someone who punishes you for one is telling you who they are.",
          "Money deserves its own rule: never lend, invest, receive or forward money for someone you met online, however convincing the story. This single rule prevents almost every financial scam that grows out of online friendship, including the long, patient ones that take months to set up.",
          "Finally, keep your offline life in the loop. Mention your online friends to people you know in person, the way you would mention any friend. Secrecy is the environment manipulation needs; a friendship that can survive daylight usually deserves to.",
        ],
      },
      {
        heading: "When to walk away",
        paragraphs: [
          "End a connection that consistently leaves you anxious, guilty or drained; that punishes boundaries; that asks for money, secrecy or images; or that only appears when it wants something. You do not need proof of bad intent — a pattern that makes your life smaller is reason enough. Block, report if rules were broken, and do not negotiate with someone who has shown you they will not respect a no.",
          "Walking away from a bad connection is not a failure of online friendship. It is the skill that makes the good ones possible: meet widely, trust slowly, and invest in the people who earn it.",
        ],
      },
    ],
    faq: [
      {
        q: "How long should I wait before sharing a social media handle?",
        a: "Several good conversations on different days is a sensible minimum. Prefer a username-based platform with a private profile over your phone number or main account, and keep other details back until trust is established over weeks, not hours.",
      },
      {
        q: "Is it normal to feel close to someone quickly online?",
        a: "Yes — talking without an audience can feel intimate fast. Enjoy it, but let your trust move slower than your feelings. Time and consistency are the evidence that closeness is mutual and safe.",
      },
      {
        q: "What if they ask to meet in person?",
        a: "Only after a long, consistent online friendship, in a public place, telling someone you trust where you will be and when you expect to be back. There is no deadline by which an online friendship must become an offline one.",
      },
    ],
  },

  {
    slug: "guides/avoiding-scams-in-random-chat",
    kind: "guide",
    title: "Avoiding Scams in Random Chat: Scripts, Red Flags & Recovery",
    heading: "Avoiding scams in random chat: scripts, red flags and recovery",
    description:
      "The exact scam scripts used in random video and text chat — crypto pitches, recording threats, romance and job scams — how to recognise each in the first minute, and what to do if you already fell for one.",
    updated: "2026-12-19",
    intro:
      "Scammers use random chat for the same reason everyone else does: it puts them face to face with a stranger in seconds, with no account history to check. The good news is that scams are scripts, not improvisation. Once you know the handful of scripts in circulation, you can recognise one in the first minute — usually before any harm is done. This guide walks through each script, the moment it gives itself away, and what to do if you are already partway into one.",
    sections: [
      {
        heading: "The one rule that defeats almost every scam",
        paragraphs: [
          "Nearly every scam in random chat needs the same two things from you: move to another app, and eventually move money or information. So the master rule is this: never send, receive, invest or forward money for someone you met in random chat, and never share codes, passwords or financial details with them. No exceptions for emergencies, romance, business opportunities or apparent officialdom. A legitimate person will never need a stranger from a chat app to move money for them.",
          "The second rule is about pace. Scams run on urgency — an opportunity closing, a relative in trouble, a threat with a deadline. Urgency is manufactured to stop you thinking and to stop you asking anyone else. Whenever a conversation suddenly becomes urgent, slow it down deliberately: end the call, sleep on it, and describe it out loud to someone you trust. Scripts collapse under daylight.",
        ],
      },
      {
        heading: "Script 1: the crypto or investment mentor",
        paragraphs: [
          "This is currently the most common script. A friendly, attractive or successful-seeming stranger chats normally for a while, then mentions — casually, as if it just came up — that they trade crypto, forex or stocks, often guided by a relative, a teacher or an insider. They show screenshots of profits. They offer to teach you, for free, because they like you. The platform they guide you to is fake: deposits go in, the balance appears to grow, small withdrawals may even work, and then a larger deposit is trapped behind invented taxes and fees.",
          "The giveaway is the pivot: a stranger who met you minutes ago steering the conversation to money. Real investors do not recruit strangers on chat apps, guaranteed returns do not exist, and screenshots prove nothing. End the call the moment investing comes up, however likeable the person seemed — likeability is the product being sold.",
        ],
      },
      {
        heading: "Script 2: the recording threat",
        paragraphs: [
          "A stranger encourages you to do something embarrassing or intimate on camera, then claims to have recorded you and demands payment to delete it, sometimes naming your social accounts if you shared them. In the overwhelming majority of cases there is no usable recording, or none at all — the business model is panic, and paying marks you as someone who pays, which usually leads to larger demands rather than deletion.",
          "Do not pay. Do not negotiate. End the call, block, report the session, and screenshot any messages before blocking on other platforms. If images of you are actually posted anywhere, report them to that platform as non-consensual imagery — major platforms remove them — and report the extortion to your local police. You will not be in trouble for having been targeted.",
        ],
      },
      {
        heading: "Script 3: romance that moves too fast",
        paragraphs: [
          "Romance scripts borrow the language of connection: intense flattery, constant messaging, a future described in detail within days. The person is often supposedly working abroad, in the military, on an oil rig or otherwise unable to video call normally — yet somehow met you on a video chat. Sooner or later comes the emergency: a customs fee, a medical bill, a ticket home, a frozen account that only you can unfreeze.",
          "The giveaway is speed plus circumstance: deep feelings in days, from someone whose life conveniently prevents verification and eventually requires money. Slow everything down. A real person can wait; a script cannot, because it is being run on many people at once.",
        ],
      },
      {
        heading: "Script 4: jobs, tasks and easy money",
        paragraphs: [
          "A stranger offers remote work: liking videos, rating products, processing payments, reshipping parcels, or testing a payment system by receiving and forwarding funds. The early tasks may even pay small amounts to build trust. Then you are asked to deposit your own money to unlock earnings, or you discover the money passing through your account was stolen and you are now part of laundering it.",
          "Legitimate employers do not recruit on random chat, never ask you to pay to work, and never route company money through a new hire's personal account. If a job requires your bank account before it requires your skills, it is not a job.",
        ],
      },
      {
        heading: "Script 5: links, codes and account theft",
        paragraphs: [
          "Some scripts skip money and go straight for your accounts. A stranger sends a link to a profile, a photo album, a game or a verification page that asks you to log in — the page is a copy, and your password goes to them. Others ask you to read out a code that just arrived by text, claiming it proves you are real; that code is actually resetting your password or approving a payment.",
          "Never log in through a link a stranger sent, and never read out or forward a one-time code to anyone, for any reason. No legitimate service, and certainly no stranger, ever needs your code. If you clicked and entered details, change that password immediately from the real site, turn on two-factor authentication, and check for unfamiliar sessions.",
        ],
      },
      {
        heading: "If you already fell for one",
        paragraphs: [
          "Act in this order. First, stop all contact: block everywhere and do not explain yourself. Second, protect money: call your bank, explain exactly what happened, and ask about reversing payments and flagging the account — speed genuinely matters here. Third, protect accounts: change passwords you may have exposed, starting with email, and enable two-factor authentication. Fourth, preserve evidence: screenshots, usernames, wallet addresses, transaction IDs and timestamps, stored somewhere safe.",
          "Then report: to the platform where contact continued, to your local police or national fraud reporting service, and here, so the session can be reviewed. Finally, tell someone. Shame is the scammer's last tool — it keeps victims silent and lets the same script run on the next person. Being targeted says nothing about your intelligence; these scripts are professionally built to work on careful people.",
        ],
      },
    ],
    faq: [
      {
        q: "They showed me ID and video-called me. Can it still be a scam?",
        a: "Yes. IDs are forged or stolen, and video can be recorded, filtered or performed by someone hired for the purpose. Verification that matters is time, consistency and never being asked for money or codes.",
      },
      {
        q: "I only lost a small amount. Is it worth reporting?",
        a: "Yes. Reports connect cases, help banks spot patterns, and sometimes recover funds. Small test payments are also how scripts identify people to target again, so block and report even then.",
      },
      {
        q: "What should I do when a conversation turns to money?",
        a: "End it. You do not owe an explanation or a polite exit to a script. Press Next, and report the session if a pitch was made, so moderation can act on it.",
      },
    ],
  },

  {
    slug: "guides/language-practice-video-chat",
    kind: "guide",
    title: "Language Practice on Video Chat: A Complete Method",
    heading: "Language practice on video chat: a complete method",
    description:
      "Turn random video chat into serious language practice: setting up exchanges, structuring a 30-minute session, correcting each other kindly, building vocabulary, and staying safe while you learn.",
    updated: "2026-12-19",
    intro:
      "Apps teach you words; people teach you a language. Random video chat is one of the fastest ways to get real speaking practice, because it supplies the one thing courses cannot: a native speaker, right now, who will react to what you actually say. Used casually it is fun. Used with a method, it is how people become genuinely conversational. Here is the method — how to find partners, structure a session, handle correction, and turn random chats into steady progress.",
    sections: [
      {
        heading: "Set up the match for learning, not luck",
        paragraphs: [
          "Start by choosing your target language in the filters and, if the option exists, a language-exchange or learning topic. Say what you are doing in the first ten seconds: “I am learning Spanish, I am about A2, can we talk slowly?” That one sentence changes the conversation — the other person slows down, simplifies, and stops apologising for your mistakes. Most people are flattered that you are learning their language and happy to help, especially if you offer the same in return.",
          "Expect to press Next several times before finding someone who wants to practise. That is normal and not rejection: many people are there for general chat. Treat each short call as a free warm-up rep — your opening sentence gets smoother every time you say it.",
        ],
      },
      {
        heading: "The 30-minute exchange structure",
        paragraphs: [
          "The fairest and most effective format is a timed exchange: half the session in each language. Agree it up front — “15 minutes Spanish, then 15 minutes English?” — and actually switch when the timer ends, even mid-story. Without a timer, the stronger shared language always wins, and the person who needs practice most gets the least.",
          "Within your half, drive the conversation with prepared material. Bring three things: a short story about your week, five questions you want to ask, and a list of words you learned recently that you want to use out loud. Prepared material is the difference between practising and merely surviving — you choose the vocabulary and grammar you are stretching, instead of only reacting.",
        ],
        bullets: [
          "Minutes 0–2: agree languages, levels and the switch time.",
          "First half: your target language — your story, your questions, your new words.",
          "Switch on the timer, even if it feels abrupt; fairness keeps partners coming back.",
          "Second half: their target language — be the patient native speaker you want to meet.",
          "Last two minutes: exchange corrections and agree whether to talk again.",
        ],
      },
      {
        heading: "Correction without killing the conversation",
        paragraphs: [
          "Constant interruption destroys fluency and confidence; no correction at all fossilises mistakes. The middle path is delayed correction: ask your partner to note your errors — or simply remember the worst two or three — and share them at the end of your half. For errors that block meaning, a quick recast works best: they repeat your sentence back correctly as a natural reply, and you repeat the corrected version once and move on.",
          "Be specific about what you want. “Correct my verb endings, ignore my accent” gives your partner a job they can actually do. And return the favour at the same standard: correct them the way you asked to be corrected, kindly and briefly.",
        ],
      },
      {
        heading: "Build vocabulary from real conversations",
        paragraphs: [
          "Keep a notebook or notes app open during calls. When you reach for a word and cannot find it, that gap is gold: ask, write the word down with the sentence you needed it in, and use it again before the call ends. Words learned at the moment of need stick far better than words from a list, because your brain has already built the slot for them.",
          "After the call, spend five minutes reviewing: read your new words aloud, write one sentence with each, and add them to whatever flashcard system you use. Five minutes of review doubles the value of a thirty-minute call. Before the next session, glance at the list and plan to use three of the words again — recycling is what moves vocabulary from recognition into speech.",
        ],
      },
      {
        heading: "Levels, plateaus and what to practise when",
        paragraphs: [
          "Beginners (A1–A2) should optimise for volume and courage: short calls, memorised openers, present tense, everyday topics. Your goal is to stop translating in your head. Intermediate learners (B1–B2) should optimise for range: past and future stories, opinions with reasons, hypotheticals, and the connectors — however, although, on the other hand — that make speech sound adult. Advanced learners (C1+) should optimise for precision: idiom, register, humour, and discussing abstract topics like work, politics and culture without simplifying.",
          "Plateaus usually mean your conversations have become comfortable. Deliberately choose harder topics, ask partners to speak at natural speed, or ban your fallback language for the whole half. Discomfort, in small doses, is the curriculum.",
        ],
      },
      {
        heading: "Finding regular partners — safely",
        paragraphs: [
          "A regular partner who knows your level and your life is worth ten strangers, because conversation builds on itself. When a session goes well, suggest a regular time and, if you both want continuity, exchange a username on a platform where you control your visibility — after a few sessions, not the first. Keep the same safety rules as any online friendship: no money, no codes, no personal details rushed, and boundaries respected on both sides.",
          "Keep meeting new people too, even with regulars in place. Different regions, ages and speaking styles are exactly the variety that makes you robust in the real world, where nobody speaks like your practice partner.",
        ],
      },
    ],
    faq: [
      {
        q: "I am too shy to speak. Where do I start?",
        a: "Start with text chat in your target language, then short video calls with a memorised opener. Shyness fades with reps, and strangers you will never meet again are the lowest-stakes audience that exists.",
      },
      {
        q: "How often should I practise to see progress?",
        a: "Three 30-minute exchanges a week, with five minutes of vocabulary review after each, will move most learners noticeably in two to three months. Consistency beats occasional marathon sessions.",
      },
      {
        q: "What if my partner only wants to speak my language?",
        a: "Politely insist on the timer once. If they will not switch, thank them and find another partner — an exchange that only flows one way is free tutoring, and it will not last.",
      },
    ],
  },

  {
    slug: "guides/conversation-topics-by-interest",
    kind: "guide",
    title: "Conversation Topics by Interest: What to Talk About on Random Chat",
    heading: "Conversation topics by interest: what to talk about",
    description:
      "Deep conversation topics organised by interest — music, film, sport, food, travel, gaming, books and work — with follow-up questions that keep a random chat alive past the first minute.",
    updated: "2026-12-19",
    intro:
      "“Where are you from?” buys you thirty seconds. What buys you thirty minutes is a shared interest explored properly — not just naming favourites, but comparing, recommending, disagreeing and telling the stories behind them. This guide organises conversation topics by interest, with the follow-up questions that turn a topic into a conversation. Pick the section that fits the person in front of you, or use the interest filters to meet people who already share yours.",
    sections: [
      {
        heading: "How to use a topic without interrogating",
        paragraphs: [
          "A topic works when it becomes an exchange, not a quiz. The pattern is: ask, answer your own question too, then follow the most interesting thread. If they mention a band, do not move to the next question on your list — ask how they found them, what they were doing when that album mattered, and what they would play you first. Specifics invite stories, and stories are what people remember.",
          "Opinions are better fuel than facts. “What is the best film you have seen this year, and what did everyone else get wrong about it?” will outlast “Do you like films?” every time. Disagree warmly when you do — a friendly argument about the greatest striker or the correct way to make tea is a conversation, not a conflict.",
        ],
      },
      {
        heading: "Music",
        paragraphs: [
          "Music is the fastest route to someone's inner life. Beyond favourite artists, ask: what song is on repeat right now, what did you listen to as a teenager that you would defend in public, what concert changed how you hear a band, and what music does your city or country make that the rest of the world misses? Swap one recommendation each and actually describe why — the describing is the conversation.",
          "A reliable deepener: “What song would play over the credits of your life so far?” It sounds playful and reliably produces a real answer.",
        ],
      },
      {
        heading: "Film and television",
        paragraphs: [
          "Ask what they have watched recently that surprised them, which beloved classic they secretly find boring, and what they rewatch when they are ill or homesick. Compare how films from their country portray everyday life versus how the rest of the world imagines it. Trade one recommendation with a rule attached: no spoilers, and report back next time — which quietly creates a reason for a next time.",
        ],
      },
      {
        heading: "Sport",
        paragraphs: [
          "Sport gives you loyalty, ritual and argument in one package. Which team, and why that team — family, city, or one unforgettable match? What is the best sporting moment they witnessed live? Which sport do they respect but cannot watch, and which do they watch but cannot explain? If you support rivals, lean into it kindly; sporting disagreement is one of the safest forms of debate there is.",
        ],
      },
      {
        heading: "Food and cooking",
        paragraphs: [
          "Everyone eats, and everyone has opinions. Ask what dish tastes like home, what they cook when they want to impress someone, what ingredient they would ban forever, and what their city does better than anywhere else. Describe a meal from your own culture properly — ingredients, occasion, who cooks it — and ask them to do the same. Food talk crosses every language barrier, especially with hand gestures.",
        ],
      },
      {
        heading: "Travel and places",
        paragraphs: [
          "Skip the bucket-list exchange and ask for stories: the trip that went wrong in the best way, the place that did not match its reputation, the small town nobody visits that they would defend. Ask what a visitor always gets wrong about their home, and where they would take you in their city with one free afternoon and no money. You will learn more about a place in five minutes of that than in an hour of landmarks.",
        ],
      },
      {
        heading: "Gaming, books and making things",
        paragraphs: [
          "For gamers: what are you playing, what game do you return to every year, and what game would you erase from memory to experience again? For readers: the book you press into people's hands, the author you outgrew, fiction or non-fiction when life is stressful? For makers — coders, artists, musicians, builders — ask what they are working on right now and what part is defeating them. People light up when asked about a project in progress, and you get to watch someone think.",
        ],
      },
      {
        heading: "Work, study and the future",
        paragraphs: [
          "Handled lightly, work is a rich topic: what does a good day in your job actually look like, what skill are you trying to build this year, what would you do if money were boring and solved? Students can compare how education works in their countries, which is endlessly surprising. Keep it curious rather than evaluative — you are exploring a life, not reviewing a CV — and never press for an employer name, salary or anything identifying.",
        ],
      },
      {
        heading: "When the topic runs dry",
        paragraphs: [
          "Every conversation has a natural end, and recognising it is a skill, not a failure. If answers get shorter and energy drops, either change register — from facts to a story, from light to a slightly deeper question — or close warmly: “I enjoyed this, I am going to head off.” A good ending leaves both people glad they met, which is the whole point. Then press Next and start again; the next stranger has a whole different set of interests to explore.",
        ],
      },
    ],
    faq: [
      {
        q: "How do I find people who share my interests?",
        a: "Use the interest and topic filters before you search. Matching favours people whose interests overlap with yours, so a minute spent choosing tags saves several mismatched calls.",
      },
      {
        q: "What topics should I avoid with strangers?",
        a: "Anything that requires personal details to answer, and anything you would not discuss in a public place. Politics and religion can work between willing adults, but read the room and drop them the moment the other person is not enjoying it.",
      },
    ],
  },

  {
    slug: "guides/camera-and-microphone-troubleshooting",
    kind: "guide",
    title: "Camera & Microphone Not Working? Video Chat Troubleshooting Guide",
    heading: "Camera and microphone troubleshooting for video chat",
    description:
      "Fix the common video chat problems step by step: blocked permissions, black screen, echo, frozen video, no audio, and accessibility options including text chat and captions.",
    updated: "2026-12-19",
    intro:
      "Most video chat problems are not broken hardware. They are a permission the browser remembered, another app holding the camera, or a network struggling with upload speed. This guide works through the failures in the order they actually occur, from the thirty-second fixes to the deeper ones, and finishes with accessibility options for people who cannot — or prefer not to — use voice and video at all.",
    sections: [
      {
        heading: "First, the thirty-second checks",
        paragraphs: [
          "Before changing any settings, rule out the embarrassingly common causes. Is there a physical shutter or privacy cover over the camera? Is the microphone muted by a hardware switch or a function key — many laptops have one, often with a small light? Are you wearing headphones that the computer has not detected, so audio is going somewhere you cannot hear? And is another app — a meeting, a recording tool, another browser tab — already using the camera? Most browsers allow only one app at a time to hold it.",
        ],
        bullets: [
          "Close other video apps and tabs, then reload the page.",
          "Check for a camera cover, shutter or mute light on the device.",
          "Unplug and replug headsets; try without headphones to isolate the problem.",
          "Try the site's camera and microphone check page before entering a call.",
        ],
      },
      {
        heading: "“Permission denied” and the browser remembering no",
        paragraphs: [
          "When a site asks for camera and microphone access and you click Block — even by accident, even months ago — the browser remembers and will not ask again. The fix is in the address bar: click the padlock or tune icon next to the site address, find Camera and Microphone in the site settings, and set both to Allow. Then reload the page. On a phone, the same control lives in the browser's site settings, and sometimes also in the operating system's app permissions for the browser itself — both layers must allow access.",
          "If you share the computer, this is also how you revoke access afterwards: same menu, set to Block or Ask. Two clicks, and the site cannot use your devices until you allow it again.",
        ],
      },
      {
        heading: "Black screen, frozen picture or the wrong camera",
        paragraphs: [
          "A black preview with a working camera light usually means another application is holding the device, or the browser picked a virtual camera left behind by streaming or meeting software. In the browser's settings, under Privacy and security, then Site settings, then Camera, you can choose which camera the browser offers sites by default. Pick the real one, reload, and test again.",
          "Frozen video with continuing audio is almost always bandwidth: your upload speed cannot sustain the picture. Move closer to the router, pause large uploads and cloud backups, close other streaming, or switch to a wired connection if you can. If the network cannot be improved, text chat uses almost no bandwidth and keeps the conversation alive while video recovers.",
        ],
      },
      {
        heading: "No audio, quiet audio and echo",
        paragraphs: [
          "If they cannot hear you, check in this order: the mute button in the call, the microphone the browser selected (same site-settings page as the camera), the input level in your operating system's sound settings, and whether a headset's inline mute switch is on. Speak and watch the level meter in system settings — if it does not move there, the problem is the device or its permissions, not the website.",
          "Echo — hearing yourself through the other person's speakers — is fixed with headphones on either side. If you cannot use headphones, lowering speaker volume and moving the microphone further from the speakers helps. Persistent robotic or choppy audio is, like frozen video, usually upload bandwidth or a struggling Wi-Fi signal rather than a broken microphone.",
        ],
      },
      {
        heading: "Connection problems: spinning, failing to match, dropping",
        paragraphs: [
          "Video here connects directly between browsers, which is fast and private but sensitive to strict networks. Corporate, school and some mobile networks block direct connections; the service then falls back to a relay, which takes a few seconds longer to establish. If calls repeatedly fail to connect on one network but work on another, the network is the cause — try mobile data versus Wi-Fi, or disable a VPN, which frequently interferes with real-time connections.",
          "Repeated drops mid-call point to an unstable connection rather than the site: watch whether other real-time apps struggle at the same moments. A wired connection, a router restart, or simply moving rooms fixes more of these than any setting.",
        ],
      },
      {
        heading: "Accessibility: chatting without voice or video",
        paragraphs: [
          "Text chat is a full mode here, not a fallback: you can meet people, use filters and hold complete conversations without a camera or microphone at all. That serves people who are deaf or hard of hearing, people with speech differences, people in shared or quiet spaces, and anyone who simply prefers typing. Choosing text is not a lesser experience and needs no explanation to the other person.",
          "If you use a screen reader or keyboard navigation, the content pages — guides, safety rules, privacy and terms — are plain semantic HTML that works with assistive technology, and the chat interface keeps focus order predictable. Browser-level tools help too: live captions in some browsers can caption call audio, zoom works without breaking layout, and operating-system dictation can type your messages if a keyboard is difficult.",
          "For low-vision users, increasing browser zoom to 150–200% keeps controls reachable; for motion sensitivity, the interface avoids autoplaying animation in content areas. If you hit an accessibility barrier we have not covered, tell us through the contact page — specific reports (“the report button is unreachable by keyboard on this screen”) are the ones we can act on fastest.",
        ],
      },
      {
        heading: "Still stuck? A clean-slate reset",
        paragraphs: [
          "If nothing above works, reset in this order: reload the page; restart the browser; try a private or incognito window (which rules out extensions — ad blockers and privacy tools occasionally break real-time connections); try a different browser; restart the device. Note which step changes anything, because that tells you where the fault lives. And remember you can always continue in text chat while you troubleshoot — the conversation does not have to wait for the camera.",
        ],
      },
    ],
    faq: [
      {
        q: "The site never asked for camera permission. Why?",
        a: "Almost always because the browser remembered an earlier Block for this site. Open the site settings from the padlock icon in the address bar, set Camera and Microphone to Allow, and reload.",
      },
      {
        q: "Can I chat with no camera at all?",
        a: "Yes. Text chat needs no devices, and you can also join video chat with the camera off. Declining camera access never blocks you from using the service.",
      },
      {
        q: "Why does video work on my phone but not my laptop?",
        a: "Different permission layers and different networks. Check the laptop browser's site settings for camera and microphone, close other apps that might hold the camera, and test on the same network as the phone to separate device issues from network issues.",
      },
    ],
  },

  {
    slug: "privacy",
    kind: "legal",
    title: "Privacy Policy | Random Live",
    heading: "Privacy policy",
    description:
      "What Random Live stores, what it never records, how cookies and advertising work, and how to have your data removed.",
    updated: UPDATED,
    intro:
      "This policy explains what data Random Live handles when you use the site. It is written to be read, not to be survived. Last updated 5 December 2026.",
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "You can use the service as a guest, so we deliberately collect very little. The following is the complete list of what is stored.",
        ],
        bullets: [
          "A temporary guest profile: an internal user id, a randomly generated display name, and the language and interests you chose.",
          "Session records: when a conversation started and ended, its duration, how it ended, and the two participant ids.",
          "Chat messages sent during a session, kept so that a report can be reviewed.",
          "Reports and blocks you submit, including the reason and the session reference.",
          "Basic technical logs — IP address, browser type, timestamps — needed to run the service and prevent abuse.",
        ],
      },
      {
        heading: "What we do not collect or keep",
        paragraphs: [
          "Video and audio are sent directly between browsers using WebRTC and are not recorded, stored or monitored by us. We do not ask for your real name, email address or phone number, and guest profiles do not require any of them.",
        ],
      },
      {
        heading: "Cookies and local storage",
        paragraphs: [
          "The site stores your preferences (chat mode, language, filters, whether you accepted the rules) in your browser's local storage. Clearing site data removes them.",
          "Google Analytics records aggregate usage — page views, approximate region, device type — so we can see which pages are useful. Google AdSense may set cookies to select and measure advertising. You can control personalised advertising in your Google account settings and block cookies in your browser.",
        ],
      },
      {
        heading: "How long data is kept",
        paragraphs: [
          "Guest profiles and session records are kept only as long as they are useful for operating the service and handling abuse reports, after which they are deleted or anonymised. Chat messages are retained with their session for the same period. Reports may be kept longer where they are needed to enforce a ban or to respond to a legal request.",
        ],
      },
      {
        heading: "Who we share data with",
        paragraphs: [
          "We do not sell personal data. Data is shared only with the infrastructure providers that host the service and deliver advertising and analytics, and with authorities where we are legally required to do so or where it is necessary to address a serious safety issue.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can clear your preferences at any time by clearing site data in your browser. To ask what is stored about a session, or to request deletion, contact us through the contact page and include the approximate date and time of the session. Because guest accounts are anonymous, a session reference or timestamp is usually the only way to locate a record.",
          "The service is for adults. We do not knowingly collect data from anyone under 18; if you believe a minor has used the site, report it and the record will be removed.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "If this policy changes materially, the updated date at the top of this page changes with it. Continued use of the site after an update means you accept the revised policy.",
        ],
      },
    ],
  },

  {
    slug: "terms",
    kind: "legal",
    title: "Terms of Use | Random Live",
    heading: "Terms of use",
    description:
      "The rules for using Random Live: age requirement, acceptable behaviour, moderation and the limits of the service.",
    updated: UPDATED,
    intro:
      "These terms are the agreement between you and Random Live. By using the site you accept them. Last updated 5 December 2026.",
    sections: [
      {
        heading: "Who may use the service",
        paragraphs: [
          "You must be 18 or older. By continuing past the safety screen you confirm that you are. Accounts and guest sessions that appear to belong to a minor are removed without notice.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "The service exists for one-to-one conversation between adults. The following are not allowed, and reporting is available on every call.",
        ],
        bullets: [
          "Nudity or sexual content in public areas of the site.",
          "Harassment, threats, hate speech, or targeted abuse of any kind.",
          "Any sexual content involving minors, which will be reported to the authorities.",
          "Recording or broadcasting another person without their consent.",
          "Spam, advertising, recruitment, scams and requests to move conversations to another platform for these purposes.",
          "Attempting to break, overload or reverse-engineer the service, or scraping it automatically.",
        ],
      },
      {
        heading: "Moderation",
        paragraphs: [
          "We may remove content, end sessions, block access or ban a user at our discretion, with or without notice, where we believe these terms or applicable law have been broken. Reports are reviewed by a human; blocking a person prevents future matching with them.",
        ],
      },
      {
        heading: "Your content and your safety",
        paragraphs: [
          "You keep whatever rights you have in what you say and show. You are responsible for what you share. Treat every conversation as public: no website can prevent another person from taking a screenshot or recording their own screen.",
          "Video and audio are transmitted directly between participants. We do not record them, and we cannot retrieve a conversation that has ended.",
        ],
      },
      {
        heading: "Availability and liability",
        paragraphs: [
          "The service is provided as-is, free of charge, with no guarantee of uptime, match quality or availability in your region. To the extent permitted by law, we are not liable for the conduct of other users or for any loss arising from your use of the site.",
          "We may change, suspend or discontinue any part of the service at any time.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "These terms may be updated as the service changes; the date at the top of the page will change when they are. Continuing to use the site after an update means you accept the new version.",
        ],
      },
    ],
  },

  {
    slug: "contact",
    kind: "page",
    title: "Contact & Report a Problem | Random Live",
    heading: "Contact and report a problem",
    description:
      "How to reach the Random Live team about a bug, a safety report, a privacy request or an advertising question.",
    updated: UPDATED,
    intro:
      "Random Live is a small, independently run project. There is no support queue and no chatbot — messages go to the person who maintains the site.",
    sections: [
      {
        heading: "Safety reports first",
        paragraphs: [
          "If someone broke the rules during a call, the fastest route is the report button inside the call itself: it captures the session reference so the conversation can actually be reviewed. Blocking the person at the same time prevents you from being matched with them again.",
          "For something urgent — a threat, blackmail, or anything involving a minor — report it to your local police first. We will cooperate with lawful requests.",
        ],
      },
      {
        heading: "Bugs, privacy requests and everything else",
        paragraphs: [
          "Bugs, broken cameras, matching problems, privacy questions and advertising enquiries can be raised on the project's public issue tracker. Including your browser, operating system, approximate time and what you expected to happen makes a fix far more likely.",
        ],
        bullets: [
          `Issues and bug reports: ${REPO_URL}/issues`,
          "Privacy or data deletion request: open an issue titled \u201cPrivacy request\u201d with the approximate session time — never post personal details in a public issue.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "The site is supported by Google AdSense. We do not control which individual ads appear; if you see an ad that is inappropriate, report it to Google using the icon on the ad itself, and let us know so the placement can be reviewed.",
        ],
      },
      {
        heading: "What we cannot help with",
        paragraphs: [
          "We cannot recover a conversation that has ended, identify an anonymous guest, or retrieve video or audio, because none of it is recorded or stored. We also cannot mediate a dispute between two users beyond reviewing a report against these terms.",
        ],
      },
    ],
  },
];

export function findArticle(slug: string): Article | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, "");
  return ARTICLES.find((article) => article.slug === clean);
}

export const GUIDES = ARTICLES.filter((article) => article.kind === "guide");
export const LEGAL_PAGES = ARTICLES.filter((article) => article.kind === "legal");
