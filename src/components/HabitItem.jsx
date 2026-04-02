import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(habit);

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates.includes(today);

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
    const { deleteHabit, toggleHabit } = useHabit();
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-3">
      
      <div className="flex justify-between items-center">
        <div className="flex gap-2 text-xs">
          <span className="text-blue-500 font-semibold">
            {habit.category}
          </span>
          <span className="bg-orange-100 text-orange-500 px-2 rounded">
            {habit.priority}
          </span>
        </div>

        <div className="text-right text-sm">
          <p className="font-bold">0 🔥</p>
          <p className="text-gray-400 text-xs">STREAK</p>
        </div>
      </div>

     {editing ? (
  <div className="space-y-3">
    
    {/* Title */}
    <p className="text-xs text-gray-400 font-semibold">EDIT HABIT</p>

    {/* Name */}
    <div>
      
      <input
        className="border p-2 w-full rounded mt-1"
        value={editData.name}
        onChange={(e) =>
          setEditData({ ...editData, name: e.target.value })
        }
      />
    </div>

    {/* Priority */}
    <div className="flex gap-2">
      <div className="w-1/2">
        
        <select
          className="w-full border p-2 rounded mt-1"
          value={editData.priority}
          onChange={(e) =>
            setEditData({ ...editData, priority: e.target.value })
          }
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      {/* Category */}
      <div className="w-1/2">
       
        <select
          className="w-full border p-2 rounded mt-1"
          value={editData.category}
          onChange={(e) =>
            setEditData({ ...editData, category: e.target.value })
          }
        >
          <option>Mindset</option>
          <option>Health</option>
          <option>Study</option>
        </select>
      </div>
    </div>

    {/* Buttons */}
    <div className="flex gap-2">
      <button
        onClick={handleSave}
        className="bg-blue-500   text-white px-4 py-2 rounded w-full"
      >
        Save Changes
      </button>

      <button
        onClick={() => setEditing(false)}
        className="bg-gray-200 px-4 py-2 rounded"
      >
        Cancel
      </button>
    </div>

  </div>
) : (
  <>
    <h2 className="text-lg font-semibold">{habit.name}</h2>
    <p className="text-gray-500 text-sm">{habit.motivation}</p>
  </>
)}
      <div className="flex justify-between items-center pt-2 border-t">
        <p className="text-sm text-gray-500">
          GOAL {habit.goalValue} {habit.unit}
        </p>

        <div className="flex gap-3">
          <button  onClick={() => setEditing(true)}
  className="text-blue-500">Edit</button>

          <button
            onClick={() => deleteHabit(habit.id)}
            className="text-red-500"
          >
            Delete
          </button>

          <button
            onClick={() => toggleHabit(habit.id)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            {isDoneToday ? "Undo" : "Complete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HabitItem;