// Moldura mobile: no PC vira uma coluna de celular; no celular ocupa a tela toda.
const Screen = ({ children, footer }) => (
  <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-slate-50 text-slate-900 sm:shadow-2xl">
    <div className="flex flex-1 flex-col">{children}</div>
    {footer}
  </div>
);

export default Screen;
