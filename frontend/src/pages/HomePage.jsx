import { useChatStore } from "../store/useChatStore";
import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";
import TodoSidebar from "../components/TodoSidebar";
import SettingsSidebar from "../components/SettingsSidebar";

const HomePage = () => {
  const { selectedUser } = useChatStore();
  const [isTodoOpen, setIsTodoOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const handleToggleTodo = () => setIsTodoOpen(prev => !prev);
    const handleToggleSettings = () => setIsSettingsOpen(prev => !prev);
    window.addEventListener("toggleTodoSidebar", handleToggleTodo);
    window.addEventListener("toggleSettingsSidebar", handleToggleSettings);
    return () => {
      window.removeEventListener("toggleTodoSidebar", handleToggleTodo);
      window.removeEventListener("toggleSettingsSidebar", handleToggleSettings);
    };
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-base-100 to-base-200 overflow-hidden">
      {/* Header */}
      <header className="h-16 md:h-20 bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-center rounded-b-2xl md:rounded-b-3xl shadow">
        <h1 className="text-xl md:text-2xl font-bold">Messages</h1>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden px-2 md:px-4 pb-2 md:pb-4 -mt-3 md:-mt-5">
        <div className="flex w-full max-w-7xl mx-auto bg-base-100 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden">
          <Sidebar />
          {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
        </div>
      </div>

      {/* Todo Sidebar */}
      <TodoSidebar isOpen={isTodoOpen} onClose={() => setIsTodoOpen(false)} />

      {/* Settings Sidebar */}
      <SettingsSidebar isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default HomePage;
