import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits, showAll, setShowAll } = useHabit();

  const today = new Date().toISOString().split("T")[0];

  const completedToday = habits.filter((h) =>
    h.completedDates.includes(today),
  ).length || 0 ;

  const progressPercent =
    habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const topCategory =
    habits.reduce((acc, h) => {
      acc[h.category] = (acc[h.category] || 0) + 1;
      return acc;
    }, {});

  const mainFocus =
  Object.keys(topCategory).length > 0
    ? Object.keys(topCategory).reduce((a, b) =>
        topCategory[a] < topCategory[b] ? b : a
      )
    : null;

  if (habits.length === 0) {
    return  (
    <div className="flex items-center justify-center h-full">
      <div className="bg-white border border-slate-200 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-slate-700">
          No habits yet
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Start your journey by adding a new habit above.
        </p>
      </div>
    </div>
  );
  ;
  }

  const visibleHabits = showAll ? habits : habits.slice(0,3);

  return (
    <div className="max-w-md mx-auto mt-6 px-4 pb-20 p-4">
      <div className="bg-white rounded-xl shadow p-4 mb-4">
  <p className="text-xs text-gray-400">DAILY PROGRESS</p>
  <h2 className="text-lg font-semibold">Keep going</h2>

  <div className="w-full bg-gray-200 h-2 rounded mt-2">
    <div
      className="bg-blue-500 h-2 rounded"
      style={{ width: `${progressPercent}%` }}
    ></div>
  </div>

  <div className="flex justify-between mt-4 text-sm">
    <div>
      <p className="text-gray-400">FOCUS</p>
      <p>{mainFocus || "None"}</p>
    </div>

    <div>
      <p className="text-gray-400">PRIORITY</p>
      <p>{habits.length} Tasks</p>
    </div>
  </div>
</div>
      <div className="space-y-3">
        {visibleHabits.map((habit) => (
          <HabitItem key={habit.id} habit={habit} />
        ))}
      </div>
    </div>
  );
};

export default HabitList;