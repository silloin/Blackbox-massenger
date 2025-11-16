import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users, Wifi, WifiOff } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();

  const { onlineUsers } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="h-full w-16 md:w-20 lg:w-80 border-r border-base-300 flex flex-col transition-all duration-200 bg-gradient-to-b from-base-100 to-base-200">
      <div className="border-b border-base-300 w-full p-3 md:p-6 bg-base-100/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Users className="size-4 md:size-5 text-primary" />
          </div>
          <span className="font-semibold hidden lg:block text-base md:text-lg">Contacts</span>
        </div>
        {/* Online filter toggle */}
        <div className="mt-2 md:mt-4 hidden lg:flex items-center gap-3">
          <label className="cursor-pointer flex items-center gap-3 p-2 rounded-lg hover:bg-base-200 transition-colors">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-primary checkbox-sm"
            />
            <span className="text-sm font-medium">Show online only</span>
          </label>
          <div className="flex items-center gap-1 text-xs text-base-content/60">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>({onlineUsers.length - 1} online)</span>
          </div>
        </div>
      </div>

      <div className="overflow-y-auto w-full py-2 md:py-4">
        {filteredUsers.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`
              w-full p-2 md:p-4 mx-1 md:mx-2 mb-1 md:mb-2 flex items-center gap-2 md:gap-4 rounded-xl md:rounded-2xl
              hover:bg-base-300/50 transition-all duration-200 hover:scale-[1.01] md:hover:scale-[1.02]
              ${selectedUser?._id === user._id ? "bg-primary/10 border border-primary/20 shadow-lg" : ""}
            `}
          >
            <div className="relative mx-auto lg:mx-0">
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 p-0.5">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.name}
                  className="w-full h-full object-cover rounded-full border-2 border-base-100"
                />
              </div>
              {onlineUsers.includes(user._id) ? (
                <div className="absolute -bottom-0.5 -right-0.5 md:-bottom-1 md:-right-1 w-3 h-3 md:w-5 md:h-5 bg-green-500 rounded-full border-2 border-base-100 flex items-center justify-center">
                  <Wifi className="w-2 h-2 md:w-3 md:h-3 text-white" />
                </div>
              ) : (
                <div className="absolute -bottom-0.5 -right-0.5 md:-bottom-1 md:-right-1 w-3 h-3 md:w-5 md:h-5 bg-gray-400 rounded-full border-2 border-base-100 flex items-center justify-center">
                  <WifiOff className="w-2 h-2 md:w-3 md:h-3 text-white" />
                </div>
              )}
            </div>

            {/* User info - only visible on larger screens */}
            <div className="hidden lg:block text-left min-w-0 flex-1">
              <div className="font-semibold text-sm md:text-base truncate">{user.fullName}</div>
              <div className="text-xs md:text-sm text-base-content/60 flex items-center gap-1">
                {onlineUsers.includes(user._id) ? (
                  <>
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full"></div>
                    Online
                  </>
                ) : (
                  <>
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full"></div>
                    Offline
                  </>
                )}
              </div>
            </div>
          </button>
        ))}

        {filteredUsers.length === 0 && (
          <div className="text-center text-base-content/50 py-8 px-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-base-300 flex items-center justify-center">
              <Users className="w-8 h-8 text-base-content/30" />
            </div>
            <p className="text-sm">No users found</p>
          </div>
        )}
      </div>
    </aside>
  );
};
export default Sidebar;
