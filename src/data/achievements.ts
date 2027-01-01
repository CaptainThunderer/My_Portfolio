import type { AwardItem, CertificationItem, LeadershipItem } from "@/types";

export const awards: AwardItem[] = [
  {
    title: "First Prize",
    event: "RoboVeda '26",
    prize: "₹25,000",
    project: "AI Suite",
    note: "Awarded first place for the integrated desktop AI ecosystem combining JARVIS, FRIDAY, and EDITH.",
  },
  {
    title: "First Prize",
    event: "Avinya '26",
    prize: "₹5,000",
    project: "AI Suite",
    note: "Recognized with first place for AI Suite architecture and live demonstration.",
  },
];

export const leadership: LeadershipItem[] = [
  {
    organization: "SmartED Innovations",
    role: "Campus Ambassador",
    period: "January 2026 – Present",
    summary: "Represented SmartED within the campus community and supported student outreach.",
  },
  {
    organization: "The Infinitix Club",
    role: "Data Head & Marketing Team Member",
    period: "SNIST",
    summary:
      "Conducted Python, SQL, Excel, and Pandas sessions for juniors while supporting technical activities and marketing initiatives.",
  },
  {
    organization: "Sreenidhi HackFest '26",
    role: "Student Coordinator",
    period: "2026",
    scale: "~20 teams",
    summary: "Coordinated participating student teams and event logistics throughout the hackathon.",
  },
  {
    organization: "TechNidhi '26, SNIST",
    role: "Hackathon Organizer & Marketing Contributor",
    period: "2026",
    scale: "~80 teams",
    summary: "Supported participant coordination, event marketing, and jury evaluation workflows.",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Data Structures and Algorithms",
    issuer: "Smart Interviews",
    verifyUrl: "https://smartinterviews.in/certificate/adfdccdd",
  },
  {
    title: "Data Engineering on AWS – Foundations",
    issuer: "AWS",
    date: "June 2026",
  },
  {
    title: "Artificial Intelligence / Machine Learning",
    issuer: "BUILDIT Technologies",
    date: "June 2026",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia / Forage",
    date: "February 2026",
  },
  {
    title: "Python for Data Analysis",
    issuer: "Simplilearn",
    date: "January 2026",
  },
  {
    title: "Data Visualization with Power BI",
    issuer: "Great Learning",
    date: "January 2026",
  },
];
