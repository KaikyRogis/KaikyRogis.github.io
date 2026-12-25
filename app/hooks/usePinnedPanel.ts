import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Informa ao CSS a altura do conteúdo do painel. Com ela, um conteúdo mais
 * alto que a tela só trava depois que o fim dele, onde fica o botão, apareceu.
 */
export function usePinnedPanel(panelRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const panel = panelRef.current;
    const content = panel?.firstElementChild;
    if (!panel || !(content instanceof HTMLElement)) return;

    const observer = new ResizeObserver(() => {
      panel.style.setProperty("--content-height", `${content.offsetHeight}px`);
    });
    observer.observe(content);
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
  top -= parseFloat(getComputedStyle(panel).top);
  window.scrollTo({ top, behavior: "instant" });
}
