import { 
    Users, 
    Calendar, 
    FileText, 
    Settings, 
    LayoutDashboard, 
    ClipboardList,
    ChevronRight
  } from 'lucide-react';
  import { cn } from '../lib/utils';
  
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '#' },
    { icon: Users, label: 'Pacientes', href: '#', active: true },
    { icon: Calendar, label: 'Agenda', href: '#' },
    { icon: FileText, label: 'Recetas', href: '#' },
    { icon: ClipboardList, label: 'Internación', href: '#' },
    { icon: Settings, label: 'Configuración', href: '#' },
  ];
  
  export const Sidebar = () => {
    return (
      <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
        {/* Logo Area */}
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600 tracking-tight">GMedical</h1>
        </div>
  
        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                item.active 
                  ? "bg-blue-50 text-blue-700" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
                <span>{item.label}</span>
              </div>
              {item.active && <ChevronRight size={16} />}
            </a>
          ))}
        </nav>
  
        {/* Perfil / Footer del Sidebar */}
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
              G
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs text-slate-500 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>
    );
  };