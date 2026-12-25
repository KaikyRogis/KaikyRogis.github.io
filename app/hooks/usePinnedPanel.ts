import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Informa ao CSS a altura real do painel. Com ela, um painel mais alto que a
 * tela só trava depois que o fim dele, onde fica o botão, apareceu.
 */
export function usePinnedPanel(panelRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const observer = new ResizeObserver(() => {
      panel.style.setProperty("--panel-height", `${panel.offsetHeight}px`);
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, [panelRef]);
}

/**
 * Rola até o ponto em que o painel trava na tela. Quem navega pelo teclado
 * pode focar o botão de um painel que já está coberto pelo seguinte.
 */
export function scrollToPinnedPanel(panel: HTMLElement | null) {
  const section = panel?.parentElement;
  if (!panel || !section) return;

  let top = section.getBoundingClientRect().top + window.scrollY;
  let previous = panel.previousElementSibling;
  while (previous) {
    if (previous instanceof HTMLElement && previous.matches(".project")) {
      top +=
        previous.offsetHeight +
        parseFloat(getComputedStyle(previous).marginBottom);
    }
    previous = previous.previousElementSibling;
  }
  top += Math.max(0, panel.offsetHeight - window.innerHeight);
  window.scrollTo({ top, behavior: "instant" });
}
