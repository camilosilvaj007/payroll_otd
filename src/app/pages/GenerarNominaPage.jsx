import { useState } from 'react';
import { Calendar, DollarSign, Download, Send } from 'lucide-react';

const empleadosNominaMock = [
  {
    id: 1,
    nombre: 'Carlos Rodríguez',
    cargo: 'Desarrollador Senior',
    salarioBase: 4500000,
    bonos: 500000,
    deducciones: 450000,
    horasExtra: 200000,
    totalPagar: 4750000,
    selected: true,
  },
  {
    id: 2,
    nombre: 'María González',
    cargo: 'Gerente de Ventas',
    salarioBase: 5200000,
    bonos: 800000,
    deducciones: 520000,
    horasExtra: 0,
    totalPagar: 5480000,
    selected: true,
  },
  {
    id: 3,
    nombre: 'Juan Pérez',
    cargo: 'Contador',
    salarioBase: 3800000,
    bonos: 300000,
    deducciones: 380000,
    horasExtra: 150000,
    totalPagar: 3870000,
    selected: true,
  },
  {
    id: 4,
    nombre: 'Ana Martínez',
    cargo: 'Diseñadora UX/UI',
    salarioBase: 4000000,
    bonos: 400000,
    deducciones: 400000,
    horasExtra: 100000,
    totalPagar: 4100000,
    selected: true,
  },
];

export function GenerarNominaPage() {
  const [empleados, setEmpleados] = useState(empleadosNominaMock);
  const [periodoInicio] = useState('2026-03-01');
  const [periodoFin] = useState('2026-03-31');

  const toggleEmpleado = (id) => {
    setEmpleados(empleados.map(emp => 
      emp.id === id ? { ...emp, selected: !emp.selected } : emp
    ));
  };

  const toggleAll = () => {
    const allSelected = empleados.every(emp => emp.selected);
    setEmpleados(empleados.map(emp => ({ ...emp, selected: !allSelected })));
  };

  const selectedEmpleados = empleados.filter(emp => emp.selected);
  const totalNomina = selectedEmpleados.reduce((sum, emp) => sum + emp.totalPagar, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Generar Nómina</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-5 h-5" />
            Exportar PDF
          </button>
          <button className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition-colors">
            <Send className="w-5 h-5" />
            Procesar Nómina
          </button>
        </div>
      </div>

      {/* Period Selection */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Período de Nómina</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Inicio
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={periodoInicio}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Fin
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={periodoFin}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Nómina
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500">
              <option>Mensual</option>
              <option>Quincenal</option>
              <option>Semanal</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Empleados</p>
              <p className="text-2xl font-bold text-gray-900">{selectedEmpleados.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Salarios</p>
              <p className="text-xl font-bold text-gray-900">
                ${selectedEmpleados.reduce((sum, emp) => sum + emp.salarioBase, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Bonos</p>
              <p className="text-xl font-bold text-gray-900">
                ${selectedEmpleados.reduce((sum, emp) => sum + emp.bonos, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total a Pagar</p>
              <p className="text-xl font-bold text-gray-900">
                ${totalNomina.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={empleados.every(emp => emp.selected)}
                    onChange={toggleAll}
                    className="w-4 h-4 text-cyan-500 rounded focus:ring-cyan-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Empleado
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Salario Base
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Bonos
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Horas Extra
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Deducciones
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Total a Pagar
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {empleados.map((empleado) => (
                <tr key={empleado.id} className={`hover:bg-gray-50 transition-colors ${!empleado.selected && 'opacity-50'}`}>
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={empleado.selected}
                      onChange={() => toggleEmpleado(empleado.id)}
                      className="w-4 h-4 text-cyan-500 rounded focus:ring-cyan-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{empleado.nombre}</div>
                      <div className="text-sm text-gray-500">{empleado.cargo}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ${empleado.salarioBase.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-green-600 font-medium">
                    +${empleado.bonos.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-blue-600 font-medium">
                    +${empleado.horasExtra.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-red-600 font-medium">
                    -${empleado.deducciones.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-lg font-bold text-gray-900">
                      ${empleado.totalPagar.toLocaleString()}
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
