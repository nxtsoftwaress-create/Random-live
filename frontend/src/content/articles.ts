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
