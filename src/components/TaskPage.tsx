import { motion } from "motion/react";
import { CheckCircle2, Circle, Trophy } from "lucide-react";
import { useState } from "react";
import { Progress } from "./ui/progress";

interface Task {
  id: string;
  title: string;
  subtitle: string;
  points: number;
  completed: boolean;
  type: "system" | "custom" | "bonus";
}

export function TaskPage() {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "晨间散步", subtitle: "完成30分钟户外活动", points: 1, completed: false, type: "system" },
    { id: "2", title: "饮水提醒", subtitle: "喝够8杯水", points: 1, completed: true, type: "system" },
    { id: "3", title: "健康饮食", subtitle: "记录三餐营养", points: 1, completed: false, type: "system" },
    { id: "4", title: "练习书法", subtitle: "自定义目标", points: 0.5, completed: true, type: "custom" },
    { id: "5", title: "与家人视频", subtitle: "自定义目标", points: 0.5, completed: false, type: "custom" },
    { id: "6", title: "参加社区活动", subtitle: "限时任务：本周结束前", points: 2, completed: false, type: "bonus" },
  ]);

  const completedPoints = tasks.reduce((sum, task) => task.completed ? sum + task.points : sum, 0);
  const totalPoints = 5;
  const progress = (completedPoints / totalPoints) * 100;

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const leaderboardData = [
    { rank: 1, name: "王阿姨", points: 95, badge: "🥇" },
    { rank: 2, name: "李叔叔", points: 89, badge: "🥈" },
    { rank: 3, name: "张大妈", points: 82, badge: "🥉" },
    { rank: 4, name: "刘爷爷", points: 78, badge: "" },
    { rank: 5, name: "您", points: 72, badge: "", highlight: true },
    { rank: 6, name: "陈阿姨", points: 68, badge: "" },
    { rank: 7, name: "周叔叔", points: 65, badge: "" },
  ];

  const getTaskBgColor = (type: string) => {
    switch(type) {
      case "system": return "bg-[#A3B18A]/10";
      case "custom": return "bg-gray-100";
      case "bonus": return "bg-[#DDB892]/20";
      default: return "bg-white";
    }
  };

  if (showLeaderboard) {
    return (
      <div className="flex flex-col px-6 pt-12 pb-24 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setShowLeaderboard(false)}
            className="text-muted-foreground"
          >
            ← 返回
          </button>
          <h2>🏆 排行榜</h2>
          <div className="w-16" />
        </div>

        {/* My Rank Card */}
        <motion.div
          className="bg-gradient-to-r from-[#A3B18A] to-[#7E8C77] rounded-3xl p-6 mb-6 text-white shadow-[0_3px_15px_rgba(0,0,0,0.08)]"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-white/80 mb-2">我的排名</p>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span>第 5 名</span>
              </div>
            </div>
            <div className="text-right">
              <span>72 分</span>
            </div>
          </div>
        </motion.div>

        {/* Leaderboard List */}
        <div className="space-y-3">
          {leaderboardData.map((user, index) => (
            <motion.div
              key={user.rank}
              className={`rounded-2xl p-4 ${
                user.highlight 
                  ? "bg-[#A3B18A]/10 border-2 border-[#A3B18A]" 
                  : "bg-white/80 backdrop-blur-sm"
              } shadow-[0_3px_15px_rgba(0,0,0,0.08)]`}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 text-center">
                  {user.badge || <span className="text-muted-foreground">#{user.rank}</span>}
                </div>
                <div className="flex-1">
                  <h4 className={user.highlight ? "text-[#A3B18A]" : ""}>{user.name}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#A3B18A] to-[#7E8C77]"
                      style={{ width: `${user.points}%` }}
                    />
                  </div>
                  <span className="w-12 text-right">{user.points}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col px-6 pt-12 pb-24 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2>今日任务</h2>
        <button
          onClick={() => setShowLeaderboard(true)}
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DDB892] to-[#C9A87C] flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
        >
          <Trophy className="w-5 h-5 text-white" strokeWidth={2} />
        </button>
      </div>

      {/* Progress Card */}
      <motion.div
        className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 mb-6 shadow-[0_3px_15px_rgba(0,0,0,0.08)]"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3>今日进度</h3>
          <span className="text-[#A3B18A]">{completedPoints}/{totalPoints} 分</span>
        </div>
        <Progress value={progress} className="h-3" />
      </motion.div>

      {/* Tasks */}
      <div className="space-y-4">
        {/* System Tasks */}
        <div>
          <h4 className="mb-3 text-muted-foreground">系统任务 (1分/项)</h4>
          <div className="space-y-3">
            {tasks.filter(t => t.type === "system").map((task, index) => (
              <motion.div
                key={task.id}
                className={`${getTaskBgColor(task.type)} rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)]`}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-7 h-7 text-[#A3B18A]" strokeWidth={2} />
                    ) : (
                      <Circle className="w-7 h-7 text-gray-300" strokeWidth={2} />
                    )}
                  </button>
                  <div className="flex-1">
                    <h4 className={task.completed ? "line-through opacity-50" : ""}>{task.title}</h4>
                    <p className="text-muted-foreground">{task.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Custom Tasks */}
        <div>
          <h4 className="mb-3 text-muted-foreground">自定义任务 (0.5分/项，上限2分)</h4>
          <div className="space-y-3">
            {tasks.filter(t => t.type === "custom").map((task, index) => (
              <motion.div
                key={task.id}
                className={`${getTaskBgColor(task.type)} rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)]`}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.15 + index * 0.05 }}
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-7 h-7 text-[#A3B18A]" strokeWidth={2} />
                    ) : (
                      <Circle className="w-7 h-7 text-gray-300" strokeWidth={2} />
                    )}
                  </button>
                  <div className="flex-1">
                    <h4 className={task.completed ? "line-through opacity-50" : ""}>{task.title}</h4>
                    <p className="text-muted-foreground">{task.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bonus Tasks */}
        <div>
          <h4 className="mb-3 text-muted-foreground">奖励任务 (2分/项)</h4>
          <div className="space-y-3">
            {tasks.filter(t => t.type === "bonus").map((task, index) => (
              <motion.div
                key={task.id}
                className={`${getTaskBgColor(task.type)} rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)] border-2 border-[#DDB892]`}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.25 + index * 0.05 }}
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-7 h-7 text-[#DDB892]" strokeWidth={2} />
                    ) : (
                      <Circle className="w-7 h-7 text-[#DDB892]" strokeWidth={2} />
                    )}
                  </button>
                  <div className="flex-1">
                    <h4 className={task.completed ? "line-through opacity-50" : ""}>{task.title}</h4>
                    <p className="text-muted-foreground">{task.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
