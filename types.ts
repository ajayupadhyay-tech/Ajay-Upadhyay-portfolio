
export type Theme = 'dark' | 'light';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
