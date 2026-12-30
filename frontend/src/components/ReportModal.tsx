import { useState } from "react";
import { CheckCircle2, Flag } from "lucide-react";
import { Modal } from "./ui/Modal";
import { Button } from "./ui/Button";
import { clsx } from "clsx";
import { api, apiErrorMessage } from "../services/api";
import { useRoomStore } from "../store/room.store";

const CATEGORIES = [
  "Harassment",
  "Spam",
  "Nudity / sexual content",
  "Hate speech",
  "Threats",
  "Scam",
  "Underage concern",
  "Other",
];

export function ReportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [category, setCategory] = useState<string | null>(null);
  const [detail, setDetail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const roomId = useRoomStore((state) => state.roomId);

  const close = (): void => {
    onClose();
    // Reset shortly after the exit animation.
    window.setTimeout(() => {
      setCategory(null);
      setDetail("");
      setSubmitting(false);
      setSubmitted(false);
      setError(null);
    }, 300);
  };

  const submit = async (): Promise<void> => {
    if (!category || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.post("/reports", { category, detail: detail.trim(), roomId });
      setSubmitted(true);
    } catch (err) {
      setError(
        apiErrorMessage(
          err,
          "The report could not be sent. End the call if you feel unsafe, and use the contact page.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={close} title={submitted ? undefined : "Report this user"}>
      {submitted ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <CheckCircle2 className="h-10 w-10 text-emerald-400" />
          <p className="font-display text-lg font-semibold text-white">Report received</p>
          <p className="max-w-xs text-sm text-slate-400">
            Thanks — your report was sent with this session's reference and is logged for the
            maintainer to review. Review is not instant. If you feel unsafe, end the call now;
            for threats or anything illegal, contact your local police as well.
          </p>
          <Button variant="secondary" onClick={close} className="mt-2">
            Done
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={clsx("chip text-left text-xs sm:text-sm", category === c && "chip-active")}
              >
                {c}
              </button>
            ))}
          </div>
          <textarea
            className="input-dark min-h-[72px] resize-none"
            placeholder="Optional details for the maintainer…"
            maxLength={500}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          />
          {error && (
            <p role="alert" className="text-sm text-rose-300">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={close}>
              Cancel
            </Button>
            <Button onClick={() => void submit()} loading={submitting} disabled={!category}>
              <Flag className="h-4 w-4" />
              Submit report
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
