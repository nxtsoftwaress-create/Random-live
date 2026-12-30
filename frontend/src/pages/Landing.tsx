import { motion } from "framer-motion";
import { ArrowRight, MessageSquareText, ShieldCheck, Sparkles, Video } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { AdSlot } from "../components/AdSlot";
import { useAuthStore } from "../store/auth.store";
import { GUIDES } from "../content/articles";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const features = [
  {
    icon: Video,
    title: "Video Chat",
    text: "Face-to-face with someone new in seconds — direct peer-to-peer video.",
  },
  {
    icon: MessageSquareText,
    title: "Text Chat",
    text: "Prefer typing? Live chat rides alongside every video session.",
  },
  {
    icon: Sparkles,
    title: "Interests",
    text: "Matched by language and shared interests — or go fully random.",
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const agreedToTerms = useAuthStore((s) => s.agreedToTerms);
  const hasAuth = useAuthStore((s) => !!s.accessToken && !!s.user);

  const start = (): void => {
    if (!agreedToTerms) navigate("/safety");
    else if (!hasAuth) navigate("/guest");
    else navigate("/preferences");
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-10 text-center">
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center">
        <motion.div
          variants={item}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-slate-300"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          18+ only · Report in every call
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl"
        >
          Meet people.
          <br />
          <span className="text-gradient">Talk. Connect.</span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-xl text-balance text-lg text-slate-400">
          Random live conversations with real people around the world — matched in seconds,
          streamed peer-to-peer.
        </motion.p>

        <motion.div variants={item} className="mt-10">
          <Button size="lg" onClick={start} className="group">
            Start Chat
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>

        <motion.div variants={item} className="mt-14 grid w-full gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <motion.div
              key={f.title}
              whileHover={{ y: -4 }}
              className="glass p-6 text-left"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand/30 to-white/15">
                <f.icon className="h-5 w-5 text-brand-light" />
              </div>
              <h2 className="font-display text-base font-semibold text-white">{f.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.text}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.section variants={item} className="mt-14 w-full text-left">
          <h2 className="font-display text-2xl font-semibold text-white">
            What is Random Live?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Random Live pairs you with one other adult for a private video or text conversation,
            usually in under ten seconds. There is no feed, no follower count and no profile page —
            you read the rules, confirm you are 18 or older, optionally set a language, interest or
            topic filter, and start talking. Video and audio travel directly between the two
            browsers, so nothing is recorded on our side, and pressing Next ends the conversation
            and finds someone new.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            The whole service is free and needs no account. If you want to know exactly how matching
            works, how moderation is handled, or how to stay safe and keep a conversation going,
            the guides below go into detail.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Link to="/how-it-works" className="glass p-4 text-sm text-slate-300 transition-colors hover:text-white">
              <span className="block font-medium text-white">How it works</span>
              Matching, peer-to-peer video and moderation, explained.
            </Link>
            <Link to="/guides/random-video-chat-safety" className="glass p-4 text-sm text-slate-300 transition-colors hover:text-white">
              <span className="block font-medium text-white">Safety checklist</span>
              What to share, what to refuse, when to report.
            </Link>
            <Link to="/guides/icebreaker-questions" className="glass p-4 text-sm text-slate-300 transition-colors hover:text-white">
              <span className="block font-medium text-white">Icebreakers</span>
              62 questions that get a conversation started.
            </Link>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            <Link to="/guides" className="underline decoration-white/20 underline-offset-4 hover:text-slate-300">
              Browse all guides
            </Link>
            {' · '}
            <Link to="/privacy" className="underline decoration-white/20 underline-offset-4 hover:text-slate-300">
              Privacy
            </Link>
            {' · '}
            <Link to="/terms" className="underline decoration-white/20 underline-offset-4 hover:text-slate-300">
              Terms
            </Link>
            {' · '}
            <Link to="/contact" className="underline decoration-white/20 underline-offset-4 hover:text-slate-300">
              Contact
            </Link>
          </p>
        </motion.section>


        <motion.section variants={item} className="mt-12 w-full text-left">
          <h2 className="font-display text-2xl font-semibold text-white">How matching works</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            When you start a search you enter a waiting queue for the mode you picked — video or
            text. Filters are optional and mutual: language, interests, a chat topic, a country or
            an age range only pair you with someone whose choices fit yours, and shared interests
            rank a pair higher because conversations with something in common last longer. If the
            queue is small, the search widens after about ten seconds rather than leaving you
            waiting forever, and people who have waited longest go first. Two people who met
            recently are not immediately matched again, so pressing Next always means a genuinely
            new conversation.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Video and audio travel directly between the two browsers using WebRTC. Our server only
            introduces the two connections; when a strict network blocks a direct connection, the
            media is relayed, still encrypted in transit, and nothing is stored afterwards. Text
            chat works even if you decline camera and microphone entirely.
          </p>
        </motion.section>

        <motion.section variants={item} className="mt-12 w-full text-left">
          <h2 className="font-display text-2xl font-semibold text-white">
            Who Random Live is for — and who it is not for
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            It is for adults who want a real conversation without a feed, a follower count or a
            profile to maintain: language learners practising with native speakers, people in a
            new city or a quiet house, the curious and the shy. It is not a dating app, not a
            place to promote a business or recruit strangers, and not a substitute for professional
            support if loneliness is weighing on you. Our guides talk about each of those honestly,
            including how to keep random chat a pleasure rather than a habit that eats your
            evening.
          </p>
        </motion.section>

        <motion.section variants={item} className="mt-12 w-full text-left">
          <h2 className="font-display text-2xl font-semibold text-white">Safety, stated plainly</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            The service is 18+ and age is self-declared at the safety screen — we do not demand
            identity documents from guests, and we will not pretend a confirmation screen is
            verification. Chat messages pass a filter that blocks links and abusive terms. Every
            call has a report button that sends the category and session reference to the server
            for the maintainer to review, and leaving is always one tap with no explanation owed.
            Because video is peer-to-peer and never watched or recorded by us, moderation is not
            live; the{' '}
            <Link to="/safety" className="text-slate-200 underline decoration-white/20 underline-offset-4 hover:text-white">
              safety page
            </Link>{' '}
            explains exactly what that means and how to protect yourself.
          </p>
        </motion.section>

        <motion.section variants={item} className="mt-12 w-full text-left">
          <h2 className="font-display text-2xl font-semibold text-white">
            Guides worth reading before your first call
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {GUIDES.slice(0, 6).map((guide) => (
              <Link
                key={guide.slug}
                to={`/${guide.slug}`}
                className="glass p-4 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <span className="block font-medium text-white">{guide.heading}</span>
                <span className="mt-1 block text-slate-400">{guide.description}</span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            <Link to="/guides" className="underline decoration-white/20 underline-offset-4 hover:text-slate-300">
              All {GUIDES.length} guides
            </Link>
            {' · '}
            <Link to="/about" className="underline decoration-white/20 underline-offset-4 hover:text-slate-300">
              About Random Live
            </Link>
          </p>
        </motion.section>

        <motion.section variants={item} className="mt-12 w-full text-left">
          <h2 className="font-display text-2xl font-semibold text-white">Common questions</h2>
          <dl className="mt-4 space-y-4">
            {[
              {
                q: 'Is Random Live free?',
                a: 'Yes. Chat is free with no account and no paid tier. Advertising on content pages covers the running costs; ads are not placed inside calls.',
              },
              {
                q: 'Do I need a camera?',
                a: 'No. Text chat works without camera or microphone, and many people prefer it. Video is there when you want it.',
              },
              {
                q: 'Can the other person record me?',
                a: 'We never record video or audio, but no website can stop someone photographing their own screen. Treat a random chat like a public room and never share anything you would not want repeated.',
              },
              {
                q: 'What if a conversation goes wrong?',
                a: 'End the call — leaving needs no reason — and use the report button so the session reference is captured for review. For threats or anything illegal, contact your local police as well.',
              },
            ].map((faq) => (
              <div key={faq.q}>
                <dt className="text-sm font-medium text-white">{faq.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-400">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </motion.section>

        <motion.div variants={item} className="mt-12 w-full">
          <AdSlot placement="landing" format="horizontal" style={{ minHeight: 90 }} />
        </motion.div>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span>Zero sign-up</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
          <span>Peer-to-peer media</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
          <span>Report &amp; block built-in</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
