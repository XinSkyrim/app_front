import { motion } from "motion/react";
import { MessageCircle, CheckSquare, Heart, TrendingUp } from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "social", label: "社交", icon: MessageCircle },
    { id: "tasks", label: "任务", icon: CheckSquare },
    { id: "health", label: "健康", icon: Heart },
    { id: "status", label: "状态", icon: TrendingUp },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/50 shadow-[0_-3px_15px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-around h-20 max-w-md mx-auto px-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-all"
            >
              <motion.div
                className="relative"
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-gradient-to-br from-[#A3B18A] to-[#7E8C77] shadow-lg"
                      : "bg-transparent"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 transition-colors ${
                      isActive ? "text-white" : "text-gray-400"
                    }`}
                    strokeWidth={2}
                  />
                </div>
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 w-1 h-1 bg-[#A3B18A] rounded-full"
                    layoutId="indicator"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.div>
              <span
                className={`transition-colors ${
                  isActive ? "text-[#A3B18A]" : "text-gray-400"
                }`}
                style={{ fontSize: "0.75rem" }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
