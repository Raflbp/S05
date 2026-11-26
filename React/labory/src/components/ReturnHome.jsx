import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ReturnHome = () => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/")}
      aria-label="Voltar para a página inicial"
      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200"
    >
      <ArrowLeft size={20} />
    </button>
  );
};

export default ReturnHome;
