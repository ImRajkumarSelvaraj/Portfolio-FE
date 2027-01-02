export interface Project {
  id: string;
  title: string;
  domain: string;
  projectType?: string;
  duration: string;
  role: string;
  overview: string;
  problemStatement: string;
  solution: string;
  responsibilities: string[];
  impact: string[];
  techStack: {
    backend: string[];
    database?: string[];
    integration?: string[];
    cloud?: string[];
    tools?: string[];
  };
  architecture?: {
    description: string;
    components: string[];
    changes?: string[][];
  };
  keyFeatures?: string[];
  githubUrl?: string | null;
  demoUrl?: string | null;
}
