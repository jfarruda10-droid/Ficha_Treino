import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { WorkoutLog } from '../types';
import { MUSCLE_GROUPS } from '../constants';
import { TrendingUp, Activity } from 'lucide-react';

interface DashboardProps {
  logs: WorkoutLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ logs }) => {
  const [selectedGroup, setSelectedGroup] = useState<string>(MUSCLE_GROUPS[0].id);
  const [selectedExercise, setSelectedExercise] = useState<string>('');

  // Filter available exercises based on group
  const availableExercises = useMemo(() => {
    const group = MUSCLE_GROUPS.find(g => g.id === selectedGroup);
    return group ? group.exercises : [];
  }, [selectedGroup]);

  // Set default exercise when group changes
  React.useEffect(() => {
    if (availableExercises.length > 0) {
      setSelectedExercise(availableExercises[0].id);
    }
  }, [availableExercises]);

  // Process data for charts
  const chartData = useMemo(() => {
    if (!selectedExercise) return [];

    return logs
      .filter(log => log.exerciseId === selectedExercise)
      .sort((a, b) => a.timestamp - b.timestamp)
      .map(log => {
        // Fix date display by splitting the YYYY-MM-DD string
        const parts = log.date.split('-');
        const dayMonth = `${parts[2]}/${parts[1]}`;
        
        return {
          date: dayMonth,
          weight: log.weight,
          reps: log.reps,
          oneRepMax: Math.round(log.weight * (1 + log.reps / 30)) // Epley formula estimate
        };
      });
  }, [logs, selectedExercise]);

  const recentLogs = [...logs].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-red-500">
          <TrendingUp className="w-6 h-6" /> Evolução de Carga
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Grupo Muscular</label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-red-500 outline-none"
            >
              {MUSCLE_GROUPS.map(group => (
                <option key={group.id} value={group.id}>{group.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Exercício</label>
            <select
              value={selectedExercise}
              onChange={(e) => setSelectedExercise(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-red-500 outline-none"
            >
              {availableExercises.map(ex => (
                <option key={ex.id} value={ex.id}>{ex.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="h-[350px] w-full bg-slate-900/50 rounded-lg p-4 border border-slate-700">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="weight"
                  name="Carga (kg)"
                  stroke="#ef4444"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                />
                <Line
                   type="monotone"
                   dataKey="reps"
                   name="Repetições"
                   stroke="#3b82f6"
                   strokeWidth={2}
                   strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-500">
              <Activity className="w-12 h-12 mb-2 opacity-20" />
              <p>Sem dados registrados para este exercício.</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-slate-100">Atividades Recentes</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400 text-sm">
                <th className="p-3">Data</th>
                <th className="p-3">Grupo</th>
                <th className="p-3">Exercício</th>
                <th className="p-3">Carga</th>
                <th className="p-3">Reps</th>
              </tr>
            </thead>
            <tbody className="text-slate-200">
              {recentLogs.map(log => (
                <tr key={log.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="p-3 text-sm">{log.date.split('-').reverse().join('/')}</td>
                  <td className="p-3 text-sm font-medium text-red-400">{log.groupName}</td>
                  <td className="p-3 text-sm">{log.exerciseName}</td>
                  <td className="p-3 text-sm font-bold">{log.weight} kg</td>
                  <td className="p-3 text-sm">{log.reps}</td>
                </tr>
              ))}
              {recentLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Nenhum treino registrado ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;