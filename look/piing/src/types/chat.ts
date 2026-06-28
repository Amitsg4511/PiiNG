export type Message = {
  id: number;
  author: 'me' | 'other';
  text: string;
  time: string;
};

export type ChatPreview = {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
};
