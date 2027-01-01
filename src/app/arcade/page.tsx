import type { Metadata } from "next";
import { WebSlingerGame } from "@/components/arcade/WebSlingerGame";

export const metadata: Metadata = {
  title: "WEB-SLINGER Arcade",
  description:
    "Play WEB-SLINGER: EARTH-616 — a 2D pixel-art superhero rooftop swinging arcade game with Easy, Medium, and Hard modes.",
  openGraph: {
    title: "WEB-SLINGER: EARTH-616 Arcade",
    description:
      "Swing across rooftops, collect Spider-Tokens, and unlock EARTH-616 PROTECTOR across three difficulty modes.",
  },
};

export default function ArcadePage() {
  return <WebSlingerGame />;
}
