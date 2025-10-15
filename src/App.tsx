import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SocialPage } from "./components/SocialPage";
import { TaskPage } from "./components/TaskPage";
import { HealthPage } from "./components/HealthPage";
import { StatusPage } from "./components/StatusPage";
import { BottomNavigation } from "./components/BottomNavigation";

export default function App() {
  const [activeTab, setActiveTab] = useState("social");

  const renderPage = () => {
    switch (activeTab) {
      case "social":
        return <SocialPage />;
      case "tasks":
        return <TaskPage />;
      case "health":
        return <HealthPage />;
      case "status":
        return <StatusPage />;
      default:
        return <SocialPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-[#F1EEE9] flex items-center justify-center p-4">
      {/* iPhone Frame */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-800">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-800 rounded-b-3xl z-50" />
        
        {/* Content Area */}
        <div className="relative h-full bg-gradient-to-b from-[#FAF9F6] to-[#F1EEE9] overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="min-h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
