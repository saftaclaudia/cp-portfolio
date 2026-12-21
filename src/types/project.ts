export interface TechGroup {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  slug: string;
  year: string;
  tech: TechGroup[];
  liveUrl?: string;
  githubUrl: string;
  image?: string;
}
