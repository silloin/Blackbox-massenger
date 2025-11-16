import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";
import { Send, Palette, Eye } from "lucide-react";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Hey! How's it going?", isSent: false },
  { id: 2, content: "I'm doing great! Just working on some new features.", isSent: true },
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200">
      {/* Cover Section */}
      <div className="relative h-48 bg-gradient-to-r from-primary to-secondary rounded-b-3xl">
        <div className="absolute inset-0 bg-black/20 rounded-b-3xl"></div>
        <div className="relative flex items-center justify-center h-full">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-white/80">Customize your experience</p>
          </div>
        </div>
      </div>

      <div className="relative -mt-24 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Settings Card */}
          <div className="bg-base-100 rounded-3xl shadow-2xl overflow-hidden">
            {/* Theme Section */}
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Theme</h2>
                  <p className="text-sm text-base-content/70">Choose a theme for your chat interface</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-8">
                {THEMES.map((t) => (
                  <button
                    key={t}
                    className={`
                      group flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200
                      ${theme === t ? "bg-primary text-primary-content shadow-lg scale-105" : "bg-base-200 hover:bg-base-300 hover:scale-105"}
                    `}
                    onClick={() => setTheme(t)}
                  >
                    <div className="relative h-10 w-full rounded-lg overflow-hidden shadow-sm" data-theme={t}>
                      <div className="absolute inset-0 grid grid-cols-4 gap-px p-1">
                        <div className="rounded bg-primary"></div>
                        <div className="rounded bg-secondary"></div>
                        <div className="rounded bg-accent"></div>
                        <div className="rounded bg-neutral"></div>
                      </div>
                    </div>
                    <span className="text-xs font-medium truncate w-full text-center">
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Preview Section */}
            <div className="px-8 pb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Preview</h3>
                  <p className="text-sm text-base-content/70">See how your theme looks</p>
                </div>
              </div>

              <div className="bg-base-200 rounded-2xl p-6 shadow-inner">
                <div className="max-w-lg mx-auto">
                  {/* Mock Chat UI */}
                  <div className="bg-base-100 rounded-2xl shadow-lg overflow-hidden">
                    {/* Chat Header */}
                    <div className="px-6 py-4 border-b border-base-300 bg-gradient-to-r from-primary/5 to-secondary/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-content font-medium shadow-sm">
                          J
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">John Doe</h3>
                          <p className="text-xs text-base-content/70 flex items-center gap-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Online
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="p-6 space-y-4 min-h-[250px] max-h-[250px] overflow-y-auto bg-base-100">
                      {PREVIEW_MESSAGES.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.isSent ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`
                              max-w-[85%] rounded-2xl p-4 shadow-sm
                              ${message.isSent ? "bg-primary text-primary-content" : "bg-base-200 text-base-content"}
                            `}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`
                                text-[10px] mt-2
                                ${message.isSent ? "text-primary-content/70" : "text-base-content/70"}
                              `}
                            >
                              12:00 PM
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <div className="p-6 border-t border-base-300 bg-base-100">
                      <div className="flex gap-3">
                        <input
                          type="text"
                          className="input input-bordered flex-1 text-sm h-12 rounded-full"
                          placeholder="Type a message..."
                          value="This is a preview"
                          readOnly
                        />
                        <button className="btn btn-primary h-12 min-h-0 rounded-full px-6">
                          <Send size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage;
