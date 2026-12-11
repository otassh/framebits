import { useEffect, useRef, useState } from "react";
import { DOC_COMMANDS } from "../lib/docs.js";

/**
 * Both commands are real: `init`, plus `add` for the shipped
 * `framebits-logo-3d` component (the demo motion names are not slugs, so
 * selecting a motion never rewrites this command).
 */
const COMMANDS: readonly string[] = [DOC_COMMANDS.init, DOC_COMMANDS.add];

export function CommandRow(): React.JSX.Element {
  const [copied, setCopied] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async (command: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // "Copied" is shown only after the clipboard write actually succeeds.
      return;
    }
    setCopied(command);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied((current) => (current === command ? null : current));
      timerRef.current = null;
    }, 1500);
  };

  return (
    <div className="home-timeline-cmds">
      {COMMANDS.map((command, index) => (
        <div className="home-timeline-cmd" key={command}>
          <span aria-hidden="true">{index + 1}.</span>
          <code>{command}</code>
          <button
            type="button"
            className="home-timeline-copy"
            aria-label={`Copy command: ${command}`}
            onClick={() => void copy(command)}
          >
            {copied === command ? "Copied" : "Copy"}
          </button>
        </div>
      ))}
    </div>
  );
}
