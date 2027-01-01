"use client";

import { useEffect, useRef } from "react";

export default function LivePreview() {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previewRef.current) {
      previewRef.current.textContent =
  "Live Preview - Trusted Types test";
    }
  }, []);

  return (
    <section>
      <h2>Trusted Types Demo</h2>
      <div ref={previewRef}></div>
    </section>
  );
}