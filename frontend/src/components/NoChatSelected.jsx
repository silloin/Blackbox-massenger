import { MessageSquare, Sparkles } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="w-full flex flex-1 flex-col items-center justify-center p-8 md:p-16 bg-gradient-to-br from-base-100 to-base-200 mt-7 md:mt-19">
      <div className="max-w-lg text-center space-y-6 md:space-y-8">
        {/* Icon Display */}
        <div className="flex justify-center gap-4 mb-4 md:mb-6">
          <div className="relative">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl animate-pulse">
              <MessageSquare className="w-8 h-8 md:w-12 md:h-12 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-accent flex items-center justify-center animate-bounce">
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Welcome Text */}
        <div className="space-y-3 md:space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Welcome to BlackBox Messenger
          </h2>
          <p className="text-base md:text-lg text-base-content/70 leading-relaxed px-4 md:px-0">
            Connect with friends and start meaningful conversations. Select a chat from the sidebar to begin your messaging journey.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mt-6 md:mt-8">
          <div className="bg-base-100 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2 md:mb-3">
              <MessageSquare className="w-5 h-5 md:w-6 md:h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Real-time Chat</h3>
          </div>
          <div className="bg-base-100 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-2 md:mb-3">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
            </div>
            <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Modern Design</h3>
          </div>
          <div className="bg-base-100 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-2 md:mb-3">
              <div className="w-5 h-5 md:w-6 bg-accent rounded-full"></div>
            </div>
            <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Secure</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoChatSelected;
