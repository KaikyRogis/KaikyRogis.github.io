import { useEffect } from "react";

const PROBE_SIZE = 100;

/**
 * Informa ao CSS quanto o navegador aumentou ou diminuiu o texto. O navegador
 * de dentro do Instagram aplica o tamanho de fonte escolhido no Android, e os
 * títulos que ocupam a largura da tela precisam descontar isso.
 */
export function useTextScale() {
  useEffect(() => {
    const probe = document.createElement("div");
    probe.textContent = "A";
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:absolute;visibility:hidden;line-height:1";
    probe.style.fontSize = `${PROBE_SIZE}px`;
    document.body.append(probe);
    const scale = probe.getBoundingClientRect().height / PROBE_SIZE;
    probe.remove();

    document.documentElement.style.setProperty("--text-scale", `${scale}`);
  }, []);
}
