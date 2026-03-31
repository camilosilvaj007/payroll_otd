import { Code2, FileCode, Layout, Server, Cloud, Brain, Building } from 'lucide-react';

interface SidebarNavProps {
  currentCategory?: string;
  onCategoryChange: (categoryId: string) => void;
}

const categories = [
  { id: 'all', name: 'Todos los temas', icon: Layout },
  { id: 'javascript', name: 'JavaScript', icon: Code2 },
  { id: 'python', name: 'Python', icon: FileCode },
  { id: 'frontend', name: 'Frontend', icon: Layout },
  { id: 'backend', name: 'Backend', icon: Server },
  { id: 'cloud', name: 'Cloud', icon: Cloud },
  { id: 'ia', name: 'IA & ML', icon: Brain },
  { id: 'arquitectura', name: 'Arquitectura', icon: Building },
];

export function SidebarNav({ currentCategory = 'all', onCategoryChange }: SidebarNavProps) {
  return (
    <aside className="w-64 h-screen bg-[#0a0a0a] border-r border-[#1e293b] fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-[#1e293b]">
        <h1 className="text-xl text-white flex items-center gap-2">
          <Code2 className="w-6 h-6 text-[#3b82f6]" />
          <span>DevLearn</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">Tu plataforma EdTech</p>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = currentCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#1e40af] text-white'
                    : 'text-gray-400 hover:bg-[#1e293b] hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-[#1e293b]">
        <div className="bg-[#1e293b] rounded-lg p-4">
          <p className="text-sm text-gray-400">
            ¿Necesitas ayuda?
          </p>
          <button className="mt-2 text-sm text-[#3b82f6] hover:text-[#60a5fa]">
            Ver guía de inicio
          </button>
        </div>
      </div>
    </aside>
  );
}
