import { motion } from "motion/react";
import { MessageCircle, Users, Home } from "lucide-react";
import { VirtualAvatar } from "./VirtualAvatar";

export function SocialPage() {
  const cards = [
    {
      icon: MessageCircle,
      title: "聊天",
      description: "与AI助手或好友畅聊",
      color: "from-[#A3B18A] to-[#7E8C77]",
    },
    {
      icon: Users,
      title: "小组活动",
      description: "发现附近的兴趣小组",
      color: "from-[#DDB892] to-[#C9A87C]",
    },
    {
      icon: Home,
      title: "社区广场",
      description: "查看最新动态与互动",
      color: "from-[#7E8C77] to-[#588157]",
    },
  ];

  return (
    <div className="flex flex-col items-center px-6 pt-12 pb-24 min-h-screen">
      {/* Avatar Section */}
      <motion.div
        className="flex flex-col items-center mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <VirtualAvatar />
        <motion.h2
          className="mt-6 text-center px-4"
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
        >
          您好！今天想和谁聊聊呢？
        </motion.h2>
      </motion.div>

      {/* Cards Section */}
      <div className="w-full max-w-md space-y-4">
        {cards.map((card, index) => (
          <motion.button
            key={card.title}
            className="w-full bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-[0_3px_15px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-300 text-left"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 + index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-md`}>
                <card.icon className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h3 className="mb-1">{card.title}</h3>
                <p className="text-muted-foreground">{card.description}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Decorative Element */}
      <motion.div
        className="mt-12 text-center text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        <p>💚 让生活更有温度</p>
      </motion.div>
    </div>
  );
}
