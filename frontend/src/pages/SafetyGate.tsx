import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Ban, Gavel, HeartCrack, ShieldAlert, VideoOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { useAuthStore } from "../store/auth.store";

const guidelines = [
  { icon: ShieldAlert, text: "No harassment, hate speech, or bullying" },
  { icon: Ban, text: "No sexual content or nudity" },
  { icon: HeartCrack, text: "No threats, violence, or illegal activity" },
  { icon: Gavel, text: "No scams, spam, or impersonation" },
  { icon: VideoOff, text: "No recording or screenshots without consent" },
];

export default function SafetyGate() {
  const navigate = useNavigate();
  const agree = useAuthStore((s) => s.agree);
  const [step, setStep] = useState<"age" | "rules">("age");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-10">
      <AnimatePresence mode="wait">
        {step === "age" ? (
          <motion.div
            key="age"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="glass-strong w-full p-8 text-center"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/30 to-white/15">
              <ShieldAlert className="h-7 w-7 text-brand-light" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white">Before you enter</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Random Live is a live video and text chat platform for adults aged 18 and over.
              Please read the community rules and confirm your age before entering.
            </p>
            <p className="mt-6 font-display text-lg font-semibold text-white">
              Are you 18 years or older?
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button onClick={() => setStep("rules")} className="sm:min-w-[10rem]">
                Yes, continue
              </Button>
              <Button variant="secondary" onClick={() => navigate("/")} className="sm:min-w-[10rem]">
                Exit
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="rules"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="glass-strong w-full p-8"
          >
            <h2 className="text-center font-display text-2xl font-semibold text-white">
              Community Guidelines
            </h2>
            <p className="mt-2 text-center text-sm text-slate-400">
              Chat messages are filtered for links and abusive terms, and every call has a
              report button. Reports are logged for the maintainer to review — review is not
              instant, and video is never watched or recorded by us.
            </p>
            <ul className="mt-6 space-y-3">
              {guidelines.map((g, i) => (
                <motion.li
                  key={g.text}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.09 }}
                  className="glass flex items-center gap-3 px-4 py-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15">
                    <g.icon className="h-4 w-4 text-rose-300" />
                  </span>
                  <span className="text-sm text-slate-200">{g.text}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                onClick={() => {
                  agree();
                  navigate("/guest");
                }}
                className="sm:min-w-[12rem]"
              >
                I Agree — Continue
              </Button>
              <Button variant="ghost" onClick={() => setStep("age")}>
                Back
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="glass-strong mt-8 w-full p-7 text-left sm:p-9">
        <h2 className="font-display text-2xl font-semibold text-white">
          Safety and community rules
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Random Live is for adults aged 18 and over. Age is self-declared on this screen — we do
          not collect identity documents from guests, and we will not claim a confirmation screen
          is verification. If you believe you have been matched with someone under 18, end the
          call immediately and report it.
        </p>
        <h3 className="mt-6 font-display text-lg font-semibold text-white">What the site does</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Chat messages pass through a filter before delivery: links are blocked and a set of
          abusive terms is rejected. Every call has a report button; submitting a report sends
          the category, your optional note and the session reference to the server, where it is
          logged for the maintainer to review. Guest sessions that break the rules can be banned.
          The matchmaker avoids immediately re-matching you with a recent partner, so ending a
          call and pressing Next gives you a genuinely different person.
        </p>
        <h3 className="mt-6 font-display text-lg font-semibold text-white">
          What the site cannot do
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Video and audio travel directly between the two browsers and are not recorded, stored
          or watched by Random Live. That protects your privacy, and it also means nobody is
          monitoring calls live and there is no recording to review afterwards. The site is run
          by one person, so report review is not instant and there is no 24-hour moderation team.
          Your fastest protection is always the End button: leaving is one tap, needs no
          explanation, and carries no penalty.
        </p>
        <h3 className="mt-6 font-display text-lg font-semibold text-white">Protecting yourself</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Share opinions and stories freely; share findable facts — full name, neighbourhood,
          school, employer, phone number, social handles — slowly or never. Check what your
          camera shows behind you, use headphones, and assume anything on screen could be
          screenshotted. Be suspicious of anyone who pushes you to move to another platform
          quickly, sends links, or asks for money, gift cards or verification codes.
        </p>
        <h3 className="mt-6 font-display text-lg font-semibold text-white">
          Reporting, step by step
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          During a call, open the report button and pick the category that fits — harassment,
          sexual content, threats, scam or spam, or a suspected minor — and add a short note if
          it helps. Submitting sends the category, your note and the session reference to the
          server, where the report is logged for the maintainer to review; you see a real
          confirmation, or a real error if it did not send. Because video is peer-to-peer and
          never recorded, a report cannot attach a recording: the session reference is what lets
          the maintainer find and ban a guest session that broke the rules. Reporting does not
          tell the other person who reported them, and it never obliges you to stay in the call —
          end first, report second, in whichever order feels safer.
        </p>
        <h3 className="mt-6 font-display text-lg font-semibold text-white">
          If something goes wrong
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          For nudity, harassment or pressure: end the call and report it; you owe nobody a
          warning or an explanation. For a scam attempt — a crypto pitch, a gift-card request, a
          link you are pushed to open, a threat to share a recording unless you pay — do not pay,
          do not open the link, and do not move to another app to continue the conversation; end,
          report, and read the scam guide linked below, which walks through each script. For
          threats, extortion, or any sign a minor is involved, end the call, report it here, and
          contact your local police or a child-safety hotline in your country as well — a
          one-person website is not a substitute for them. If a conversation leaves you shaken,
          it is fine to stop for the day; the healthy-boundaries guide covers knowing when to log
          off.
        </p>
        <h3 className="mt-6 font-display text-lg font-semibold text-white">
          Common safety questions
        </h3>
        {[
          {
            q: "Is my age verified on Random Live?",
            a: "No. The service is 18+ and age is self-declared on the safety screen. We do not collect identity documents from guests, and a confirmation screen is not verification. If you believe you have been matched with someone under 18, end the call immediately and report it.",
          },
          {
            q: "Are calls recorded or watched by moderators?",
            a: "No. Video and audio travel directly between the two browsers and are not recorded, stored or watched by Random Live. That also means nobody monitors calls live and there is no recording to review afterwards.",
          },
          {
            q: "What happens when I report someone?",
            a: "The report sends the category, your optional note and the session reference to the server, where it is logged for the maintainer to review. The site is run by one person, so review is not instant. Guest sessions that break the rules can be banned.",
          },
          {
            q: "Can the other person record or screenshot me?",
            a: "We never record video or audio, but no website can stop someone photographing their own screen. Recording or screenshots without consent break the rules; treat a random chat like a public room and never share anything you would not want repeated.",
          },
          {
            q: "What should I do if a conversation feels unsafe?",
            a: "End the call — leaving is one tap, needs no explanation and carries no penalty — then use the report button so the session reference is captured for review. For threats, extortion or anything illegal, contact your local police as well.",
          },
        ].map((item) => (
          <div key={item.q} className="mt-4">
            <h4 className="text-sm font-semibold text-white">{item.q}</h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">{item.a}</p>
          </div>
        ))}
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
          <Link to="/guides/random-video-chat-safety" className="underline decoration-white/20 underline-offset-4 hover:text-white">
            Safety checklist
          </Link>
          <Link to="/guides/avoiding-scams-in-random-chat" className="underline decoration-white/20 underline-offset-4 hover:text-white">
            Avoiding scams
          </Link>
          <Link to="/guides/privacy-in-random-chat" className="underline decoration-white/20 underline-offset-4 hover:text-white">
            Privacy in random chat
          </Link>
          <Link to="/contact" className="underline decoration-white/20 underline-offset-4 hover:text-white">
            Contact and report a problem
          </Link>
        </p>
      </section>
    </div>
  );
}
