import { House, ClipboardList, Bell, User } from "lucide-react";

const ABAS = [
  { label: "Início", Icon: House, ativa: true },
  { label: "Meus pedidos", Icon: ClipboardList },
  { label: "Notificações", Icon: Bell },
  { label: "Perfil", Icon: User },
];

const TabBar = () => (
  <nav
    aria-label="Navegação principal"
    className="sticky bottom-0 grid grid-cols-4 border-t border-slate-200 bg-white px-1 pt-2 pb-[calc(0.6rem+env(safe-area-inset-bottom))]"
  >
    {ABAS.map(({ label, Icon, ativa }) => (
      <button
        key={label}
        type="button"
        aria-current={ativa ? "page" : undefined}
        className={`flex cursor-pointer flex-col items-center gap-0.5 py-1 text-[11px] ${
          ativa ? "font-semibold text-blue-600" : "text-slate-500"
        }`}
      >
        <Icon size={20} />
        {label}
      </button>
    ))}
  </nav>
);

export default TabBar;
