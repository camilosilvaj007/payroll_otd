import { Progress } from './ui/progress';

interface ProgressTrackerProps {
  completed: number;
  total: number;
  category?: string;
}

export function ProgressTracker({ completed, total, category }: ProgressTrackerProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-[#0f0f0f] border border-[#1e293b] rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-white mb-1">
            {category ? `Progreso en ${category}` : 'Progreso General'}
          </h3>
          <p className="text-sm text-gray-400">
            {completed} de {total} temas completados
          </p>
        </div>
        <div className="text-3xl font-bold text-[#3b82f6]">
          {percentage}%
        </div>
      </div>
      
      <Progress value={percentage} className="h-3" />
      
      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#3b82f6] rounded-full"></div>
          <span className="text-gray-400">Completados</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#1e293b] rounded-full"></div>
          <span className="text-gray-400">Pendientes</span>
        </div>
      </div>
    </div>
  );
}
