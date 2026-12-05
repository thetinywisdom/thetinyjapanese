import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createBackup, restoreBackup } from "@/features/sync/backup";

/** Download everything this browser holds, or add a downloaded backup back in. */
export function BackupPanel() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const download = () => {
    const { text, filename } = createBackup();
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const restore = async (file: File) => {
    setBusy(true);
    try {
      const res = restoreBackup(await file.text());
      if (res.ok) {
        toast.success(
          `Backup restored: ${res.items} practice item${res.items === 1 ? "" : "s"} and ${res.diaryEntries} diary entr${res.diaryEntries === 1 ? "y" : "ies"}.`,
        );
      } else if (res.reason === "not-a-backup") {
        toast.error(`“${file.name}” isn't a Tiny Japanese backup. Choose the .json file you downloaded here.`);
      } else {
        toast.error("Unable to restore: this browser's storage is full. Delete some diary entries, then try again.");
      }
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <section aria-labelledby="backup-heading" className="rounded-lg border bg-card p-4 md:p-5 space-y-3">
      <div className="space-y-1">
        <h2 id="backup-heading" className="font-serif text-lg">
          Back up your progress
        </h2>
        <p className="text-sm text-muted-foreground">
          Progress and diary entries live only in this browser. Download a backup to keep them safe, or to move
          them to another device. Restoring adds the backup to what's here; nothing is deleted.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={download} className="gap-2">
          <Download className="h-4 w-4" aria-hidden="true" />
          Download backup
        </Button>
        <Button type="button" variant="outline" disabled={busy} onClick={() => fileRef.current?.click()} className="gap-2">
          <Upload className="h-4 w-4" aria-hidden="true" />
          Restore from file
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void restore(file);
          }}
        />
      </div>
    </section>
  );
}
