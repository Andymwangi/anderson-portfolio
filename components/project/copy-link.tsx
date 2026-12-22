"use client";

import { useState } from "react";

export function CopyLink() {
  const [label, setLabel] = useState("Copy link");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Copied");
    } catch {
      setLabel("Could not copy");
    }
    setTimeout(() => setLabel("Copy link"), 2000);
  };

  return (
    <button type="button" onClick={copy} aria-live="polite" className="btn">
      {label}
    </button>
  );
}
