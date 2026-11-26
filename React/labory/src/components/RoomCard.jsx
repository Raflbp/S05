import { Users, ChevronRight } from "lucide-react";

const RoomCard = ({ nome, bloco, capacidade, recursos, status = "Aberta", ate, onAgendar }) => {
  const isAberta = status === "Aberta";

  if (!isAberta) {
    return (
      <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3">
        <div>
          <p className="text-sm font-semibold">
            {nome} · {bloco}
          </p>
          <p className="mt-0.5 text-xs text-red-600">Em uso até {ate}</p>
        </div>
        <span className="text-xs text-slate-500">Indisponível</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <h3 className="text-[15px] font-bold">{nome}</h3>
      <div className="mt-1.5 flex items-center gap-1.5 text-[13px] text-slate-500">
        <Users size={16} className="shrink-0" />
        <span>
          {capacidade} pessoas · {recursos}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          Aberta
        </span>
        <button
          type="button"
          onClick={onAgendar}
          className="flex cursor-pointer items-center gap-1 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Agendar
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
