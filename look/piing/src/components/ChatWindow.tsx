import type { FormEvent } from 'react';
import { Avatar } from './Avatar';
import type { ChatPreview, Message } from '../types/chat';

type ChatWindowProps = {
  selectedChat: ChatPreview;
  messages: Message[];
  draft: string;
  onDraftChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onBack: () => void;
};

export function ChatWindow({
  selectedChat,
  messages,
  draft,
  onDraftChange,
  onSubmit,
  onBack,
}: ChatWindowProps) {
  return (
    <main className="chat-panel">
      <header className="chat-header">
        <button className="back-button" type="button" onClick={onBack}>
          ←
        </button>

        <div className="chat-title-wrap">
          <Avatar name={selectedChat.name} size="small" />
          <div>
            <h2>{selectedChat.name}</h2>
            <span className="chat-subtitle">piing conversation</span>
          </div>
        </div>
      </header>

      <section className="message-feed">
        {messages.length === 0 ? (
          <div className="empty-chat-state">
            <h3>Start the conversation</h3>
            <p>Send your first piing to {selectedChat.name}.</p>
          </div>
        ) : (
          messages.map((message) => (
            <article
              key={message.id}
              className={message.author === 'me' ? 'message-row mine' : 'message-row'}
            >
              <div className="message-bubble">
                <p>{message.text}</p>
                <span className="message-time">{message.time}</span>
              </div>
            </article>
          ))
        )}
      </section>

      <form className="composer" onSubmit={onSubmit}>
        <input
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          placeholder="Type a message"
        />
        <button type="submit">Send</button>
      </form>
    </main>
  );
}
