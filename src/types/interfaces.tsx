export type Sender = 'user' | 'bot';

export interface Message {
  id: string;
  role: 'user' | 'bot'; // 'sender' wurde zu 'role'
  content: string;      // 'text' wurde zu 'content'
  timestamp?: number;
  relevant_uuids?: string[]; // Für die Quellenangaben
}