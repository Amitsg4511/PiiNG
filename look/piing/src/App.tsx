import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";
import { ChatWindow } from "./components/ChatWindow";
import { NewChatModal } from "./components/NewChatModal";
import { Sidebar } from "./components/Sidebar";
import { ThemeModal } from "./components/ThemeModal";
import {
    formatNow,
    initialChats,
    initialMessages,
    peopleDirectory,
} from "./data/chatData";
import { themes } from "./theme/themes";
import type { ThemeName } from "./theme/themes";
import type { ChatPreview, Message } from "./types/chat";
import { io } from "socket.io-client";

function App() {
    const [chatList, setChatList] = useState(initialChats);
    const [selectedChatId, setSelectedChatId] = useState(
        initialChats[0]?.id ?? 0,
    );
    const [draft, setDraft] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [newChatQuery, setNewChatQuery] = useState("");
    const [isNewChatOpen, setIsNewChatOpen] = useState(false);
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
    const [messagesByChat, setMessagesByChat] =
        useState<Record<number, Message[]>>(initialMessages);
    const [mobileView, setMobileView] = useState<"list" | "chat">("list");
    const [activeTheme, setActiveTheme] = useState<ThemeName>("midnight-cyan");

    useEffect(() => {
        const socket = io("http://127.0.0.1:3000");

        socket.on("connect", () => {
            console.log("Connected:", socket.id);
        });

        socket.on("connect_error", (err) => {
            console.error("Connection error:", err.message);
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    const selectedChat = useMemo(
        () =>
            chatList.find((chat) => chat.id === selectedChatId) ?? chatList[0],
        [chatList, selectedChatId],
    );

    const filteredChats = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return chatList;

        return chatList.filter(
            (chat) =>
                chat.name.toLowerCase().includes(query) ||
                chat.lastMessage.toLowerCase().includes(query),
        );
    }, [chatList, searchQuery]);

    const availablePeople = useMemo(() => {
        const existingNames = new Set(chatList.map((chat) => chat.name));
        return peopleDirectory.filter((name) => !existingNames.has(name));
    }, [chatList]);

    const filteredPeople = useMemo(() => {
        const query = newChatQuery.trim().toLowerCase();
        if (!query) return availablePeople;
        return availablePeople.filter((name) =>
            name.toLowerCase().includes(query),
        );
    }, [availablePeople, newChatQuery]);

    const messages = selectedChat
        ? (messagesByChat[selectedChat.id] ?? [])
        : [];

    const openChat = (chatId: number) => {
        setSelectedChatId(chatId);
        setMobileView("chat");
    };

    const openNewChatModal = () => {
        setIsNewChatOpen(true);
    };

    const closeNewChatModal = () => {
        setIsNewChatOpen(false);
        setNewChatQuery("");
    };

    const startNewChat = (name: string) => {
        const createdId = Date.now();
        const newChat: ChatPreview = {
            id: createdId,
            name,
            lastMessage: "Start a new piing",
            time: "Now",
            unreadCount: 0,
        };

        setChatList((current) => [newChat, ...current]);
        setMessagesByChat((current) => ({
            ...current,
            [createdId]: [],
        }));
        setSelectedChatId(createdId);
        closeNewChatModal();
        setMobileView("chat");
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const text = draft.trim();
        if (!text || !selectedChat) return;

        const time = formatNow();
        const newMessage: Message = {
            id: Date.now(),
            author: "me",
            text,
            time,
        };

        setMessagesByChat((current) => ({
            ...current,
            [selectedChat.id]: [
                ...(current[selectedChat.id] ?? []),
                newMessage,
            ],
        }));

        setChatList((current) =>
            current.map((chat) =>
                chat.id === selectedChat.id
                    ? { ...chat, lastMessage: text, time, unreadCount: 0 }
                    : chat,
            ),
        );

        setDraft("");
    };

    if (!selectedChat) {
        return null;
    }

    const activeThemeClass =
        themes.find((theme) => theme.name === activeTheme)?.className ??
        "theme-midnight-cyan";

    return (
        <div className={`app-shell ${activeThemeClass}`}>
            <div
                className={
                    mobileView === "list"
                        ? "mobile-view active-view"
                        : "mobile-view hidden-view"
                }
            >
                <Sidebar
                    chats={filteredChats}
                    selectedChatId={selectedChat.id}
                    searchQuery={searchQuery}
                    activeTheme={activeTheme}
                    onSearchChange={setSearchQuery}
                    onOpenChat={openChat}
                    onOpenNewChat={openNewChatModal}
                    onOpenThemeModal={() => setIsThemeModalOpen(true)}
                />
            </div>

            <div
                className={
                    mobileView === "chat"
                        ? "mobile-view active-view"
                        : "mobile-view hidden-view"
                }
            >
                <ChatWindow
                    selectedChat={selectedChat}
                    messages={messages}
                    draft={draft}
                    onDraftChange={setDraft}
                    onSubmit={handleSubmit}
                    onBack={() => setMobileView("list")}
                />
            </div>

            <div className="desktop-sidebar">
                <Sidebar
                    chats={filteredChats}
                    selectedChatId={selectedChat.id}
                    searchQuery={searchQuery}
                    activeTheme={activeTheme}
                    onSearchChange={setSearchQuery}
                    onOpenChat={setSelectedChatId}
                    onOpenNewChat={openNewChatModal}
                    onOpenThemeModal={() => setIsThemeModalOpen(true)}
                />
            </div>

            <div className="desktop-chat">
                <ChatWindow
                    selectedChat={selectedChat}
                    messages={messages}
                    draft={draft}
                    onDraftChange={setDraft}
                    onSubmit={handleSubmit}
                    onBack={() => setMobileView("list")}
                />
            </div>

            {isNewChatOpen ? (
                <NewChatModal
                    query={newChatQuery}
                    people={filteredPeople}
                    onQueryChange={setNewChatQuery}
                    onClose={closeNewChatModal}
                    onStartChat={startNewChat}
                />
            ) : null}

            {isThemeModalOpen ? (
                <ThemeModal
                    themes={themes}
                    activeTheme={activeTheme}
                    onClose={() => setIsThemeModalOpen(false)}
                    onChange={(theme) => {
                        setActiveTheme(theme);
                        setIsThemeModalOpen(false);
                    }}
                />
            ) : null}
        </div>
    );
}

export default App;
