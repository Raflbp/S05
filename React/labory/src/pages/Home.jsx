import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Screen from "../components/Screen";
import Header from "../components/Header";
import TabBar from "../components/TabBar";
import RoomCard from "../components/RoomCard";
import { SALAS } from "../data/salas";

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/([a-z])(\d)/g, "$1 $2") // "sala1" -> "sala 1"
    .replace(/\b0+(\d+)/g, "$1") // "01" -> "1"
    .replace(/\s+/g, " ")
    .trim();

const Home = () => {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("Todas");
  const navigate = useNavigate();

  const totalAbertas = SALAS.filter((s) => s.status === "Aberta").length;
  const totalEmUso = SALAS.length - totalAbertas;
  const filtros = [
    { id: "Todas", rotulo: "Todas" },
    { id: "Aberta", rotulo: `Abertas (${totalAbertas})` },
    { id: "Em uso", rotulo: `Em uso (${totalEmUso})` },
  ];

  const termo = normalizar(busca);
  const visiveis = SALAS.filter((s) => {
    const okFiltro = filtro === "Todas" || s.status === filtro;
    const okBusca =
      !termo ||
      normalizar(s.nome).includes(termo) ||
      normalizar(s.bloco).includes(termo) ||
      normalizar(s.recursos).includes(termo);
    return okFiltro && okBusca;
  });
  const abertas = visiveis.filter((s) => s.status === "Aberta");
  const emUso = visiveis.filter((s) => s.status !== "Aberta");

  return (
    <Screen footer={<TabBar />}>
      <Header titulo="Salas de estudos" />

      <div className="flex flex-col gap-4 px-5 pt-4 pb-6">
        <label className="flex h-11 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 text-slate-500 focus-within:border-blue-600">
          <Search size={18} />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar salas ou blocos"
            aria-label="Buscar salas ou blocos"
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-500 outline-none"
          />
        </label>

        <div className="flex gap-2" role="group" aria-label="Filtrar salas">
          {filtros.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filtro === f.id}
              onClick={() => setFiltro(f.id)}
              className={`h-8.5 cursor-pointer rounded-full px-4 text-[13px] transition ${
                filtro === f.id
                  ? "bg-blue-600 font-semibold text-white"
                  : "bg-slate-200 font-medium text-slate-600 hover:bg-slate-300"
              }`}
            >
              {f.rotulo}
            </button>
          ))}
        </div>

        {abertas.length > 0 && (
          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-base font-bold">Salas abertas</h2>
              <p className="text-xs text-slate-500">Disponíveis para reservar</p>
            </div>
            {abertas.map((sala) => (
              <RoomCard
                key={sala.id}
                {...sala}
                onAgendar={() => navigate("/request", { state: { sala } })}
              />
            ))}
          </section>
        )}

        {emUso.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="text-base font-bold">Salas em uso</h2>
            {emUso.map((sala) => (
              <RoomCard key={sala.id} {...sala} />
            ))}
          </section>
        )}

        {visiveis.length === 0 && (
          <p className="py-10 text-center text-sm leading-relaxed text-slate-500">
            Nenhuma sala encontrada. Tente buscar por outro nome ou bloco.
          </p>
        )}
      </div>
    </Screen>
  );
};

export default Home;
