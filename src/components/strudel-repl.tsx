"use dom";

import { useState, useRef, useEffect } from "react";

interface StrudelReplProps {
  code?: string;
  onCodeChange?: (code: string) => void;
  dom?: import("expo/dom").DOMProps;
}

export default function StrudelRepl({ code, onCodeChange, dom }: StrudelReplProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const strudelUrl = code
    ? `https://strudel.cc/?code=${encodeURIComponent(btoa(code))}`
    : "https://strudel.cc/";

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        backgroundColor: "#1a1a2e",
        width: "100%",
        height: "100%",
      }}
    >
      <iframe
        ref={iframeRef}
        src={strudelUrl}
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          border: "none",
          borderRadius: 12,
        }}
        allow="autoplay; microphone"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
