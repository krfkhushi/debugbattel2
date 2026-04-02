import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const HabitForm = () => {
  const { addHabit } = useHabit();

  const { register, handleSubmit, reset } = useForm();

  const onCommit = (values) => {
    const payload = {
      ...values,
      id: crypto.randomUUID(),
      completed: false,
    };

    addHabit(payload);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onCommit)} className="space-y-4">

      {/* Habit Name */}
      <div>
        <label className="text-xs text-gray-500">Habit Name</label>
        <input
          placeholder="e.g. Morning Exercise"
          className="w-full border p-2 rounded mt-1"
          {...register("name", { required: true })}
        />
      </div>

      {/* Daily Goal + Unit */}
      <div className="flex gap-2">
        <div className="w-1/2">
          <label className="text-xs text-gray-500">Daily Goal</label>
          <input
            type="number"
            className="w-full border p-2 rounded mt-1"
            {...register("goalValue", { valueAsNumber: true })}
          />
        </div>

        <div className="w-1/2">
          <label className="text-xs text-gray-500">Unit</label>
          <select
            className="w-full border p-2 rounded mt-1"
            {...register("unit")}
          >
            <option>Minutes</option>
            <option>Hours</option>
            <option>Times</option>
          </select>
        </div>
      </div>

      {/* Start Date + Category */}
      <div className="flex gap-2">
        <div className="w-1/2">
          <label className="text-xs text-gray-500">Start Date</label>
          <input
            type="date"
            className="w-full border p-2 rounded mt-1"
            {...register("startDate")}
          />
        </div>

        <div className="w-1/2">
          <label className="text-xs text-gray-500">Category</label>
          <select
            className="w-full border p-2 rounded mt-1"
            {...register("category")}
          >
            <option>Mindset</option>
            <option>Health</option>
            <option>Study</option>
          </select>
        </div>
      </div>

      {/* Motivation */}
      <div>
        <label className="text-xs text-gray-500">Motivation</label>
        <textarea
          placeholder="Why is this important to you?"
          className="w-full border p-2 rounded mt-1"
          {...register("motivation")}
        />
      </div>

      {/* Priority */}
      <div>
        <label className="text-xs text-gray-500">Priority Level</label>
        <div className="flex gap-4 mt-1">
          <label>
            <input type="radio" value="Low" {...register("priority")} /> Low
          </label>
          <label>
            <input type="radio" value="Medium" {...register("priority")} /> Medium
          </label>
          <label>
            <input type="radio" value="High" {...register("priority")} /> High
          </label>
        </div>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded"
      >
        Create Habit
      </button>
    </form>
  );
};

export default HabitForm;