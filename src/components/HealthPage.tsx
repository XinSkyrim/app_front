import { motion } from "motion/react";
import { Pill, Syringe, Check, Bell } from "lucide-react";
import { useState } from "react";

interface Supplement {
  id: string;
  name: string;
  description: string;
  icon: string;
  taken: boolean;
}

interface Vaccine {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  completed: boolean;
}

export function HealthPage() {
  const [supplements, setSupplements] = useState<Supplement[]>([
    { id: "1", name: "钙片", description: "每日补钙，强健骨骼", icon: "💊", taken: true },
    { id: "2", name: "维生素D", description: "促进钙吸收", icon: "☀️", taken: false },
    { id: "3", name: "鱼油", description: "心脑血管保健", icon: "🐟", taken: false },
    { id: "4", name: "叶黄素", description: "保护视力健康", icon: "👁️", taken: true },
  ]);

  const [vaccines, setVaccines] = useState<Vaccine[]>([
    { id: "1", name: "流感疫苗", description: "本月流感疫苗未完成", dueDate: "10月31日前", completed: false },
    { id: "2", name: "肺炎疫苗", description: "建议每年接种一次", dueDate: "11月15日前", completed: false },
  ]);

  const toggleSupplement = (id: string) => {
    setSupplements(supplements.map(s => 
      s.id === id ? { ...s, taken: !s.taken } : s
    ));
  };

  const toggleVaccine = (id: string) => {
    setVaccines(vaccines.map(v => 
      v.id === id ? { ...v, completed: !v.completed } : v
    ));
  };

  return (
    <div className="flex flex-col px-6 pt-12 pb-24 min-h-screen">
      {/* Header with animation */}
      <motion.div
        className="flex items-center justify-center mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="relative"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="text-6xl">💊</div>
          <motion.div
            className="absolute -top-2 -right-2 w-4 h-4 bg-[#DDB892] rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      <h2 className="text-center mb-8">健康管理</h2>

      {/* Supplements Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Pill className="w-5 h-5 text-[#A3B18A]" strokeWidth={2} />
          <h3>保健品提醒</h3>
        </div>
        
        <div className="bg-gradient-to-br from-[#A3B18A]/10 to-[#7E8C77]/5 rounded-3xl p-5 space-y-3 shadow-[0_3px_15px_rgba(0,0,0,0.08)]">
          {supplements.map((supplement, index) => (
            <motion.div
              key={supplement.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A3B18A]/20 to-[#7E8C77]/10 flex items-center justify-center">
                  <span className="text-2xl">{supplement.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className={supplement.taken ? "opacity-60" : ""}>{supplement.name}</h4>
                  <p className="text-muted-foreground">{supplement.description}</p>
                </div>
                <button
                  onClick={() => toggleSupplement(supplement.id)}
                  className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    supplement.taken
                      ? "bg-[#A3B18A] shadow-md"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {supplement.taken && <Check className="w-5 h-5 text-white" strokeWidth={2.5} />}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Vaccines Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Syringe className="w-5 h-5 text-[#DDB892]" strokeWidth={2} />
          <h3>疫苗提醒</h3>
        </div>
        
        <div className="bg-gradient-to-br from-[#DDB892]/10 to-[#C9A87C]/5 rounded-3xl p-5 space-y-3 shadow-[0_3px_15px_rgba(0,0,0,0.08)]">
          {vaccines.map((vaccine, index) => (
            <motion.div
              key={vaccine.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DDB892]/20 to-[#C9A87C]/10 flex items-center justify-center flex-shrink-0">
                  <Syringe className="w-6 h-6 text-[#DDB892]" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={vaccine.completed ? "opacity-60" : ""}>{vaccine.name}</h4>
                    {!vaccine.completed && (
                      <Bell className="w-4 h-4 text-[#DDB892]" strokeWidth={2} />
                    )}
                  </div>
                  <p className="text-muted-foreground mb-2">{vaccine.description}</p>
                  <p className="text-[#DDB892]">截止时间：{vaccine.dueDate}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => toggleVaccine(vaccine.id)}
                  className={`flex-1 py-2 rounded-xl transition-all ${
                    vaccine.completed
                      ? "bg-[#A3B18A] text-white shadow-md"
                      : "bg-[#DDB892] text-white hover:bg-[#C9A87C] shadow-md hover:shadow-lg"
                  }`}
                >
                  {vaccine.completed ? "已完成 ✓" : "预约接种"}
                </button>
                {!vaccine.completed && (
                  <button className="px-4 py-2 rounded-xl bg-gray-100 text-muted-foreground hover:bg-gray-200 transition-all">
                    忽略
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        <p className="text-muted-foreground">💚 关注健康，享受生活</p>
      </motion.div>
    </div>
  );
}
