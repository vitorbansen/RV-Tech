"use client";

import { useEffect } from "react";

/*
  Anima elementos marcados quando entram na tela (mesmo esquema do site da APAE).
  A direção vem da posição do elemento: metade esquerda entra pela esquerda,
  metade direita pela direita, e blocos centralizados ou de largura total sobem.
  Também aceita direção fixa: animatedElementLeft, animatedElementRight, animatedElementBottom.
  Fica em app/template.tsx, que remonta a cada navegação entre páginas.
*/
const SELETOR = ".animatedSide, .animatedElementLeft, .animatedElementRight, .animatedElementBottom";
const DIRECOES = ["fromLeft", "fromRight", "fromBottom"];
const CASCATA_S = 0.12;
const DURACAO_S = 0.9; // igual à maior duração em .revealed (globals.css)

function direcao(el: HTMLElement) {
  if (el.classList.contains("animatedElementLeft")) return "fromLeft";
  if (el.classList.contains("animatedElementRight")) return "fromRight";
  if (el.classList.contains("animatedElementBottom")) return "fromBottom";

  const r = el.getBoundingClientRect();
  const largura = window.innerWidth;
  const centro = r.left + r.width / 2;

  if (r.width > largura * 0.7) return "fromBottom";
  if (centro < largura * 0.45) return "fromLeft";
  if (centro > largura * 0.55) return "fromRight";
  return "fromBottom";
}

function limpar(el: HTMLElement) {
  el.classList.remove(
    "animatedSide",
    "animatedElementLeft",
    "animatedElementRight",
    "animatedElementBottom",
    "revealed",
    ...DIRECOES,
  );
  el.style.transitionDelay = "";
}

export function AnimacoesDeEntrada() {
  useEffect(() => {
    const elementos = Array.from(document.querySelectorAll<HTMLElement>(SELETOR));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elementos.forEach(limpar);
      return;
    }

    elementos.forEach((el) => el.classList.add(direcao(el)));
    const timers: number[] = [];

    const observador = new IntersectionObserver(
      (entradas) => {
        let ordem = 0;
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const el = entrada.target as HTMLElement;
          observador.unobserve(el);

          const atraso = ordem * CASCATA_S;
          ordem++;
          el.style.transitionDelay = `${atraso}s`;
          el.classList.add("revealed");
          // Tira as classes no fim para não interferir em hover e afins
          timers.push(window.setTimeout(() => limpar(el), (atraso + DURACAO_S) * 1000));
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    // Espera um frame para a posição inicial ser aplicada antes de observar
    const quadro = requestAnimationFrame(() => elementos.forEach((el) => observador.observe(el)));

    return () => {
      cancelAnimationFrame(quadro);
      timers.forEach(clearTimeout);
      observador.disconnect();
    };
  }, []);

  return null;
}
