import React from 'react';
import { Calendar, Pencil, Trash2 } from 'lucide-react';

const priorityStyles = {
  low: 'bg-teal-400/10 text-teal-300 border-teal-400/20',
  medium: 'bg-amber-400/10 text-amber-300 border-amber-400/20',
  high: 'bg-rose-400/10 text-rose-300 border-rose-400/20',
};

const statusAccent = {
  todo: 'border-l-slate-500',
  'in-progress': 'border-l-amber-400',
  done: 'border-l-teal-400',
};

const formatDate = (d) => {
  if (!d) return null;
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const overdue =
    task.dueDate && task.status !== 'done' && new Date(task.dueDate) < new Date();

  return (
    <div
      className={`group rounded-xl border border-ink-700 border-l-4 ${statusAccent[task.status]} bg-ink-900 p-4 shadow-sm transition hover:border-ink-600 hover:shadow-glow`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-sm font-semibold text-slate-100">{task.title}</h3>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{task.description}</p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {task.dueDate && (
            <span
              className={`flex items-center gap-1 text-[11px] ${overdue ? 'text-rose-400' : 'text-slate-500'}`}
            >
              <Calendar className="h-3 w-3" />
              {formatDate(task.dueDate)}
            </span>
          )}

          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className="rounded-md border border-ink-700 bg-ink-800 px-1.5 py-0.5 text-[11px] text-slate-300 outline-none focus-visible:border-teal-400"
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="rounded-md p-1.5 text-slate-400 hover:bg-ink-700 hover:text-teal-300"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
            className="rounded-md p-1.5 text-slate-400 hover:bg-ink-700 hover:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
