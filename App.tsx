import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Dumbbell,
  LayoutGrid,
  History as HistoryIcon,
  PlusCircle,
  ChevronLeft,
  Save,
  BrainCircuit,
  Calendar,
  Sparkles
} from 'lucide-react';
import { MUSCLE_GROUPS } from './constants';
import { WorkoutLog, MuscleGroup, Exercise } from './types';
import Dashboard from './components/Dashboard';
import { getExerciseTip } from './services/geminiService';

// --- Local Storage Helper ---
const STORAGE_KEY = 'musculacao_logs_v1';
const loadLogs = (): WorkoutLog[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to load logs", e);
    return [];
  }
};
const saveLogs = (logs: WorkoutLog[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
};

// --- Components ---

// 1. Home View: Muscle Group Grid
const Home: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center py-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600 mb-2">
          Exercícios de Musculação
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Selecione um grupo muscular abaixo para ver os exercícios e registrar seu progresso.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MUSCLE_GROUPS.map((group) => (
          <Link
            to={`/group/${group.id}`}
            key={group.id}
            className="group relative overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 hover:border-red-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:-translate-y-1"
          >
            {/* Visual Header with related image */}
            <div className="h-40 w-full bg-slate-700 relative overflow-hidden">
               <img
                src={group.imageUrl}
                alt={group.name}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                 <h2 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                  {group.name}
                </h2>
                <p className="text-xs text-slate-300 uppercase tracking-wider font-semibold mt-1">
                  {group.exercises.length} Exercícios
                </p>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center text-slate-400 group-hover:text-white transition-colors">
              <span className="text-sm font-medium">Ver lista</span>
              <Dumbbell className="w-5 h-5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

// 2. Exercise List View
const GroupView: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const group = MUSCLE_GROUPS.find(g => g.id === groupId);

  if (!group) return <div className="text-center p-10 text-red-500">Grupo não encontrado</div>;

  return (
    <div className="space-y-6 animate-fadeIn">
      <button
        onClick={() => navigate('/')}
        className="flex items-center text-slate-400 hover:text-red-500 transition-colors mb-4"
      >
        <ChevronLeft className="w-5 h-5 mr-1" /> Voltar para Grupos
      </button>

      <div className="flex items-center justify-between border-b border-slate-700 pb-4">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Dumbbell className="text-red-500" />
          {group.name}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {group.exercises.map((exercise) => (
          <Link
            key={exercise.id}
            to={`/log/${group.id}/${exercise.id}`}
            className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700 hover:bg-slate-750 hover:border-red-500/50 transition-all active:scale-[0.98]"
          >
            <span className="font-medium text-lg text-slate-200">{exercise.name}</span>
            <PlusCircle className="w-6 h-6 text-red-500 opacity-80" />
          </Link>
        ))}
      </div>
    </div>
  );
};

// 3. Log Workout View
const LogView: React.FC<{ addLog: (log: WorkoutLog) => void }> = ({ addLog }) => {
  const { groupId, exerciseId } = useParams<{ groupId: string; exerciseId: string }>();
  const navigate = useNavigate();

  const group = MUSCLE_GROUPS.find(g => g.id === groupId);
  const exercise = group?.exercises.find(e => e.id === exerciseId);

  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingTip, setLoadingTip] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (group && exercise && weight && reps) {
      const newLog: WorkoutLog = {
        id: crypto.randomUUID(),
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        groupName: group.name,
        date: date,
        weight: parseFloat(weight),
        reps: parseInt(reps),
        timestamp: new Date(date).getTime()
      };
      addLog(newLog);
      // Navigate back to history or dashboard, or stay? Let's go to Dashboard to see result
      navigate('/history');
    }
  };

  const handleGetAiTip = async () => {
    if (!exercise) return;
    setLoadingTip(true);
    setAiTip(null);
    try {
      const tip = await getExerciseTip(exercise.name);
      setAiTip(tip);
    } catch (error) {
      setAiTip("Erro ao obter dica.");
    } finally {
      setLoadingTip(false);
    }
  };

  if (!group || !exercise) return <div>Exercício não encontrado</div>;

  return (
    <div className="max-w-xl mx-auto animate-fadeIn">
      <button
        onClick={() => navigate(`/group/${groupId}`)}
        className="flex items-center text-slate-400 hover:text-red-500 transition-colors mb-6"
      >
        <ChevronLeft className="w-5 h-5 mr-1" /> Voltar para Lista
      </button>

      <div className="bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-700">
        <div className="bg-red-600 p-6">
          <h2 className="text-2xl font-bold text-white">{exercise.name}</h2>
          <p className="text-red-100 opacity-90">{group.name}</p>
        </div>

        <div className="p-6 space-y-6">
          {/* AI Section */}
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-semibold text-purple-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Dica Inteligente
                </h3>
                <button
                  type="button"
                  onClick={handleGetAiTip}
                  disabled={loadingTip}
                  className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-full transition-colors disabled:opacity-50"
                >
                  {loadingTip ? 'Gerando...' : (aiTip ? 'Gerar Novamente' : 'Pedir Dica IA')}
                </button>
             </div>
             {aiTip && (
               <p className="text-sm text-slate-300 italic animate-fadeIn bg-slate-800 p-3 rounded border-l-2 border-purple-500">
                 "{aiTip}"
               </p>
             )}
             {!aiTip && !loadingTip && (
                <p className="text-xs text-slate-500">Clique para receber dicas de execução e segurança da IA.</p>
             )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Data do Treino
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-slate-500 w-5 h-5" />
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Carga (kg)
                </label>
                <input
                  type="number"
                  step="0.5"
                  required
                  placeholder="0.0"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white text-lg font-bold focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Repetições
                </label>
                <input
                  type="number"
                  required
                  placeholder="0"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white text-lg font-bold focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-red-600/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Registrar Série
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// 4. History Table
const History: React.FC<{ logs: WorkoutLog[], onDelete: (id: string) => void }> = ({ logs, onDelete }) => {
  const sortedLogs = [...logs].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="animate-fadeIn space-y-6">
      <h2 className="text-3xl font-bold text-white mb-6">Histórico de Treinos</h2>
      
      {sortedLogs.length === 0 ? (
        <div className="text-center p-12 bg-slate-800 rounded-xl border border-slate-700 border-dashed">
          <HistoryIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl text-slate-300 font-medium">Nenhum registro encontrado</h3>
          <p className="text-slate-500 mt-2">Comece a treinar e registre suas cargas!</p>
        </div>
      ) : (
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-900/50">
                <tr className="text-slate-400 text-sm border-b border-slate-700">
                  <th className="p-4">Data</th>
                  <th className="p-4">Exercício</th>
                  <th className="p-4">Carga</th>
                  <th className="p-4">Reps</th>
                  <th className="p-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {sortedLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="p-4 text-slate-300">
                      {log.date.split('-').reverse().join('/')}
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-white">{log.exerciseName}</div>
                      <div className="text-xs text-slate-500">{log.groupName}</div>
                    </td>
                    <td className="p-4 font-bold text-red-400">{log.weight} kg</td>
                    <td className="p-4 text-slate-300">{log.reps}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => onDelete(log.id)}
                        className="text-slate-500 hover:text-red-500 transition-colors text-sm underline decoration-dotted"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};


// --- Main App Component ---

const App: React.FC = () => {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    setLogs(loadLogs());
  }, []);

  const addLog = useCallback((log: WorkoutLog) => {
    setLogs(prev => {
      const newLogs = [...prev, log];
      saveLogs(newLogs);
      return newLogs;
    });
  }, []);

  const deleteLog = useCallback((id: string) => {
    setLogs(prev => {
      const newLogs = prev.filter(l => l.id !== id);
      saveLogs(newLogs);
      return newLogs;
    });
  }, []);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 font-sans selection:bg-red-500/30">
        
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center group-hover:bg-red-500 transition-colors">
                  <Dumbbell className="text-white w-5 h-5" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-red-100">
                  Treino<span className="text-red-500">Pro</span>
                </span>
              </Link>
              
              <div className="flex gap-1 md:gap-4">
                <NavLink to="/" icon={<LayoutGrid size={18} />} label="Início" />
                <NavLink to="/history" icon={<HistoryIcon size={18} />} label="Histórico" />
                <NavLink to="/dashboard" icon={<BrainCircuit size={18} />} label="Evolução" />
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/group/:groupId" element={<GroupView />} />
            <Route path="/log/:groupId/:exerciseId" element={<LogView addLog={addLog} />} />
            <Route path="/history" element={<History logs={logs} onDelete={deleteLog} />} />
            <Route path="/dashboard" element={<Dashboard logs={logs} />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="border-t border-slate-800 py-8 bg-slate-900 mt-auto">
          <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Treino Pro. Mantenha o foco.</p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

// Helper for Nav Links
const NavLink: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link
      to={to}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-red-600/10 text-red-500 font-medium' 
          : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
};

export default App;