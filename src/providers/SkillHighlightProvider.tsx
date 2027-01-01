"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

interface SkillHighlightContextValue {
  activeSkill: string | null;
  toggleSkill: (skill: string) => void;
  clearSkill: () => void;
}

const SkillHighlightContext = createContext<SkillHighlightContextValue>({
  activeSkill: null,
  toggleSkill: () => {},
  clearSkill: () => {},
});

export const useSkillHighlight = () => useContext(SkillHighlightContext);

export function SkillHighlightProvider({ children }: { children: ReactNode }) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
  };

  const clearSkill = () => setActiveSkill(null);

  return (
    <SkillHighlightContext.Provider value={{ activeSkill, toggleSkill, clearSkill }}>
      {children}
    </SkillHighlightContext.Provider>
  );
}
