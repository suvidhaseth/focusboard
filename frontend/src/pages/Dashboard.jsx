import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ListTodo, Loader2, Plus, Sparkles, Timer } from 'lucide-react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import StatCard from '../components/StatCard';
import { useAuth } from '../context/AuthContext';

const columns = [
  { key: 'todo', label: 'To Do' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

const COLORS = { todo: '#64748B', 'in-progress': '#F5A623', done: '#2DD4BF' };

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      setErrorMsg('Could not load your tasks. Try refreshing the page.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const stats = useMemo(() => {
    const s = { todo: 0, 'in-progress': 0, done: 0 };
    tasks.forEach((t) => (s[t.status] = (s[t.status] || 0) + 1));
    return s;
  }, [tasks]);

  const chartData = useMemo(
    () =>
      columns
        .map((c) => ({ name: c.label, key: c.key, value: stats[c.key] }))
        .filter((c) => c.value > 0),
    [stats]
  );

  const completionRate = tasks.length
    ? Math.round((stats.done / tasks.length) * 100)
    : 0;

  const openNewTaskModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmit = async (form) => {
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/${editingTask._id}`, form);
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      } else {
        const { data } = await api.post('/tasks', form);
        setTasks((prev) => [data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Something went wrong saving the task.');
    }
  };

  const handleDelete = async (id) => {
    const prev = tasks;
    setTasks((p) => p.filter((t) => t._id !== id));
    try {
      await api.delete(`/tasks/${id}`);
    } catch (err) {
      setTasks(prev);
      setErrorMsg('Could not delete the task.');
    }
  };

  const handleStatusChange = async (id, status) => {
    const prev = tasks;
    setTasks((p) => p.map((t) => (t._id === id ? { ...t, status } : t)));
    try {
      const { data } = await api.put(`/tasks/${id}`, { status });
      setTasks((p) => p.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setTasks(prev);
      setErrorMsg('Could not update the task status.');
    }
  };

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-teal-400">
              <Sparkles className="h-3.5 w-3.5" /> Dashboard
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Hey {user?.name?.split(' ')[0]}, here's your board
            </h1>
          </div>
          <button
            onClick={openNewTaskModal}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-400 to-teal-300 px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:brightness-105"
          >
            <Plus className="h-4 w-4" /> New task
          </button>
        </div>

        {errorMsg && (
          <div className="mb-6 flex items-center justify-between rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-2.5 text-sm text-rose-300">
            {errorMsg}
            <button onClick={() => setErrorMsg('')} className="text-rose-400 hover:text-rose-200">
              ×
            </button>
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total tasks"
            value={tasks.length}
            accent="bg-slate-500/10 text-slate-300"
            icon={ListTodo}
          />
          <StatCard
            label="In progress"
            value={stats['in-progress']}
            accent="bg-amber-400/10 text-amber-300"
            icon={Timer}
          />
          <StatCard
            label="Completed"
            value={stats.done}
            accent="bg-teal-400/10 text-teal-300"
            icon={Sparkles}
          />
          <div className="flex items-center gap-3 rounded-xl border border-ink-700 bg-ink-900 p-2">
            <div className="h-16 w-16 shrink-0">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      innerRadius={18}
                      outerRadius={30}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {chartData.map((entry) => (
                        <Cell key={entry.key} fill={COLORS[entry.key]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: '#161D2E',
                        border: '1px solid #212A3F',
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[10px] text-slate-600">
                  No data
                </div>
              )}
            </div>
            <div>
              <p className="font-display text-2xl font-bold leading-none text-white">
                {completionRate}%
              </p>
              <p className="mt-1 text-xs text-slate-500">Completion rate</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24 text-slate-500">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading your board...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {columns.map((col) => {
              const colTasks = tasks.filter((t) => t.status === col.key);
              return (
                <div key={col.key}>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="font-display text-sm font-semibold text-slate-300">
                      {col.label}
                    </h2>
                    <span className="rounded-full bg-ink-800 px-2 py-0.5 text-xs text-slate-500">
                      {colTasks.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {colTasks.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-ink-700 p-6 text-center text-xs text-slate-600">
                        Nothing here yet
                      </div>
                    ) : (
                      colTasks.map((task) => (
                        <TaskCard
                          key={task._id}
                          task={task}
                          onEdit={openEditModal}
                          onDelete={handleDelete}
                          onStatusChange={handleStatusChange}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;
