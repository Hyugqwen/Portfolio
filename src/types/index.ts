export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  completionDate: string;
  category: string;
  image?: string;
  link?: string;
  github?: string;
  role?: string;
  longDescription?: string;
  contribution?: string[];
}

export interface LogFrontmatter {
  title: string;
  date: string;
  dateRange?: string;
  description: string;
  tags: string[];
  project?: string;
  tasks?: string[];
  learnings?: string[];
  daily?: { date: string; activity: string }[];
}
