import { useEffect, useRef, useState } from "react";
import { DOC_COMMANDS } from "../lib/docs.js";

/**
 * Command 1 is the real install command. Command 2 stays the literal
 * `<slug>` template from the design spec: Rise/Spring/Flip/Scatter are demo
 * motion names, not registry slugs (the registry currently ships only
 * `framebits-logo-3d`), so no per-motion `add` command is invented here.
 */
export const ADD_COMMAND_PLACEHOLDER = "npx @framebits/cli add <slug>" as const;

const COMMANDS: readonly string[] = [DOC_COMMANDS.init, ADD_COMMAND_PLACEHOLDER];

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
