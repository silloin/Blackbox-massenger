import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User, MapPin, Calendar, Edit, Check, X } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(authUser?.fullName || "");

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  const handleNameUpdate = async () => {
    if (editedName.trim()) {
      await updateProfile({ fullName: editedName.trim() });
      setIsEditingName(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedName(authUser?.fullName || "");
    setIsEditingName(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200">
      {/* Cover Section */}
      <div className="relative h-48 bg-gradient-to-r from-primary to-secondary rounded-b-3xl">
        <div className="absolute inset-0 bg-black/20 rounded-b-3xl"></div>
      </div>

      <div className="relative -mt-24 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Card */}
          <div className="bg-base-100 rounded-3xl shadow-2xl overflow-hidden">
            {/* Profile Header */}
            <div className="relative px-8 pt-8 pb-6">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Avatar */}
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary p-1">
                    <img
                      src={selectedImg || authUser.profilePic || "/avatar.png"}
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover border-4 border-base-100"
                    />
                  </div>
                  <label
                    htmlFor="avatar-upload"
                    className={`
                      absolute bottom-2 right-2
                      bg-primary hover:bg-primary-focus
                      p-3 rounded-full cursor-pointer
                      transition-all duration-200 shadow-lg
                      hover:scale-110
                      ${
                        isUpdatingProfile ? "animate-pulse pointer-events-none" : ""
                      }
                    `}
                  >
                    <Camera className="w-5 h-5 text-primary-content" />
                    <input
                      type="file"
                      id="avatar-upload"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={isUpdatingProfile}
                    />
                  </label>
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left">
                  {isEditingName ? (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="text"
                          value={editedName}
                          onChange={(e) => setEditedName(e.target.value)}
                          className="input input-bordered input-primary flex-1"
                          placeholder="Enter your name"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') handleNameUpdate();
                            if (e.key === 'Escape') handleCancelEdit();
                          }}
                        />
                        <button
                          onClick={handleNameUpdate}
                          className="btn btn-success btn-sm"
                          disabled={!editedName.trim()}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn btn-error btn-sm"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <h1 className="text-3xl font-bold text-base-content mb-2">
                      {authUser?.fullName}
                    </h1>
                  )}
                  <p className="text-base-content/60 flex items-center justify-center md:justify-start gap-2 mb-4">
                    <Mail className="w-4 h-4" />
                    {authUser?.email}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-base-content/70 justify-center md:justify-start">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Joined {authUser.createdAt?.split("T")[0]}
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Active
                    </div>
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => setIsEditingName(true)}
                  className="btn btn-outline btn-primary gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Stats Section */}
            <div className="px-8 pb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-base-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary">0</div>
                  <div className="text-sm text-base-content/60">Messages</div>
                </div>
                <div className="bg-base-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-secondary">0</div>
                  <div className="text-sm text-base-content/60">Friends</div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="px-8 pb-8">
              <div className="bg-base-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4">About</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-primary" />
                    <span className="text-base-content/80">{authUser?.fullName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="text-base-content/80">{authUser?.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-base-content/80">Location not set</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload Status */}
            {isUpdatingProfile && (
              <div className="px-8 pb-6">
                <div className="alert alert-info">
                  <div className="flex items-center gap-2">
                    <div className="loading loading-spinner loading-sm"></div>
                    Uploading profile picture...
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
