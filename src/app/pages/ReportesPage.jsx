import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';

const nominaMensualData = [
  { mes: 'Ene', total: 18500000 },
  { mes: 'Feb', total: 19200000 },
  { mes: 'Mar', total: 20000000 },
  { mes: 'Abr', total: 18800000 },
  { mes: 'May', total: 21000000 },
  { mes: 'Jun', total: 19500000 },
];

const departamentosData = [
  { departamento: 'Tecnología', empleados: 25, nomina: 7500000 },
  { departamento: 'Ventas', empleados: 18, nomina: 5200000 },
  { departamento: 'Finanzas', empleados: 12, nomina: 4800000 },
  { departamento: 'Recursos Humanos', empleados: 8, nomina: 3200000 },
  { departamento: 'Marketing', empleados: 10, nomina: 3800000 },
];

const distribucionData = [
  { name: 'Salarios Base', value: 65, color: '#3b82f6' },
  { name: 'Bonos', value: 20, color: '#10b981' },
  { name: 'Horas Extra', value: 10, color: '#06b6d4' },
  { name: 'Otros', value: 5, color: '#8b5cf6' },
];

export function ReportesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Reportes y Análisis</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Nómina Promedio</p>
              <p className="text-2xl font-bold text-gray-900">$19.5M</p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +8.5% vs mes anterior
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Empleados</p>
              <p className="text-2xl font-bold text-gray-900">73</p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +5 nuevos este mes
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Costo por Empleado</p>
              <p className="text-2xl font-bold text-gray-900">$4.2M</p>
              <p className="text-xs text-gray-500 mt-1">Promedio mensual</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pagos Realizados</p>
              <p className="text-2xl font-bold text-gray-900">6</p>
              <p className="text-xs text-gray-500 mt-1">Este mes</p>
            </div>
            <div className="p-3 bg-cyan-100 rounded-lg">
              <Calendar className="w-6 h-6 text-cyan-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Payroll Trend */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Tendencia Nómina Mensual</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={nominaMensualData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                formatter={(value) => `$${value.toLocaleString()}`}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#06b6d4" 
                strokeWidth={3}
                dot={{ fill: '#06b6d4', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Distribución de Gastos</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={distribucionData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                label={(entry) => `${entry.value}%`}
              >
                {distribucionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {distribucionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Departments Table */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Análisis por Departamento</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departamentosData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="departamento" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              formatter={(value, name) => {
                if (name === 'nomina') return [`$${value.toLocaleString()}`, 'Nómina'];
                return [value, 'Empleados'];
              }}
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="empleados" fill="#3b82f6" name="Empleados" radius={[8, 8, 0, 0]} />
            <Bar dataKey="nomina" fill="#06b6d4" name="Nómina" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Department Details Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Detalle por Departamento</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Departamento
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Empleados
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Nómina Total
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Promedio por Empleado
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  % del Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {departamentosData.map((dept) => {
                const totalNomina = departamentosData.reduce((sum, d) => sum + d.nomina, 0);
                const porcentaje = ((dept.nomina / totalNomina) * 100).toFixed(1);
                const promedio = Math.round(dept.nomina / dept.empleados);
                
                return (
                  <tr key={dept.departamento} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {dept.departamento}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {dept.empleados}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      ${dept.nomina.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      ${promedio.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div 
                            className="bg-cyan-500 h-2 rounded-full" 
                            style={{ width: `${porcentaje}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{porcentaje}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
