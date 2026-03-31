import { useState, useEffect } from 'react';
import { SidebarNav } from '../components/SidebarNav';
import { SearchBar } from '../components/SearchBar';
import { TopicCard } from '../components/TopicCard';
import { ProgressTracker } from '../components/ProgressTracker';
import { topics, searchTopics, getTopicsByCategory } from '../data/topics';
import { BookOpen } from 'lucide-react';

export function Dashboard() {
  const [currentCategory, setCurrentCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [filteredTopics, setFilteredTopics] = useState(topics);

  // Load completed topics from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('completedTopics');
    if (saved) {
      setCompletedTopics(JSON.parse(saved));
    }
  }, []);

  // Filter topics based on category and search
  useEffect(() => {
    let result = topics;

    if (searchQuery) {
      result = searchTopics(searchQuery);
    } else if (currentCategory !== 'all') {
      result = getTopicsByCategory(currentCategory);
    }

    setFilteredTopics(result);
  }, [currentCategory, searchQuery]);

  const handleCategoryChange = (categoryId: string) => {
    setCurrentCategory(categoryId);
    setSearchQuery('');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      setCurrentCategory('all');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex">
      <SidebarNav
        currentCategory={currentCategory}
        onCategoryChange={handleCategoryChange}
      />

      <main className="flex-1 ml-64">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl text-white mb-2 flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-[#3b82f6]" />
              {searchQuery
                ? `Resultados para "${searchQuery}"`
                : currentCategory === 'all'
                ? 'Todos los temas'
                : currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}
            </h1>
            <p className="text-gray-400">
              Selecciona un tema para comenzar tu aprendizaje
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Progress Tracker */}
          <div className="mb-8">
            <ProgressTracker
              completed={completedTopics.length}
              total={topics.length}
              category={currentCategory !== 'all' ? currentCategory : undefined}
            />
          </div>

          {/* Topics Grid */}
          {filteredTopics.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTopics.map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  isCompleted={completedTopics.includes(topic.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-[#1e293b] rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-xl text-white mb-2">No se encontraron temas</h3>
              <p className="text-gray-400">
                Intenta con otra búsqueda o categoría
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
