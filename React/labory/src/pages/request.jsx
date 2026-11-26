import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { DoorOpen } from "lucide-react";
import Screen from "../components/Screen";
import ReturnHome from "../components/ReturnHome";
import { hojeISO } from "../utils/datas";
import Request from "./pages/request";

<Route path="/request" element={<Request />} />

const campo =
  "h-11.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[14.5px] text-slate-900 outline-none focus:border-blue-600";
const rotulo = "mb-1.5 block text-[12.5px] text-slate-500";
const msgErro = "mt-1.5 text-xs text-red-600";

const Request = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const sala = state?.sala;

  const [form, setForm] = useState({
    data: hojeISO(),
    inicio: "14:00",
    fim: "16:00",
    pessoas: 1,
    finalidade: "",
  });
  const [tentou, setTentou] = useState(false);

  // Se abrir /request direto (sem escolher sala), volta para o início
  if (!sala) return <Navigate to="/" replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const erros = {};
  if (!form.data) erros.data = "Escolha uma data.";
  else if (form.data < hojeISO()) erros.data = "A data não pode estar no passado.";
  if (!form.inicio || !form.fim) erros.hora = "Informe o horário de início e de fim.";
  else if (form.fim <= form.inicio) erros.hora = "O horário de fim precisa ser depois do início.";
  if (!form.finalidade.trim()) erros.finalidade = "Conte brevemente para que você vai usar a sala.";

  const handleSubmit = (e) => {
    e.preventDefault();
    setTentou(true);
    if (Object.keys(erros).length > 0) return;
    navigate("/enviado", { state: { sala, pedido: { ...form, pessoas: Number(form.pessoas) } } });
  };

  return (
    <Screen>
      <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col">
        <header className="flex items-center gap-3.5 border-b border-slate-200 bg-white px-4 py-3.5">
          <ReturnHome />
          <h1 className="text-lg font-bold tracking-tight">Solicitar reserva</h1>
        </header>

        <div className="flex-1 px-5 pt-5 pb-6">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <DoorOpen size={20} />
            </span>
            <div>
              <p className="text-[14.5px] font-bold">
                {sala.nome} · {sala.bloco}
              </p>
              <p className="text-xs text-slate-500">
                Capacidade: {sala.capacidade} pessoas · {sala.recursos}
              </p>
            </div>
          </div>

          <h2 className="mt-6 mb-3.5 text-[17px] font-bold">Detalhes da reserva</h2>

          <div className="flex flex-col gap-3.5">
            <div>
              <label htmlFor="data" className={rotulo}>Data</label>
              <input id="data" type="date" min={hojeISO()} value={form.data} onChange={set("data")} className={campo} />
              {tentou && erros.data && <p className={msgErro}>{erros.data}</p>}
            </div>

            <div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="inicio" className={rotulo}>Horário de início</label>
                  <input id="inicio" type="time" value={form.inicio} onChange={set("inicio")} className={campo} />
                </div>
                <div>
                  <label htmlFor="fim" className={rotulo}>Horário de fim</label>
                  <input id="fim" type="time" value={form.fim} onChange={set("fim")} className={campo} />
                </div>
              </div>
              {tentou && erros.hora && <p className={msgErro}>{erros.hora}</p>}
            </div>

            <div>
              <label htmlFor="pessoas" className={rotulo}>Quantidade de pessoas</label>
              <select id="pessoas" value={form.pessoas} onChange={set("pessoas")} className={campo}>
                {Array.from({ length: sala.capacidade }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="finalidade" className={rotulo}>Finalidade do uso</label>
              <textarea
                id="finalidade"
                rows={3}
                value={form.finalidade}
                onChange={set("finalidade")}
                placeholder="Ex.: Estudo em grupo para a prova de Cálculo"
                className={`${campo} h-auto resize-none py-3 leading-snug`}
              />
              {tentou && erros.finalidade && <p className={msgErro}>{erros.finalidade}</p>}
            </div>
          </div>
        </div>

        <footer className="sticky bottom-0 border-t border-slate-200 bg-white px-5 pt-2.5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <p className="mb-2.5 text-[11px] text-slate-500">O pedido ficará sujeito à confirmação.</p>
          <button
            type="submit"
            className="h-12 w-full cursor-pointer rounded-xl bg-blue-600 text-[14.5px] font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
          >
            Confirmar pedido
          </button>
        </footer>
      </form>
    </Screen>
  );
};

export default Request;
