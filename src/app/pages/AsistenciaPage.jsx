import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

const asistenciasMock = [
  {
    id: 1,
    empleado: 'Carlos Rodríguez',
    fecha: '2026-03-31',
    entrada: '08:00 AM',
    salida: '05:00 PM',
    horasTrabajadas: 8,
    estado: 'A tiempo',
  },
  {
    id: 2,
    empleado: 'María González',
    fecha: '2026-03-31',
    entrada: '08:15 AM',
    salida: '05:30 PM',
    horasTrabajadas: 8.25,
    estado: 'Tarde',
  },
  {
    id: 3,
    empleado: 'Juan Pérez',
    fecha: '2026-03-31',
    entrada: '08:00 AM',
    salida: '05:00 PM',
    horasTrabajadas: 8,
    estado: 'A tiempo',
  },
  {
    id: 4,
    empleado: 'Ana Martínez',
    fecha: '2026-03-31',
    entrada: '-',
    salida: '-',
    horasTrabajadas: 0,
    estado: 'Vacaciones',
  },
  {
    id: 5,
    empleado: 'Luis Torres',
    fecha: '2026-03-31',
    entrada: '-',
    salida: '-',
    horasTrabajadas: 0,
    estado: 'Ausente',
  },
];

export function AsistenciaPage() {
  const [asistencias] = useState(asistenciasMock);
  const [selectedDate] = useState('2026-03-31');

  const estadoStyles = {
    'A tiempo': 'bg-green-100 text-green-800',
    'Tarde': 'bg-yellow-100 text-yellow-800',
    'Ausente': 'bg-red-100 text-red-800',
    'Vacaciones': 'bg-blue-100 text-blue-800',
  };

  const estadoIcons = {
    'A tiempo': <CheckCircle className="w-4 h-4" />,
    'Tarde': <Clock className="w-4 h-4" />,
    'Ausente': <XCircle className="w-4 h-4" />,
    'Vacaciones': <Calendar className="w-4 h-4" />,
  };

  const stats = {
    aTiempo: asistencias.filter(a => a.estado === 'A tiempo').length,
    tarde: asistencias.filter(a => a.estado === 'Tarde').length,
    ausente: asistencias.filter(a => a.estado === 'Ausente').length,
    vacaciones: asistencias.filter(a => a.estado === 'Vacaciones').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Asistencia</h1>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-5 h-5" />
          <span className="font-medium">{new Date(selectedDate).toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">A Tiempo</p>
              <p className="text-2xl font-bold text-gray-900">{stats.aTiempo}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tarde</p>
              <p className="text-2xl font-bold text-gray-900">{stats.tarde}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-lg">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Ausente</p>
              <p className="text-2xl font-bold text-gray-900">{stats.ausente}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Vacaciones</p>
              <p className="text-2xl font-bold text-gray-900">{stats.vacaciones}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Empleado
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Hora Entrada
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Hora Salida
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Horas Trabajadas
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {asistencias.map((asistencia) => (
                <tr key={asistencia.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {asistencia.empleado.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-gray-900">{asistencia.empleado}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(asistencia.fecha).toLocaleDateString('es-ES')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {asistencia.entrada}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {asistencia.salida}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-gray-900">
                      {asistencia.horasTrabajadas}h
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${estadoStyles[asistencia.estado]}`}>
                      {estadoIcons[asistencia.estado]}
                      {asistencia.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
