import { motion } from "motion/react";
import { TrendingUp, Moon, Apple, Activity, MessageCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export function StatusPage() {
  const weeklyData = [
    { day: "周一", score: 72 },
    { day: "周二", score: 78 },
    { day: "周三", score: 75 },
    { day: "周四", score: 82 },
    { day: "周五", score: 85 },
    { day: "周六", score: 88 },
    { day: "周日", score: 90 },
  ];

  const indicators = [
    {
      icon: Moon,
      title: "睡眠充足",
      description: "昨晚睡眠 8小时",
      progress: 100,
      color: "#A3B18A",
      emoji: "🌙",
    },
    {
      icon: Apple,
      title: "饮食健康",
      description: "今日饮水已达标",
      progress: 85,
      color: "#DDB892",
      emoji: "🍎",
    },
    {
      icon: Activity,
      title: "运动活力",
      description: "完成今日步数目标",
      progress: 92,
      color: "#7E8C77",
      emoji: "🏃‍♂️",
    },
    {
      icon: MessageCircle,
      title: "社交互动",
      description: "今日互动 5次",
      progress: 75,
      color: "#588157",
      emoji: "💬",
    },
  ];

  const currentScore = weeklyData[weeklyData.length - 1].score;

  return (
    <div className="flex flex-col px-6 pt-12 pb-24 min-h-screen">
      <h2 className="mb-8">健康趋势</h2>

      {/* Score Card */}
      <motion.div
        className="bg-gradient-to-br from-[#A3B18A] to-[#7E8C77] rounded-3xl p-6 mb-6 text-white shadow-[0_3px_15px_rgba(0,0,0,0.08)]"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white/90">本周健康分数</h3>
          <TrendingUp className="w-6 h-6 text-white/80" strokeWidth={2} />
        </div>
        <motion.div
          className="flex items-baseline gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <motion.span
            className="text-white"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3, type: "spring" }}
            style={{ fontSize: "3.5rem", lineHeight: "1", fontWeight: "600" }}
          >
            {currentScore}
          </motion.span>
          <span className="text-white/80 text-xl">/ 100</span>
        </motion.div>
        <p className="text-white/70 mt-2">比上周提升 8 分 🎉</p>
      </motion.div>

      {/* Chart */}
      <motion.div
        className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 mb-6 shadow-[0_3px_15px_rgba(0,0,0,0.08)]"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <h4 className="mb-4">过去7天趋势</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={weeklyData}>
            <XAxis 
              dataKey="day" 
              stroke="#7E8C77"
              tick={{ fill: '#7E8C77', fontSize: 14 }}
            />
            <YAxis 
              domain={[60, 100]} 
              stroke="#7E8C77"
              tick={{ fill: '#7E8C77', fontSize: 14 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 3px 15px rgba(0,0,0,0.08)',
              }}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#A3B18A"
              strokeWidth={3}
              dot={{ fill: '#A3B18A', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Indicators */}
      <div>
        <h4 className="mb-4">关键指标</h4>
        <div className="grid grid-cols-2 gap-3">
          {indicators.map((indicator, index) => (
            <motion.div
              key={indicator.title}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${indicator.color}20` }}
                >
                  <span className="text-xl">{indicator.emoji}</span>
                </div>
              </div>
              <h4 className="mb-1">{indicator.title}</h4>
              <p className="text-muted-foreground mb-3" style={{ fontSize: '0.875rem' }}>
                {indicator.description}
              </p>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: indicator.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${indicator.progress}%` }}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Encouragement */}
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        <p className="text-muted-foreground">💪 继续保持，您做得真棒！</p>
      </motion.div>
    </div>
  );
}
