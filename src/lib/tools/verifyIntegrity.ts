
export function verifyIntegrity(modules: Record<string, any>) {
  const report: Record<string, string> = {};

  Object.entries(modules).forEach(([name, mod]) => {
    try {
      if (!mod) throw new Error("Módulo no encontrado");
      if (typeof mod !== "object" && typeof mod !== "function")
        throw new Error("Tipo inválido de exportación");

      // Validación de hooks
      const code = mod.toString?.() || "";
      const hookCount = (code.match(/use(State|Effect|Memo)/g) || []).length;
      if (hookCount && !code.includes("return")) {
        throw new Error("Hook sin retorno o fuera de contexto");
      }

      // Validación de nombres clave
      const forbidden = /(vitmax|Vit|maxvit|max)/;
      if (forbidden.test(code)) throw new Error("Variable inconsistente detectada");

      report[name] = "✅ OK";
    } catch (err: any) {
      report[name] = `❌ ${err.message}`;
    }
  });

  return {
    summary: Object.values(report).every(v => v.startsWith("✅"))
      ? "✅ Integridad total del Crisol"
      : "⚠️ Inconsistencias detectadas",
    details: report,
  };
}
