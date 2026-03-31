import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Mail, Phone, MapPin } from 'lucide-react';

const empleadosMock = [
  {
    id: 1,
    nombre: 'Carlos Rodríguez',
    cargo: 'Desarrollador Senior',
    departamento: 'Tecnología',
    salario: 4500000,
    email: 'carlos.r@empresa.com',
    telefono: '+57 300 123 4567',
    estado: 'Activo',
  },
  {
    id: 2,
    nombre: 'María González',
    cargo: 'Gerente de Ventas',
    departamento: 'Ventas',
    salario: 5200000,
    email: 'maria.g@empresa.com',
    telefono: '+57 310 234 5678',
    estado: 'Activo',
  },
  {
    id: 3,
    nombre: 'Juan Pérez',
    cargo: 'Contador',
    departamento: 'Finanzas',
    salario: 3800000,
    email: 'juan.p@empresa.com',
    telefono: '+57 320 345 6789',
    estado: 'Activo',
  },
  {
    id: 4,
    nombre: 'Ana Martínez',
    cargo: 'Diseñadora UX/UI',
    departamento: 'Diseño',
    salario: 4000000,
    email: 'ana.m@empresa.com',
    telefono: '+57 315 456 7890',
    estado: 'Activo',
  },
  {
    id: 5,
    nombre: 'Luis Torres',
    cargo: 'Analista de Datos',
    departamento: 'Tecnología',
    salario: 3500000,
    email: 'luis.t@empresa.com',
    telefono: '+57 305 567 8901',
    estado: 'Inactivo',
  },
];

export function EmpleadosPage() {
  const [empleados] = useState(empleadosMock);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmpleados = empleados.filter((emp) =>
    emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.departamento.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Empleados</h1>
        <button className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition-colors">
          <Plus className="w-5 h-5" />
          Agregar Empleado
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar empleado por nombre, cargo o departamento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmpleados.map((empleado) => (
          <div key={empleado.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                  {empleado.nombre.split(' ').map(n => n[0]).join('')}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  empleado.estado === 'Activo' 
                    ? 'bg-green-500/20 text-white' 
                    : 'bg-red-500/20 text-white'
                }`}>
                  {empleado.estado}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{empleado.nombre}</h3>
                <p className="text-sm text-gray-600">{empleado.cargo}</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{empleado.departamento}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{empleado.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{empleado.telefono}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Salario</span>
                  <span className="text-lg font-bold text-gray-800">
                    ${empleado.salario.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 bg-gray-50 flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Edit className="w-4 h-4" />
                <span className="text-sm">Editar</span>
              </button>
              <button className="flex items-center justify-center px-3 py-2 bg-white border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Card */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumen</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Empleados</p>
            <p className="text-2xl font-bold text-gray-900">{empleados.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Activos</p>
            <p className="text-2xl font-bold text-green-600">
              {empleados.filter(e => e.estado === 'Activo').length}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Inactivos</p>
            <p className="text-2xl font-bold text-red-600">
              {empleados.filter(e => e.estado === 'Inactivo').length}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Nómina Total</p>
            <p className="text-2xl font-bold text-gray-900">
              ${empleados.reduce((sum, emp) => sum + emp.salario, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
