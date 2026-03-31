import { useState } from 'react';
import { Calendar, Download, Eye, Filter, CheckCircle } from 'lucide-react';

const historialMock = [
  {
    id: 1,
    empleado: 'Carlos Rodríguez',
    periodo: 'Marzo 2026',
    fechaPago: '2026-03-31',
    salario: 4500000,
    bonos: 500000,
    deducciones: 450000,
    total: 4550000,
    estado: 'Pagado',
    metodoPago: 'Transferencia',
  },
  {
    id: 2,
    empleado: 'María González',
    periodo: 'Marzo 2026',
    fechaPago: '2026-03-31',
    salario: 5200000,
    bonos: 800000,
    deducciones: 520000,
    total: 5480000,
    estado: 'Pagado',
    metodoPago: 'Transferencia',
  },
  {
    id: 3,
    empleado: 'Juan Pérez',
    periodo: 'Marzo 2026',
    fechaPago: '2026-03-31',
    salario: 3800000,
    bonos: 300000,
    deducciones: 380000,
    total: 3720000,
    estado: 'En proceso',
    metodoPago: 'Transferencia',
  },
  {
    id: 4,
    empleado: 'Ana Martínez',
    periodo: 'Marzo 2026',
    fechaPago: '2026-03-31',
    salario: 4000000,
    bonos: 400000,
    deducciones: 400000,
    total: 4000000,
    estado: 'Pagado',
    metodoPago: 'Cheque',
  },
  {
    id: 5,
    empleado: 'Carlos Rodríguez',
    periodo: 'Febrero 2026',
    fechaPago: '2026-02-28',
    salario: 4500000,
    bonos: 450000,
    deducciones: 450000,
    total: 4500000,
    estado: 'Pagado',
    metodoPago: 'Transferencia',
  },
];

export function HistorialPagosPage() {
  const [historial] = useState(historialMock);
  const [filtroEstado, setFiltroEstado] = useState('Todos');

  const estadoStyles = {
    'Pagado': 'bg-green-100 text-green-800',
    'Pendiente': 'bg-yellow-100 text-yellow-800',
    'En proceso': 'bg-blue-100 text-blue-800',
  };

  const filteredHistorial = filtroEstado === 'Todos' 
    ? historial 
    : historial.filter(h => h.estado === filtroEstado);

  const totalPagado = historial
    .filter(h => h.estado === 'Pagado')
    .reduce((sum, h) => sum + h.total, 0);

  const totalPendiente = historial
    .filter(h => h.estado !== 'Pagado')
    .reduce((sum, h) => sum + h.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Historial de Pagos</h1>
        <button className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition-colors">
          <Download className="w-5 h-5" />
          Exportar Reporte
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Pagos</p>
              <p className="text-2xl font-bold text-gray-900">{historial.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pagados</p>
              <p className="text-2xl font-bold text-green-600">
                {historial.filter(h => h.estado === 'Pagado').length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Pagado</p>
            <p className="text-xl font-bold text-gray-900">
              ${totalPagado.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Pendiente</p>
            <p className="text-xl font-bold text-yellow-600">
              ${totalPendiente.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filtrar por:</span>
          </div>
          <div className="flex gap-2">
            {['Todos', 'Pagado', 'En proceso', 'Pendiente'].map((estado) => (
              <button
                key={estado}
                onClick={() => setFiltroEstado(estado)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filtroEstado === estado
                    ? 'bg-cyan-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {estado}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Empleado
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Período
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Fecha Pago
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Salario
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Bonos
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Deducciones
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Método
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredHistorial.map((pago) => (
                <tr key={pago.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {pago.empleado.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-gray-900">{pago.empleado}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {pago.periodo}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(pago.fechaPago).toLocaleDateString('es-ES')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ${pago.salario.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-green-600">
                    +${pago.bonos.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-red-600">
                    -${pago.deducciones.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-base font-bold text-gray-900">
                      ${pago.total.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${estadoStyles[pago.estado]}`}>
                      {pago.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {pago.metodoPago}
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors">
                      <Eye className="w-5 h-5" />
                    </button>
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
