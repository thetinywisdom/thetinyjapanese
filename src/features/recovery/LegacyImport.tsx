import { useEffect } from "react";
import { toast } from "sonner";
import { importLegacyDomains } from "./legacyDomains";

/** Copy progress saved on older domains into this browser's local storage. */
export function LegacyImport() {
  useEffect(() => {
    let cancelled = false;
    importLegacyDomains()
      .then((recovered) => {
        if (cancelled || !recovered) return;
        toast("Welcome back — we restored the progress from your earlier visits.");
      })
      .catch(() => {
        /* Old data could not be read. Nothing is lost here; the import retries next visit. */
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
