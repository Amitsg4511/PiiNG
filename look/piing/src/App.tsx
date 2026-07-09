import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";
import { AuthScreen } from "./components/AuthScreen";
import type { AuthMode } from "./components/AuthScreen";
import { ChatWindow } from "./components/ChatWindow";
import { NewChatModal } from "./components/NewChatModal";
import { Sidebar } from "./components/Sidebar";
import { ThemeModal } from "./components/ThemeModal";
import { ProfileModal } from "./components/ProfileModal";
import {
  formatNow,
  initialChats,
  initialMessages,
  peopleDirectory,
} from "./data/chatData";
import { themes } from "./theme/themes";
import type { ThemeName } from "./theme/themes";
import type { ChatPreview, Message } from "./types/chat";
// import { io } from "socket.io-client";
import api from "./services/apiClient";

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
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [messagesByChat, setMessagesByChat] =
    useState<Record<number, Message[]>>(initialMessages);
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const [activeTheme, setActiveTheme] = useState<ThemeName>("midnight-cyan");
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("jwtToken")),
  );
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [authName, setAuthName] = useState("");
  const [authAge, setAuthAge] = useState(14);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authConfirmPassword, setAuthConfirmPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [profileName, setProfileName] = useState("");
  const [profileAge, setProfileAge] = useState(0);
  const [profileEmail, setProfileEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [passwordChangeError, setPasswordChangeError] = useState("");

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     return;
  //   }

  //   const socket = io("http://127.0.0.1:3000");

  //   socket.on("connect", () => {
  //     console.log("Connected:", socket.id);
  //   });

  //   socket.on("connect_error", (err) => {
  //     console.error("Connection error:", err.message);
  //   });

  //   return () => {
  //     socket.disconnect();
  //   };
  // }, [isAuthenticated]);

  const selectedChat = useMemo(
    () => chatList.find((chat) => chat.id === selectedChatId) ?? chatList[0],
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
    return availablePeople.filter((name) => name.toLowerCase().includes(query));
  }, [availablePeople, newChatQuery]);

  const messages = selectedChat ? (messagesByChat[selectedChat.id] ?? []) : [];

  const activeThemeClass =
    themes.find((theme) => theme.name === activeTheme)?.className ??
    "theme-midnight-cyan";

  const handleAuthModeChange = (mode: AuthMode) => {
    setAuthMode(mode);
    setAuthError("");
    setAuthPassword("");
    setAuthConfirmPassword("");
  };

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = authName.trim();
    const trimmedEmail = authEmail.trim();

    if (!trimmedEmail || !authPassword) {
      setAuthError("Please enter both email and password.");
      return;
    }

    if (authMode === "signup") {
      if (!trimmedName) {
        setAuthError("Please enter your full name.");
        return;
      }

      if (authPassword.length < 6) {
        setAuthError("Password must be at least 6 characters long.");
        return;
      }

      if (authPassword !== authConfirmPassword) {
        setAuthError("Passwords do not match.");
        return;
      }
      const data = {
        username: trimmedName,
        age: authAge,
        email: trimmedEmail,
        password: authPassword,
      };
      api
        .post("/users/register", data)
        .then((response) => {
          console.log(response.data);
          localStorage.setItem("jwtToken", response.data.token);
          setProfileName(trimmedName);
          setProfileAge(authAge);
          setProfileEmail(trimmedEmail);
          setAuthError("");
          setIsAuthenticated(true);
          setMobileView("list");
          setAuthPassword("");
          setAuthConfirmPassword("");
        })
        .catch((error) => {
          console.error(error);
        });
    } else if (authMode === "signin") {
      const data = {
        email: trimmedEmail,
        password: authPassword,
      };
      api
        .post("/users/login", data)
        .then((response) => {
          console.log(response.data);
          localStorage.setItem("jwtToken", response.data.token);
          setProfileName(
            response.data.user?.username ||
              trimmedEmail.split("@")[0] ||
              "PiiNG user",
          );
          setProfileAge(response.data.user?.age || 0);
          setProfileEmail(response.data.user?.email || trimmedEmail);
          setAuthError("");
          setIsAuthenticated(true);
          setMobileView("list");
          setAuthPassword("");
        })
        .catch((error) => {
          console.error(error);
          setAuthError(error.response?.data?.message || "Login failed");
        });
    }
  };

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
      [selectedChat.id]: [...(current[selectedChat.id] ?? []), newMessage],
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

  const handlePasswordChange = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!newPassword || !confirmNewPassword) {
      setPasswordChangeError("Please fill in both password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordChangeError("Password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordChangeError("Passwords do not match.");
      return;
    }

    setPasswordChangeError("");
    setNewPassword("");
    setConfirmNewPassword("");
    setIsProfileModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setIsAuthenticated(false);
    setIsProfileModalOpen(false);
    setAuthPassword("");
    setAuthConfirmPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setPasswordChangeError("");
    setMobileView("list");
  };

  if (!isAuthenticated) {
    return (
      <div className={`auth-shell ${activeThemeClass}`}>
        <AuthScreen
          mode={authMode}
          name={authName}
          age={authAge}
          email={authEmail}
          password={authPassword}
          confirmPassword={authConfirmPassword}
          error={authError}
          onModeChange={handleAuthModeChange}
          onNameChange={setAuthName}
          onAgeChange={setAuthAge}
          onEmailChange={setAuthEmail}
          onPasswordChange={setAuthPassword}
          onConfirmPasswordChange={setAuthConfirmPassword}
          onSubmit={handleAuthSubmit}
        />
      </div>
    );
  }

  if (!selectedChat) {
    return null;
  }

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
          onOpenProfileModal={() => setIsProfileModalOpen(true)}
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
          onOpenProfileModal={() => setIsProfileModalOpen(true)}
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

      {isProfileModalOpen ? (
        <ProfileModal
          name={profileName}
          age={profileAge}
          email={profileEmail}
          newPassword={newPassword}
          confirmPassword={confirmNewPassword}
          passwordError={passwordChangeError}
          onClose={() => setIsProfileModalOpen(false)}
          onNewPasswordChange={setNewPassword}
          onConfirmPasswordChange={setConfirmNewPassword}
          onSubmitPasswordChange={handlePasswordChange}
          onLogout={handleLogout}
        />
      ) : null}
    </div>
  );
}

export default App;
