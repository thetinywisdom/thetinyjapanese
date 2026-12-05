import { useEffect } from "react";
import { toast } from "sonner";
import { onStorageFailure } from "@/lib/storage";

const QUIET_MS = 60_000;

/** Say so when progress stops being saved (storage full or blocked), at most once a minute. */
export function StorageWarning() {
  useEffect(() => {
    let last = 0;
    return onStorageFailure(() => {
      const now = Date.now();
      if (now - last < QUIET_MS) return;
      last = now;
      toast.error("Progress isn't being saved: this browser's storage is full or blocked.", {
        description: "Download a backup from the Progress page, then delete diary entries you no longer need.",
        duration: Infinity,
        closeButton: true,
      });
    });
  }, []);
  return null;
}
