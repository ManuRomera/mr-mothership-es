// Lo que un jugador puede pedir al Guardián por socket sobre un personaje o criatura que no es suyo.
// Devuelve los datos saneados, o undefined si la petición no es una de las que hacen los botones del módulo. Sin dependencias de Foundry.
const texto = (v, max) => String(v ?? "").slice(0, max);
const VALIDAR = {
  danio: d => Number.isFinite(d?.danio) && d.danio >= 0 && d.danio <= 9999
    ? { danio: Math.floor(d.danio), aa: d.aa === true, distancia: d.distancia !== false, arma: texto(d.arma, 200), efecto: texto(d.efecto, 200) } : undefined,
  estres: n => (n === 1 || n === -1 ? n : undefined),
  // solo el Estrés de los aliados cercanos («los que estén cerca ganan 1 de Estrés»)
  modificar: d => {
    if (d?.campo !== "system.other.stress.value") return undefined;
    const val = d.val ?? null, tirada = d.tirada ?? null;
    if (val !== null && !(Number.isInteger(val) && Math.abs(val) <= 20)) return undefined;
    if (tirada !== null && !(typeof tirada === "string" && /^-?\d{1,2}d\d{1,3}$/.test(tirada))) return undefined;
    return (val === null) === (tirada === null) ? undefined : { campo: d.campo, val, tirada };
  },
  quitar: flag => (["muerteEn", "llamas"].includes(flag) ? flag : undefined),
  miedo: nota => texto(nota, 300),
};
export const validarPeticion = (accion, datos) => (Object.hasOwn(VALIDAR, accion) ? VALIDAR[accion](datos) : undefined);
