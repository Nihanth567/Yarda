import { useState } from 'react';
import { CheckCircle2, Circle, ChevronDown, ChevronUp, Droplets, Scissors, Apple, Sprout, Eye, Zap, BookOpen } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { PageHeader } from '../common/PageHeader';
import { useApp } from '../../context/AppContext';
import { getTasksByUrgency } from '../../data/tasks';
import type { WeeklyTask } from '../../types';

const CATEGORY_ICONS: Record<WeeklyTask['category'], React.ReactNode> = {
  water: <Droplets size={16} className="text-[#3b82f6]" />,
  prune: <Scissors size={16} className="text-[#8b5cf6]" />,
  harvest: <Apple size={16} className="text-[#f59e0b]" />,
  plant: <Sprout size={16} className="text-[#4d7a52]" />,
  inspect: <Eye size={16} className="text-[#6b7280]" />,
  feed: <Zap size={16} className="text-[#f97316]" />,
  support: <BookOpen size={16} className="text-[#ec4899]" />,
};


const URGENCY_BADGE: Record<WeeklyTask['urgency'], { label: string; variant: 'red' | 'yellow' | 'gray' }> = {
  today: { label: 'Today', variant: 'red' },
  'this-week': { label: 'This week', variant: 'yellow' },
  optional: { label: 'Optional', variant: 'gray' },
};

function TaskItem({ task, onToggle }: { task: WeeklyTask; onToggle: (id: string) => void }) {
  const [showSkip, setShowSkip] = useState(false);
  const urgencyBadge = URGENCY_BADGE[task.urgency];

  return (
    <Card variant={task.completed ? 'flat' : 'default'} padding="none" className="transition-all duration-200">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onToggle(task.id)}
            aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
            className="mt-0.5 shrink-0 transition-transform active:scale-90"
          >
            {task.completed ? (
              <CheckCircle2 size={28} className="text-[#4d7a52] animate-bounce-check" />
            ) : (
              <Circle size={28} className="text-[#d1d5db] hover:text-[#7a9e7e] transition-colors" />
            )}
          </button>

          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3
                className={[
                  'font-semibold text-base leading-snug',
                  task.completed ? 'line-through text-[#9ca3af]' : 'text-[#1a1a1a]',
                ].join(' ')}
              >
                {task.title}
              </h3>
              <div className="shrink-0 flex items-center gap-1.5">
                {CATEGORY_ICONS[task.category]}
                <Badge label={urgencyBadge.label} variant={urgencyBadge.variant} />
              </div>
            </div>

            {!task.completed && (
              <>
                <p className="text-sm text-[#6b7280] mt-1.5 leading-relaxed">{task.description}</p>

                <button
                  onClick={() => setShowSkip((s) => !s)}
                  className="text-xs text-[#9ca3af] mt-2 flex items-center gap-1 hover:text-[#6b7280] transition-colors"
                >
                  {showSkip ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  What if I skip this?
                </button>
                {showSkip && (
                  <div className="bg-[#fef9c3] rounded-xl p-3 mt-2 animate-fade-in">
                    <p className="text-sm text-[#854d0e]">{task.skipConsequence}</p>
                  </div>
                )}
              </>
            )}

            {task.completed && (
              <p className="text-sm text-[#4d7a52] mt-1 font-medium">✓ Nice work!</p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

const SEASONAL_REMINDERS = [
  { emoji: '🌡️', title: 'Watch overnight temps', body: 'If temperatures drop below 50°F, move containers inside or cover raised beds overnight.' },
  { emoji: '🌧️', title: 'After rain', body: "You may not need to water for 1–2 days after a good rain. Check the soil before watering." },
  { emoji: '🌞', title: 'Midsummer heat', body: 'In hot weather, water early in the morning so leaves dry before evening and prevent disease.' },
  { emoji: '🍂', title: 'End of season', body: 'Some plants (like basil) die with the first frost. Others (like lavender) come back next year.' },
];

const PLANTING_DATES = [
  { plant: '🍅 Tomatoes', date: 'After last frost · typically May 1–15', note: 'Soil must be 60°F or warmer' },
  { plant: '🥬 Lettuce', date: '4–6 weeks before last frost', note: 'Prefers cool weather — spring & fall' },
  { plant: '🫑 Peppers', date: '2 weeks after last frost', note: 'Loves heat — wait until nights are warm' },
  { plant: '🌿 Basil', date: 'Same time as tomatoes', note: 'Very frost-sensitive — don\'t rush it' },
];

export function WeeklyCare() {
  const { state, dispatch } = useApp();
  const { weeklyTasks } = state;
  const [activeSection, setActiveSection] = useState<'tasks' | 'schedule' | 'seasonal'>('tasks');

  const taskGroups = getTasksByUrgency(weeklyTasks);
  const totalTasks = weeklyTasks.length;
  const completedCount = taskGroups.completed.length;
  const progressPct = Math.round((completedCount / totalTasks) * 100);

  const toggleTask = (id: string) => dispatch({ type: 'TOGGLE_TASK', id });

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-24">
      <PageHeader title="Weekly Care" subtitle="Your garden to-do list" />

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Progress summary */}
        <Card variant="accent" padding="md">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="font-bold text-[#1a1a1a] text-lg">{completedCount} of {totalTasks} done</div>
              <div className="text-sm text-[#6b7280]">this week</div>
            </div>
            <div className="text-3xl">
              {progressPct === 100 ? '🎉' : progressPct >= 50 ? '🌱' : '💪'}
            </div>
          </div>
          <ProgressBar value={progressPct} height="lg" color="#4d7a52" />
          {progressPct === 100 && (
            <p className="text-sm text-[#4d7a52] font-semibold mt-2">
              Everything done this week! Your garden thanks you. 🌿
            </p>
          )}
        </Card>

        {/* Section tabs */}
        <div className="flex gap-1 bg-[#f5f0e8] rounded-xl p-1">
          {([
            ['tasks', '📋 Tasks'],
            ['schedule', '📅 Schedule'],
            ['seasonal', '🌤 Seasonal'],
          ] as const).map(([section, label]) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={[
                'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                activeSection === section
                  ? 'bg-white text-[#4d7a52] shadow-sm'
                  : 'text-[#6b7280] hover:text-[#4a4a4a]',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tasks tab */}
        {activeSection === 'tasks' && (
          <div className="space-y-5">
            {taskGroups.today.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-[#1a1a1a] mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#dc2626] rounded-full" />
                  Do today
                </h2>
                <div className="space-y-2">
                  {taskGroups.today.map((task) => (
                    <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                  ))}
                </div>
              </div>
            )}

            {taskGroups.thisWeek.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-[#1a1a1a] mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full" />
                  This week
                </h2>
                <div className="space-y-2">
                  {taskGroups.thisWeek.map((task) => (
                    <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                  ))}
                </div>
              </div>
            )}

            {taskGroups.optional.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-[#1a1a1a] mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#9ca3af] rounded-full" />
                  Optional
                </h2>
                <div className="space-y-2">
                  {taskGroups.optional.map((task) => (
                    <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                  ))}
                </div>
              </div>
            )}

            {taskGroups.completed.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-[#9ca3af] mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#4d7a52] rounded-full" />
                  Completed
                </h2>
                <div className="space-y-2 opacity-70">
                  {taskGroups.completed.map((task) => (
                    <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Schedule tab */}
        {activeSection === 'schedule' && (
          <div className="space-y-4">
            <Card variant="default" padding="md">
              <h3 className="font-bold text-[#1a1a1a] mb-3">Watering schedule</h3>
              <div className="space-y-3">
                {[
                  { label: 'Raised beds', freq: 'Every 2–3 days', note: 'Check soil first — water only when top inch is dry' },
                  { label: 'Containers / pots', freq: 'Daily in summer', note: 'Containers dry out fast. Check every morning.' },
                  { label: 'Herbs (pot)', freq: 'Every 2 days', note: 'Don\'t let herb pots sit in standing water' },
                  { label: 'Lavender', freq: 'Once a week', note: 'Drought tolerant — less is more' },
                ].map(({ label, freq, note }) => (
                  <div key={label} className="pb-3 border-b border-[#f5f0e8] last:border-0">
                    <div className="flex justify-between items-start">
                      <div className="font-medium text-[#1a1a1a] text-sm">{label}</div>
                      <Badge label={freq} variant="blue" />
                    </div>
                    <div className="text-xs text-[#9ca3af] mt-0.5">{note}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card variant="default" padding="md">
              <h3 className="font-bold text-[#1a1a1a] mb-3">Best planting dates</h3>
              <p className="text-xs text-[#9ca3af] mb-3">
                {/* Future: pull from USDA hardiness zone API using onboarding.location */}
                Based on a typical Zone 8 last frost date of March 15. Adjust for your area.
              </p>
              <div className="space-y-3">
                {PLANTING_DATES.map(({ plant, date, note }) => (
                  <div key={plant} className="pb-3 border-b border-[#f5f0e8] last:border-0">
                    <div className="font-medium text-[#1a1a1a] text-sm">{plant}</div>
                    <div className="text-sm text-[#4d7a52] mt-0.5">{date}</div>
                    <div className="text-xs text-[#9ca3af] mt-0.5">{note}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Seasonal tab */}
        {activeSection === 'seasonal' && (
          <div className="space-y-3">
            <p className="text-sm text-[#6b7280]">Heads-up reminders for the season ahead.</p>
            {SEASONAL_REMINDERS.map(({ emoji, title, body }) => (
              <Card key={title} variant="default" padding="md">
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0">{emoji}</span>
                  <div>
                    <div className="font-semibold text-[#1a1a1a] mb-1">{title}</div>
                    <p className="text-sm text-[#6b7280] leading-relaxed">{body}</p>
                  </div>
                </div>
              </Card>
            ))}

            {/* Harvest reminders */}
            <Card variant="accent" padding="md">
              <h3 className="font-bold text-[#1a1a1a] mb-2">🍅 Upcoming harvests</h3>
              <div className="space-y-2">
                {[
                  { plant: 'Cherry Tomato', timing: 'Ready in ~6 weeks', tip: 'Harvest when fully red and slightly soft' },
                  { plant: 'Lettuce', timing: 'Ready to harvest now!', tip: 'Take outer leaves and let the center grow' },
                  { plant: 'Basil', timing: 'Harvest anytime', tip: 'More you pick, more it grows' },
                ].map(({ plant, timing, tip }) => (
                  <div key={plant} className="flex items-start gap-2 pb-2 border-b border-[#d4edda] last:border-0">
                    <div className="flex-1">
                      <div className="font-medium text-[#1a1a1a] text-sm">{plant}</div>
                      <div className="text-xs text-[#4d7a52] font-semibold">{timing}</div>
                      <div className="text-xs text-[#6b7280]">{tip}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
