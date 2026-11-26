// Data de hoje no fuso local (toISOString() usaria UTC e viraria "amanhã" à noite no Brasil)
export const hojeISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export const formatarData = (iso) => iso.split("-").reverse().join("/");
