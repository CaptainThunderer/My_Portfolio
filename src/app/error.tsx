"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="p-10"><p>This page could not load.</p><button className="btn" onClick={reset}>Try again</button></div>;
}
