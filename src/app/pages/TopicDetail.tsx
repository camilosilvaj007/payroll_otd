import { useParams, Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { ArrowLeft, Clock, TrendingUp, CheckCircle2, Circle } from 'lucide-react';
import { getTopicById } from '../data/topics';
import { CodeBlock } from '../components/CodeBlock';

export function TopicDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isCompleted, setIsCompleted] = useState(false);
  const topic = id ? getTopicById(id) : undefined;

  useEffect(() => {
    if (!id) return;
    
    const saved = localStorage.getItem('completedTopics');
    if (saved) {
      const completed = JSON.parse(saved);
      setIsCompleted(completed.includes(id));
    }
  }, [id]);

  const toggleComplete = () => {
    if (!id) return;
    
    const saved = localStorage.getItem('completedTopics');
    let completed: string[] = saved ? JSON.parse(saved) : [];
    
    if (isCompleted) {
      completed = completed.filter((topicId) => topicId !== id);
    } else {
      completed.push(id);
    }
    
    localStorage.setItem('completedTopics', JSON.stringify(completed));
    setIsCompleted(!isCompleted);
  };

  if (!topic) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Tema no encontrado</h2>
          <Link to="/dashboard" className="text-[#3b82f6] hover:text-[#60a5fa]">
            Volver al dashboard
          </Link>
        </div>
      </div>
    );
  }

  const difficultyColors = {
    'Básico': 'text-green-400',
    'Intermedio': 'text-yellow-400',
    'Avanzado': 'text-red-400',
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Header */}
      <div className="border-b border-[#1e293b] bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>

          <h1 className="text-4xl text-white mb-4">{topic.title}</h1>
          <p className="text-gray-400 text-lg mb-6">{topic.description}</p>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <span className={`flex items-center gap-2 ${difficultyColors[topic.difficulty]}`}>
              <TrendingUp className="w-4 h-4" />
              {topic.difficulty}
            </span>
            <span className="flex items-center gap-2 text-gray-500">
              <Clock className="w-4 h-4" />
              {topic.estimatedTime}
            </span>
            <button
              onClick={toggleComplete}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isCompleted
                  ? 'bg-[#10b981] text-white'
                  : 'bg-[#1e293b] text-gray-400 hover:text-white'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Completado
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" />
                  Marcar como completado
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Introduction */}
        <div className="mb-12">
          <div className="bg-[#1e40af]/10 border border-[#1e40af]/30 rounded-lg p-6">
            <h2 className="text-xl text-white mb-3">Introducción</h2>
            <p className="text-gray-300 leading-relaxed">{topic.content.introduction}</p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-12">
          {topic.content.sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-2xl text-white mb-4">
                {index + 1}. {section.title}
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">{section.content}</p>
              
              {section.code && (
                <CodeBlock code={section.code.snippet} language={section.code.language} />
              )}
            </div>
          ))}
        </div>

        {/* Completion CTA */}
        <div className="mt-16 bg-[#0a0a0a] border border-[#1e293b] rounded-lg p-8 text-center">
          <h3 className="text-2xl text-white mb-3">¿Terminaste este tema?</h3>
          <p className="text-gray-400 mb-6">
            Marca este tema como completado para hacer seguimiento de tu progreso
          </p>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={toggleComplete}
              className={`px-8 py-3 rounded-lg transition-all ${
                isCompleted
                  ? 'bg-[#10b981] text-white hover:bg-[#059669]'
                  : 'bg-[#3b82f6] text-white hover:bg-[#2563eb]'
              }`}
            >
              {isCompleted ? 'Marcar como pendiente' : 'Marcar como completado'}
            </button>
            <Link
              to="/dashboard"
              className="border border-[#1e293b] text-white px-8 py-3 rounded-lg hover:border-[#3b82f6] transition-all"
            >
              Volver al dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
