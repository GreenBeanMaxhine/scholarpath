"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type EducationLevel = "high-school" | "undergraduate" | "graduate";

export type ApplicationStatus =
  | "interested"
  | "saved"
  | "planning"
  | "in-progress"
  | "submitted"
  | "awaiting-results"
  | "awarded"
  | "not-awarded";

export type StudentProfile = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  educationLevel: EducationLevel;
  schoolName: string;
  graduationYear: number;
  gpa: number | null;
  intendedCollege: string;
  intendedMajor: string;
  satScore: number | null;
  actScore: number | null;
  state: string;
  citizenship: string;
  extracurriculars: string[];
  volunteerHours: number;
  leadershipRoles: string[];
  employmentHistory: string;
  interests: string[];
  desiredAmount: number;
  preferMerit: boolean;
  preferNeed: boolean;
  preferLocal: boolean;
  preferNational: boolean;
  preferredDifficulty: "easy" | "medium" | "any";
  onboardingComplete: boolean;
};

export type Application = {
  scholarshipId: string;
  status: ApplicationStatus;
  notes: string;
  progress: number;
  essayComplete: boolean;
  documentsComplete: boolean;
  submittedDate?: string;
  createdAt: string;
  updatedAt: string;
};

export type EssayDraft = {
  id: string;
  title: string;
  content: string;
  scholarshipId?: string;
  updatedAt: string;
};

type AppContextType = {
  isAuthenticated: boolean;
  user: StudentProfile | null;
  applications: Application[];
  essays: EssayDraft[];
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string, firstName: string, lastName: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  completeOnboarding: (profile: Partial<StudentProfile>) => void;
  addApplication: (scholarshipId: string, status?: ApplicationStatus) => void;
  updateApplication: (scholarshipId: string, updates: Partial<Application>) => void;
  removeApplication: (scholarshipId: string) => void;
  saveEssay: (essay: Omit<EssayDraft, "id" | "updatedAt"> & { id?: string }) => void;
  deleteEssay: (id: string) => void;
  isHydrated: boolean;
};

const defaultProfile = (email: string, firstName: string, lastName: string): StudentProfile => ({
  id: typeof crypto !== "undefined" ? crypto.randomUUID() : Math.random().toString(36),
  email,
  firstName,
  lastName,
  educationLevel: "high-school",
  schoolName: "",
  graduationYear: 2027,
  gpa: null,
  intendedCollege: "",
  intendedMajor: "",
  satScore: null,
  actScore: null,
  state: "",
  citizenship: "US Citizen",
  extracurriculars: [],
  volunteerHours: 0,
  leadershipRoles: [],
  employmentHistory: "",
  interests: [],
  desiredAmount: 10000,
  preferMerit: true,
  preferNeed: true,
  preferLocal: true,
  preferNational: true,
  preferredDifficulty: "any",
  onboardingComplete: false,
});

const STORAGE_KEY = "scholarship-platform-v1";

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<StudentProfile | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [essays, setEssays] = useState<EssayDraft[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        setIsAuthenticated(!!data.isAuthenticated);
        setUser(data.user || null);
        setApplications(data.applications || []);
        setEssays(data.essays || []);
      }
    } catch {
      // ignore
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ isAuthenticated, user, applications, essays })
    );
  }, [isAuthenticated, user, applications, essays, isHydrated]);

  const login = useCallback((email: string, password: string) => {
    if (!email || !password) return false;
    setUser((prev) => {
      if (prev && prev.email === email) return prev;
      return defaultProfile(email, email.split("@")[0], "");
    });
    setIsAuthenticated(true);
    return true;
  }, []);

  const signup = useCallback(
    (email: string, password: string, firstName: string, lastName: string) => {
      if (!email || !password || !firstName) return false;
      setUser(defaultProfile(email, firstName, lastName));
      setIsAuthenticated(true);
      return true;
    },
    []
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const updateProfile = useCallback((updates: Partial<StudentProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  const completeOnboarding = useCallback((profileData: Partial<StudentProfile>) => {
    setUser((prev) =>
      prev ? { ...prev, ...profileData, onboardingComplete: true } : prev
    );
  }, []);

  const addApplication = useCallback(
    (scholarshipId: string, status: ApplicationStatus = "saved") => {
      setApplications((prev) => {
        const exists = prev.find((a) => a.scholarshipId === scholarshipId);
        if (exists) {
          return prev.map((a) =>
            a.scholarshipId === scholarshipId
              ? { ...a, status, updatedAt: new Date().toISOString() }
              : a
          );
        }
        const now = new Date().toISOString();
        return [
          ...prev,
          {
            scholarshipId,
            status,
            notes: "",
            progress: status === "interested" || status === "saved" ? 0 : 10,
            essayComplete: false,
            documentsComplete: false,
            createdAt: now,
            updatedAt: now,
          },
        ];
      });
    },
    []
  );

  const updateApplication = useCallback(
    (scholarshipId: string, updates: Partial<Application>) => {
      setApplications((prev) =>
        prev.map((a) =>
          a.scholarshipId === scholarshipId
            ? { ...a, ...updates, updatedAt: new Date().toISOString() }
            : a
        )
      );
    },
    []
  );

  const removeApplication = useCallback((scholarshipId: string) => {
    setApplications((prev) => prev.filter((a) => a.scholarshipId !== scholarshipId));
  }, []);

  const saveEssay = useCallback(
    (essay: Omit<EssayDraft, "id" | "updatedAt"> & { id?: string }) => {
      const now = new Date().toISOString();
      setEssays((prev) => {
        if (essay.id) {
          return prev.map((e) =>
            e.id === essay.id ? { ...e, ...essay, updatedAt: now } : e
          );
        }
        return [
          ...prev,
          {
            id: typeof crypto !== "undefined" ? crypto.randomUUID() : Math.random().toString(36),
            title: essay.title,
            content: essay.content,
            scholarshipId: essay.scholarshipId,
            updatedAt: now,
          },
        ];
      });
    },
    []
  );

  const deleteEssay = useCallback((id: string) => {
    setEssays((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        applications,
        essays,
        login,
        signup,
        logout,
        updateProfile,
        completeOnboarding,
        addApplication,
        updateApplication,
        removeApplication,
        saveEssay,
        deleteEssay,
        isHydrated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
