import { useEffect, useState } from "react";

export default function AsciiBackdrop({
  asciiName,
}: {
  asciiName: string;
}) {
  const [ascii, setAscii] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const placementClassName =
    asciiName === "owl"
      ? "pointer-events-none absolute bottom-0 left-0 z-0 origin-bottom-left scale-50 select-none whitespace-pre font-mono leading-4 text-scarlet/40"
      : asciiName === "splitter"
        ? "pointer-events-none z-0 flex scale-100 select-none items-center justify-center overflow-hidden whitespace-pre font-mono leading-3 text-scarlet"
        : "pointer-events-none fixed inset-0 z-0 flex scale-100 select-none items-center justify-center overflow-hidden whitespace-pre font-mono leading-4 text-scarlet/15";

  useEffect(() => {
    let active = true;

    setAscii(null);
    setHasError(false);

    fetch(`/api/ascii/${encodeURIComponent(asciiName)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load ASCII backdrop: ${response.status}`);
        }
        return response.text();
      })
      .then((text) => {
        if (!active) return;
        if (text === "") {
          setHasError(true);
          return;
        }
        setAscii(text);
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.error("Failed to load ASCII backdrop", error);
        setHasError(true);
      });

    return () => {
      active = false;
    };
  }, [asciiName]);

  return (
    <pre
      aria-hidden="true"
      className={placementClassName}
    >
      {hasError ? '"ERROR, ASCII PATH ISNT VALID"' : ascii}
    </pre>
  );
}
