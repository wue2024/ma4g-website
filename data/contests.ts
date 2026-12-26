export type Contest = {
  year: number;
  // Add fields here as the page needs them, such as videoUrl or winners.
};

// Most recent first. Each entry creates a page at /past-contests/<year>.
export const contests: Contest[] = [
  { year: 2026 },
  { year: 2025 },
  { year: 2024 },
  { year: 2023 },
  { year: 2022 },
  { year: 2021 },
];
