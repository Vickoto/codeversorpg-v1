// 🧠 Control Manual del Diagnóstico v3.3.9
let diagnosticoActivo = true;

export function getEstadoDiagnostico() {
  return diagnosticoActivo ? "🟢 Activo" : "🔴 En pausa";
}

export function pausarDiagnostico() {
  diagnosticoActivo = false;
  return "⏸️ Diagnóstico pausado manualmente por el Arquitecto.";
}

export function reanudarDiagnostico() {
  diagnosticoActivo = true;
  return "▶️ Diagnóstico reanudado. Monitoreo activo nuevamente.";
}

export function diagnosticoPermitido() {
  return diagnosticoActivo;
}
