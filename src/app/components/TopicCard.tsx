import { Clock, TrendingUp } from 'lucide-react';
import { Topic } from '../data/topics';
import { Link } from 'react-router';

interface TopicCardProps {
  topic: Topic;
  isCompleted?: boolean;
}

export function TopicCard({ topic, isCompleted = false }: TopicCardProps) {
  const difficultyColors = {
    'Básico': 'text-green-400',
    'Intermedio': 'text-yellow-400',
    'Avanzado': 'text-red-400',
  };

  return (
    <Link to={`/topic/${topic.id}`}>
      <div className="bg-[#0f0f0f] border border-[#1e293b] rounded-lg p-6 hover:border-[#3b82f6] transition-all cursor-pointer group relative overflow-hidden">
        {isCompleted && (
          <div className="absolute top-3 right-3 w-6 h-6 bg-[#10b981] rounded-full flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
        )}
        
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg text-white group-hover:text-[#3b82f6] transition-colors">
            {topic.title}
          </h3>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {topic.description}
        </p>

        <div className="flex items-center gap-4 text-sm">
          <span className={`flex items-center gap-1 ${difficultyColors[topic.difficulty]}`}>
            <TrendingUp className="w-4 h-4" />
            {topic.difficulty}
          </span>
          <span className="flex items-center gap-1 text-gray-500">
            <Clock className="w-4 h-4" />
            {topic.estimatedTime}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-1 bg-[#1e293b]">
          {isCompleted && (
            <div className="h-full bg-[#3b82f6] w-full"></div>
          )}
        </div>
      </div>
    </Link>
  );
}
