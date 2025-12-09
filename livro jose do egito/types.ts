
export interface StorySection {
  id: number;
  chapterNumber: number;
  title: string;
  reference: string; // Referência Bíblica
  topic: string; // O tema central para o prompt
  textPrompt: string; // Prompt gerado dinamicamente
  imagePrompt: string; // Prompt gerado dinamicamente
  applicationPrompt: string;
  content: string | null;
  imageUrl: string | null;
  applicationContent: string | null;
  status: 'pending' | 'loading' | 'done' | 'error';
}