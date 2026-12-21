import type { StudentProfileDto } from "@/types/user/profile";

/**
 * Realistic mock Student Creator profile aligned with DB Schema
 * (`users` + `student_profiles` + `universities`) and Jira PS-02.
 */
export const STUDENT_PROFILE_MOCK: StudentProfileDto = {
  publicId: "9f3b8c1e-4d2a-4b9c-8a1e-6f7c2d5e9a01",
  role: "student",
  displayName: "Yosapart Raul",
  bio: "Applied Computer Science student at KMUTT passionate about AI, interactive board games, and building accessible student tech products.",
  avatarUrl: "/assets/landing/avatar-yosapart.jpg",
  skills: ["TypeScript", "Next.js", "Python", "UI/UX Design", "IoT"],
  contactLinks: {
    githubUrl: "https://github.com/yosapart-dev",
    linkedinUrl: "https://linkedin.com/in/yosapart-raul",
    portfolioUrl: "https://yosapart.dev",
    contactEmail: "yosapart.contact@gmail.com",
    showContactPublicly: true,
  },
  sso: {
    studentId: "65090500412",
    universityEmail: "yosapart.rau@kmutt.ac.th",
    faculty: "Science",
    major: "Applied Computer Science",
    graduationYear: 2027,
    university: "KMUTT",
    verifiedAt: "2026-08-15T09:30:00Z",
  },
  stats: {
    totalFundingDisplay: "฿2.7K",
    allProjectsCount: 16,
    totalLikesCount: 876,
    myProjectsCount: 2,
    savedCount: 1,
  },
};

export const SUGGESTED_SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "NestJS",
  "Python",
  "Machine Learning",
  "UI/UX Design",
  "Figma",
  "Unity",
  "Blender 3D",
  "IoT / Arduino",
  "Video Editing",
] as const;
