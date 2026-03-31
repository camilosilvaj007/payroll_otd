import { createBrowserRouter } from 'react-router';
import { Layout } from './app/components/Layout';
import { DashboardPage } from './app/pages/DashboardPage';
import { EmpleadosPage } from './app/pages/EmpleadosPage';
import { AsistenciaPage } from './app/pages/AsistenciaPage';
import { GenerarNominaPage } from './app/pages/GenerarNominaPage';
import { HistorialPagosPage } from './app/pages/HistorialPagosPage';
import { ReportesPage } from './app/pages/ReportesPage';
import { ConfiguracionPage } from './app/pages/ConfiguracionPage';
import  Profile  from './app/pages/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'empleados', element: <EmpleadosPage /> },
      { path: 'asistencia', element: <AsistenciaPage /> },
      { path: 'generar-nomina', element: <GenerarNominaPage /> },
      { path: 'historial-pagos', element: <HistorialPagosPage /> },
      { path: 'reportes', element: <ReportesPage /> },
      { path: 'configuracion', element: <ConfiguracionPage /> },
      { path: 'profile', element: <Profile /> },
    ],
  },
]);
