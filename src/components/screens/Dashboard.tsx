import { Cloud, Droplets, CheckCircle2, Circle, ChevronRight, Sparkles, TrendingUp } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { ProgressBar } from '../common/ProgressBar';
import { useApp, useNav } from '../../context/AppContext';
import { getTasksByUrgency } from '../../data/tasks';

const ENCOURAGEMENTS = [
  "You're doing great! Gardens grow with patience.",
  "Every plant you tend is a small victory. Keep going!",
  "Your garden is looking forward to your visit today.",
  "Great gardeners were all beginners once. You've got this.",
];

const getTodayDate = () =>
  new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export function Dashboard() {
  const { state, dispatch } = useApp();
  const navigate = useNav();
  const { gardenPlan, weeklyTasks } = state;
  const taskGroups = getTasksByUrgency(weeklyTasks);
  const totalTasks = weeklyTasks.length;
  const completedCount = taskGroups.completed.length;
  const progressPct = Math.round((completedCount / totalTasks) * 100);
  const encouragement = ENCOURAGEMENTS[completedCount % ENCOURAGEMENTS.length];
  const todayTasks = taskGroups.today.slice(0, 1); // show main task
  const thisWeekTasks = taskGroups.thisWeek.slice(0, 3);

  const toggleTask = (id: string) => dispatch({ type: 'TOGGLE_TASK', id });

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-24">
      {/* Hero header */}
      <div
        className="px-5 pt-12 pb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #3d6642 0%, #5a8f5e 60%, #7ab87e 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-10 bg-white" />
        <div className="absolute top-10 right-8 w-24 h-24 rounded-full opacity-10 bg-white" />

        <div className="relative max-w-lg mx-auto">
          <p className="text-[#b8d9ba] text-sm font-medium mb-1">{getTodayDate()}</p>
          <h1 className="text-3xl font-bold text-white mb-1">
            {gardenPlan ? `Your ${gardenPlan.title}` : 'Your Garden'}
          </h1>
          <p className="text-[#c8e6ca] text-base">
            {gardenPlan?.description ?? 'Your personalized garden plan is ready.'}
          </p>

          {/* Progress pill */}
          <div className="mt-4 bg-white/20 rounded-2xl p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-medium">This week's progress</span>
              <span className="text-white font-bold text-sm">{completedCount} of {totalTasks} tasks done</span>
            </div>
            <div className="h-2 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 max-w-lg mx-auto space-y-4 mt-4">
        {/* Weather placeholder */}
        <Card variant="flat" padding="md" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#dbeafe] rounded-xl flex items-center justify-center shrink-0">
            <Cloud size={20} className="text-[#2563eb]" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-[#1a1a1a] text-sm">Today's weather tip</div>
            <div className="text-sm text-[#6b7280]">
              {/* Future: connect to weather API using onboarding.location */}
              Mild and sunny — perfect day to water and check on your plants.
            </div>
          </div>
          <Droplets size={18} className="text-[#60a5fa] shrink-0" />
        </Card>

        {/* Today's main task */}
        {todayTasks.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-[#1a1a1a] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#4d7a52] rounded-full" />
              Do today
            </h2>
            {todayTasks.map((task) => (
              <Card key={task.id} variant="elevated" padding="md">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleTask(task.id)}
                    aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                    className="mt-0.5 shrink-0 transition-transform active:scale-90"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={26} className="text-[#4d7a52]" />
                    ) : (
                      <Circle size={26} className="text-[#d1d5db]" />
                    )}
                  </button>
                  <div className="flex-1">
                    <div className="font-semibold text-[#1a1a1a] text-base">{task.title}</div>
                    <div className="text-sm text-[#6b7280] mt-1 leading-relaxed">{task.description}</div>
                    <div className="mt-3">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate('weekly-care')}
                        icon={<ChevronRight size={16} />}
                        iconPosition="right"
                      >
                        See all tasks
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* This week's checklist */}
        {thisWeekTasks.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-[#1a1a1a] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#f59e0b] rounded-full" />
              This week
            </h2>
            <Card variant="default" padding="sm">
              <div className="divide-y divide-[#f5f0e8]">
                {thisWeekTasks.map((task) => (
                  <div key={task.id} className="py-3 px-1 flex items-center gap-3">
                    <button
                      onClick={() => toggleTask(task.id)}
                      aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                      className="shrink-0 transition-transform active:scale-90"
                    >
                      {task.completed ? (
                        <CheckCircle2 size={24} className="text-[#4d7a52] animate-bounce-check" />
                      ) : (
                        <Circle size={24} className="text-[#d1d5db]" />
                      )}
                    </button>
                    <div className="flex-1">
                      <div className={['font-medium text-[#1a1a1a]', task.completed ? 'line-through text-[#9ca3af]' : ''].join(' ')}>
                        {task.title}
                      </div>
                      <div className="text-xs text-[#9ca3af] mt-0.5">{task.description.substring(0, 60)}…</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-1 pt-1">
                <Button variant="ghost" size="sm" onClick={() => navigate('weekly-care')} fullWidth>
                  View full care schedule
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Garden status cards */}
        {gardenPlan && (
          <div>
            <h2 className="text-lg font-bold text-[#1a1a1a] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#a78bfa] rounded-full" />
              Garden status
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {gardenPlan.plants.slice(0, 4).map((plant) => (
                <Card key={plant.id} variant="default" padding="md" onClick={() => navigate('garden-plan')}>
                  <div className="text-2xl mb-2">{plant.emoji}</div>
                  <div className="font-semibold text-[#1a1a1a] text-sm">{plant.name}</div>
                  <div className="text-xs text-[#9ca3af] mt-1">{plant.wateringFrequency}</div>
                  <div className="mt-2">
                    <ProgressBar
                      value={plant.difficulty === 'easy' ? 70 : plant.difficulty === 'medium' ? 45 : 30}
                      height="sm"
                      color={plant.color}
                    />
                    <div className="text-xs text-[#9ca3af] mt-1">
                      {plant.difficulty === 'easy' ? 'Growing well' : plant.difficulty === 'medium' ? 'Mid season' : 'Early stage'}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Encouragement */}
        <Card variant="accent" padding="md">
          <div className="flex items-start gap-3">
            <Sparkles size={22} className="text-[#4d7a52] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#1a1a1a] mb-1">Keep it up!</div>
              <div className="text-sm text-[#4a4a4a] leading-relaxed">{encouragement}</div>
            </div>
          </div>
        </Card>

        {/* Quick actions */}
        <div>
          <h2 className="text-lg font-bold text-[#1a1a1a] mb-3 flex items-center gap-2">
            <TrendingUp size={18} className="text-[#4d7a52]" />
            Quick actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'View garden plan', screen: 'garden-plan' as const, emoji: '🌱' },
              { label: 'Shop materials', screen: 'materials' as const, emoji: '🛒' },
              { label: 'Visualize layout', screen: 'visualize' as const, emoji: '📐' },
              { label: 'Plant help', screen: 'plant-help' as const, emoji: '📷' },
            ].map(({ label, screen, emoji }) => (
              <Card
                key={screen}
                variant="default"
                padding="md"
                onClick={() => navigate(screen)}
              >
                <div className="text-2xl mb-2">{emoji}</div>
                <div className="font-semibold text-[#1a1a1a] text-sm">{label}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
