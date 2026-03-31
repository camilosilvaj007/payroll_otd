import { Link, Outlet, useLocation } from 'react-router';
import { LayoutDashboard, Users, UserCheck, FileText, History, BarChart3, Settings, Search, Bell, Mail, User, LogOut, Activity } from 'lucide-react';
import { useState } from 'react';

const navigation = [
  {
    title: 'CORE',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    ],
  },
  {
    title: 'RECURSOS HUMANOS',
    items: [
      { name: 'Empleados', icon: Users, path: '/empleados' },
      { name: 'Asistencia', icon: UserCheck, path: '/asistencia' },
    ],
  },
  {
    title: 'NÓMINA',
    items: [
      { name: 'Generar Nómina', icon: FileText, path: '/generar-nomina' },
      { name: 'Historial Pagos', icon: History, path: '/historial-pagos' },
      { name: 'Reportes', icon: BarChart3, path: '/reportes' },
    ],
  },
  {
    title: 'SISTEMA',
    items: [
      { name: 'Configuración', icon: Settings, path: '/configuracion' },
    ],
  },
];

export function Layout() {
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e2139] text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">OT</span>
          </div>
          <div>
            <div className="text-cyan-400 text-sm font-semibold">One Touch</div>
            <div className="text-xs text-gray-400">Payroll</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
          {navigation.map((section) => (
            <div key={section.title}>
              <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-cyan-500 text-white'
                          : 'text-gray-300 hover:bg-[#2a2d4a] hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Exit Button */}
        <div className="p-4 border-t border-gray-700">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#2a2d4a] rounded-lg hover:bg-[#363a5c] transition-colors">
            <LogOut className="w-4 h-4" />
            <span className="text-sm">Salir</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for ..."
                className="w-full pl-10 pr-12 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-pink-500 text-white p-1.5 rounded-md hover:bg-pink-600">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4 ml-6">
            {/* Notifications */}
            <div className="relative">
              <button className="p-2 hover:bg-gray-100 rounded-full relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>

            {/* Messages */}
            <div className="relative">
              <button className="p-2 hover:bg-gray-100 rounded-full relative">
                <Mail className="w-5 h-5 text-gray-600" />
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  7
                </span>
              </button>
            </div>

            {/* OneTouch Direct Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">OT</span>
              </div>
              <div className="text-sm">
                <div className="font-semibold text-gray-800">OneTouch</div>
                <div className="text-xs text-gray-500">DIRECT</div>
              </div>
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
               
                <span className="text-sm font-medium text-gray-700">Valerie Luna</span>
                
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <Link to="/profile" 
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 no-underline">
                    <User className="w-4 h-4" />
                    Profile
                    </Link>
                  <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Activity log
                  </button>
                  <hr className="my-2" />
                  <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50 flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
