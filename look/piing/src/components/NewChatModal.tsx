import { Avatar } from './Avatar';

type NewChatModalProps = {
  query: string;
  people: string[];
  onQueryChange: (value: string) => void;
  onClose: () => void;
  onStartChat: (name: string) => void;
};

export function NewChatModal({
  query,
  people,
  onQueryChange,
  onClose,
  onStartChat,
}: NewChatModalProps) {
  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div className="modal-card" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>Start new chat</h3>
          <button type="button" className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <label className="search-bar modal-search" htmlFor="new-chat-search">
          <span>⌕</span>
          <input
            id="new-chat-search"
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search people"
          />
        </label>

        <div className="people-list">
          {people.length > 0 ? (
            people.map((person) => (
              <button
                key={person}
                type="button"
                className="people-item"
                onClick={() => onStartChat(person)}
              >
                <Avatar name={person} size="tiny" />
                <span>{person}</span>
              </button>
            ))
          ) : (
            <p className="empty-result">No users found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
