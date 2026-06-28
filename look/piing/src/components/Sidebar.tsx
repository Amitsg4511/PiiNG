import { Avatar } from "./Avatar";
import { BrandMark } from "./BrandMark";
import type { ThemeName } from "../theme/themes";
import type { ChatPreview } from "../types/chat";

type SidebarProps = {
    chats: ChatPreview[];
    selectedChatId: number;
    searchQuery: string;
    activeTheme: ThemeName;
    onSearchChange: (value: string) => void;
    onOpenChat: (chatId: number) => void;
    onOpenNewChat: () => void;
    onOpenThemeModal: () => void;
};

export function Sidebar({
    chats,
    selectedChatId,
    searchQuery,
    activeTheme,
    onSearchChange,
    onOpenChat,
    onOpenNewChat,
    onOpenThemeModal,
}: SidebarProps) {
    return (
        <aside className="sidebar">
            <header className="sidebar-header">
                <BrandMark />
                <div className="sidebar-actions">
                    <button
                        className="icon-button"
                        type="button"
                        onClick={onOpenThemeModal}
                        aria-label={`Theme settings, current theme ${activeTheme}`}
                        title="Theme settings"
                    >
                        ◐
                    </button>
                    <button
                        className="new-chat-button"
                        type="button"
                        onClick={onOpenNewChat}
                    >
                        New chat
                    </button>
                </div>
            </header>

            <div className="sidebar-tools">
                <label className="search-bar" htmlFor="chat-search">
                    <span>⌕</span>
                    <input
                        id="chat-search"
                        type="text"
                        value={searchQuery}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Search user"
                    />
                </label>
            </div>

            <div className="chat-list">
                {chats.map((chat) => (
                    <button
                        key={chat.id}
                        type="button"
                        className={
                            chat.id === selectedChatId
                                ? "chat-item active"
                                : "chat-item"
                        }
                        onClick={() => onOpenChat(chat.id)}
                    >
                        <Avatar name={chat.name} />

                        <div className="chat-copy">
                            <div className="chat-topline">
                                <span className="chat-name">{chat.name}</span>
                                <span className="chat-time">{chat.time}</span>
                            </div>
                            <div className="chat-bottomline">
                                <p>{chat.lastMessage}</p>
                                {chat.unreadCount > 0 ? (
                                    <span className="badge">
                                        {chat.unreadCount}
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </aside>
    );
}
