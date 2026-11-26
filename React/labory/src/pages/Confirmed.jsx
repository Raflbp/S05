import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import Screen from "../components/Screen";

const Confirmed = () => {
  const navigate = useNavigate();

  const footer = (
    <div className="px-5 pt-2 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-white text-[14.5px] font-semibold transition hover:bg-slate-50"
      >
        Voltar para o início
      </button>
    </div>
  );

  return (
    <Screen footer={footer}>
      <div className="flex flex-1 flex-col items-center justify-center px-5">
        <div className="mb-6 flex h-21 w-21 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Check size={34} />
        </div>
        <h1 className="text-[22px] font-bold tracking-tight">Reserva confirmada</h1>
      </div>
    </Screen>
  );
};

export default Confirmed;
