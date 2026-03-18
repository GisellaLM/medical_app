import { AlertCircle, User, CreditCard, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

export const PatientHeader = () => {
  // En el futuro, estos datos vendrán de tus props o de un estado global
  const patient = {
    name: "García, Pedro",
    id: "34.567.123",
    age: 45,
    gender: "Masculino",
    insurance: "OSDE 210",
    plan: "Plan Individual",
    allergies: ["Penicilina", "Ácaros"]
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Sección Izquierda: Información Principal */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 border border-blue-100">
            <User size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900 leading-tight">
                {patient.name}
              </h3>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full uppercase">
                Paciente
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              DNI: {patient.id} • {patient.age} años • {patient.gender}
            </p>
          </div>
        </div>

        {/* Sección Media: Cobertura */}
        <div className="flex items-center gap-8 px-6 lg:border-x lg:border-slate-100">
          <div className="flex flex-col">
            <span className="flex items-center gap-1.5 text-xs text-slate-400 uppercase font-bold tracking-wider">
              <CreditCard size={14} />
              Obra Social
            </span>
            <p className="text-sm font-semibold text-slate-700 mt-0.5">
              {patient.insurance}
            </p>
            <p className="text-xs text-slate-500">{patient.plan}</p>
          </div>
        </div>

        {/* Sección Derecha: Alertas de Seguridad (Inspirado en Nexup) */}
        <div className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-lg border",
          patient.allergies.length > 0 
            ? "bg-red-50 border-red-100 animate-pulse" 
            : "bg-green-50 border-green-100"
        )}>
          <AlertCircle size={20} className="text-red-600" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-red-700 uppercase tracking-widest">
              Alergias Críticas
            </span>
            <p className="text-sm font-bold text-red-600">
              {patient.allergies.join(", ") || "Sin alergias registradas"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};