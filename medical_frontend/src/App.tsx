import { Sidebar } from './components/Sidebar';
import { PatientHeader } from './components/PatientHeader'; // Si ya lo creaste

function App() {
  return (
    // 'flex' pone el Sidebar y el Main uno al lado del otro
    // 'h-screen' asegura que el Sidebar ocupe todo el alto
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />
      
      {/* 'flex-1' hace que el contenido ocupe el resto del ancho */}
      {/* 'overflow-y-auto' permite scroll solo en esta parte */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-800 tracking-tight">
            Panel de Pacientes
          </h2>
          <p className="text-slate-500">Gestión de historia clínica y turnos</p>
         
        </header>

        {/* Aquí es donde Nexup empieza a cobrar vida */}
        <PatientHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Columna Izquierda: Evoluciones/Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <div className="h-96 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-center justify-center text-slate-400">
              [ Próximamente: Timeline de Evoluciones ]
            </div>
          </div>

          {/* Columna Derecha: Datos rápidos/Stats */}
          <div className="space-y-6">
            <div className="h-48 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-center justify-center text-slate-400">
              [ Próximamente: Signos Vitales ]
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;