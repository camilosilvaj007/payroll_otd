import { Link } from 'react-router';
import { ArrowRight, BookOpen, Code2, Zap, TrendingUp } from 'lucide-react';

export function Landing() {
  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e40af]/20 via-transparent to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <nav className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-2 text-white">
              <Code2 className="w-8 h-8 text-[#3b82f6]" />
              <span className="text-2xl font-bold">DevLearn</span>
            </div>
            <Link
              to="/dashboard"
              className="bg-[#3b82f6] text-white px-6 py-2 rounded-lg hover:bg-[#2563eb] transition-colors"
            >
              Ir al Dashboard
            </Link>
          </nav>

          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl font-bold text-white mb-6">
              Aprende a programar
              <span className="block text-[#3b82f6] mt-2">a tu propio ritmo</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              La plataforma EdTech definitiva para dominar JavaScript, Python, Cloud, IA y más.
              Contenido estructurado, práctico y diseñado para desarrolladores modernos.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="bg-[#3b82f6] text-white px-8 py-4 rounded-lg hover:bg-[#2563eb] transition-all flex items-center gap-2 text-lg shadow-lg shadow-[#3b82f6]/20"
              >
                Comenzar ahora
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="border border-[#1e293b] text-white px-8 py-4 rounded-lg hover:border-[#3b82f6] transition-all text-lg"
              >
                Ver características
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-4">
          ¿Por qué DevLearn?
        </h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Una experiencia de aprendizaje diseñada específicamente para programadores que quieren crecer
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#0a0a0a] border border-[#1e293b] rounded-lg p-8 hover:border-[#3b82f6] transition-all">
            <div className="w-12 h-12 bg-[#1e40af]/20 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-[#3b82f6]" />
            </div>
            <h3 className="text-xl text-white mb-3">Micro-learning</h3>
            <p className="text-gray-400">
              Aprende en sesiones cortas y efectivas. Cada tema está diseñado para completarse en 15-45 minutos.
            </p>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1e293b] rounded-lg p-8 hover:border-[#3b82f6] transition-all">
            <div className="w-12 h-12 bg-[#1e40af]/20 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-[#3b82f6]" />
            </div>
            <h3 className="text-xl text-white mb-3">Contenido práctico</h3>
            <p className="text-gray-400">
              Cada lección incluye ejemplos de código reales que puedes copiar, modificar y usar en tus proyectos.
            </p>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1e293b] rounded-lg p-8 hover:border-[#3b82f6] transition-all">
            <div className="w-12 h-12 bg-[#1e40af]/20 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-[#3b82f6]" />
            </div>
            <h3 className="text-xl text-white mb-3">Sigue tu progreso</h3>
            <p className="text-gray-400">
              Visualiza tu avance con estadísticas detalladas y mantén la motivación para completar todos los módulos.
            </p>
          </div>
        </div>
      </div>

      {/* Topics Preview */}
      <div className="max-w-7xl mx-auto px-6 py-20 border-t border-[#1e293b]">
        <h2 className="text-4xl font-bold text-white text-center mb-4">
          Explora nuestros módulos
        </h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Desde los fundamentos hasta conceptos avanzados en diferentes tecnologías
        </p>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { name: 'JavaScript', count: '15 temas', color: 'from-yellow-500/20 to-yellow-600/20' },
            { name: 'Python', count: '12 temas', color: 'from-blue-500/20 to-blue-600/20' },
            { name: 'Cloud', count: '10 temas', color: 'from-cyan-500/20 to-cyan-600/20' },
            { name: 'IA & ML', count: '8 temas', color: 'from-purple-500/20 to-purple-600/20' },
          ].map((module) => (
            <div
              key={module.name}
              className={`bg-gradient-to-br ${module.color} border border-[#1e293b] rounded-lg p-6 text-center hover:scale-105 transition-transform`}
            >
              <h3 className="text-xl text-white mb-2">{module.name}</h3>
              <p className="text-gray-400 text-sm">{module.count}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-[#3b82f6] text-white px-8 py-4 rounded-lg hover:bg-[#2563eb] transition-all text-lg shadow-lg shadow-[#3b82f6]/20"
          >
            Explorar todos los temas
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#1e293b] py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p>© 2026 DevLearn. Tu plataforma de educación técnica.</p>
        </div>
      </footer>
    </div>
  );
}
