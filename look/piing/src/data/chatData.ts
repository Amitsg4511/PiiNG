import type { ChatPreview, Message } from '../types/chat';

export const initialChats: ChatPreview[] = [
  {
    id: 1,
    name: 'Ava Thompson',
    lastMessage: 'Can we sync on the launch copy in 10?',
    time: '09:24',
    unreadCount: 2,
  },
  {
    id: 2,
    name: 'Design Crew',
    lastMessage: 'Rhea: Shared the updated icons pack.',
    time: '08:10',
    unreadCount: 0,
  },
  {
    id: 3,
    name: 'Marcus Lee',
    lastMessage: 'Looks good — let’s ship it.',
    time: 'Yesterday',
    unreadCount: 0,
  },
  {
    id: 4,
    name: 'Product Team',
    lastMessage: 'Next sprint planning moved to Friday.',
    time: 'Yesterday',
    unreadCount: 5,
  },
];

export const peopleDirectory = [
  'Ava Thompson',
  'Design Crew',
  'Marcus Lee',
  'Product Team',
  'Ritika Sharma',
  'Dev Squad',
  'Ali Khan',
  'Nora Blake',
];

export const initialMessages: Record<number, Message[]> = {
  1: [
    { id: 1, author: 'other', text: 'Hey! The new Piing UI is feeling clean already.', time: '09:12' },
    { id: 2, author: 'me', text: 'Now I’m polishing it with the final theme.', time: '09:14' },
    { id: 3, author: 'other', text: 'Can we sync on the launch copy in 10?', time: '09:24' },
  ],
  2: [{ id: 1, author: 'other', text: 'Rhea: Shared the updated icons pack.', time: '08:10' }],
  3: [
    { id: 1, author: 'me', text: 'Pushed the latest polish pass.', time: 'Yesterday' },
    { id: 2, author: 'other', text: 'Looks good — let’s ship it.', time: 'Yesterday' },
  ],
  4: [{ id: 1, author: 'other', text: 'Next sprint planning moved to Friday.', time: 'Yesterday' }],
};

export function formatNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}
