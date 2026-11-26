const Header = ({ titulo }) => {
  return (
    <header className="px-5 pt-6">
      <div className="flex items-baseline justify-between">
        <span className="text-[26px] font-extrabold italic tracking-tight text-blue-600">
          Inatel
        </span>
        <span className="text-[10px] tracking-wide text-slate-500">
          CAMPUS · BIBLIOTECA
        </span>
      </div>
      <h1 className="mt-0.5 text-[26px] font-bold tracking-tight">{titulo}</h1>
    </header>
  );
};

export default Header;
