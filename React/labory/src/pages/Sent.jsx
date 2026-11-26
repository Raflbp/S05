import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Check, Clock, Calendar } from "lucide-react";
import Screen from "../components/Screen";
import { formatarData } from "../utils/datas";

const Sent = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.sala || !state?.pedido) return <Navigate to="/" replace />;
  const { sala, pedido } = state;

  const footer = (
    <div className="flex flex-col gap-2.5 px-5 pt-2 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={() => navigate("/confirmada")}
        className="h-12 cursor-pointer rounded-xl bg-blue-600 text-[14.5px] font-semibold text-white transition hover:bg-blue-700"
      >
        Acompanhar em Meus pedidos
      </button>
      <button
        type="button"
        onClick={() => navigate("/")}
        className="h-12 cursor-pointer rounded-xl border border-slate-200 bg-white text-[14.5px] font-semibold transition hover:bg-slate-50"
      >
        Voltar para o início
      </button>
    </div>
  );

  return (
    <Screen footer={footer}>
      <div className="flex flex-1 flex-col items-center px-5 pt-14">
        <div className="mb-6 flex h-21 w-21 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Check size={34} />
        </div>
        <h1 className="max-w-60 text-center text-[22px] leading-tight font-bold tracking-tight">
          Pedido de reserva enviado!
        </h1>
        <p className="mt-2 mb-4 max-w-64 text-center text-[13px] leading-relaxed text-slate-500">
          Seu pedido para a {sala.nome} foi registrado e está aguardando confirmação.
        </p>
        <span className="flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-[11.5px] font-semibold text-amber-800">
          <Clock size={14} />
          Aguardando confirmação
        </span>

        <section className="mt-8 w-full rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-[9.5px] tracking-wider text-slate-500">RESUMO DO AGENDAMENTO</p>
          <h2 className="mt-1.5 mb-2.5 text-base font-bold">
            {sala.nome} · {sala.bloco}
          </h2>
          <p className="mb-1.5 flex items-center gap-2.5 text-[13.5px]">
            <Calendar size={17} className="text-slate-500" /> {formatarData(pedido.data)}
          </p>
          <p className="flex items-center gap-2.5 text-[13.5px]">
            <Clock size={17} className="text-slate-500" /> {pedido.inicio} às {pedido.fim}
          </p>
          <p className="mt-2.5 border-t border-slate-200 pt-2 text-[11.5px] text-slate-500">
            {pedido.pessoas} {pedido.pessoas === 1 ? "pessoa" : "pessoas"} · {pedido.finalidade}
          </p>
        </section>
      </div>
    </Screen>
  );
};

export default Sent;
