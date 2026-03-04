"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { backgrounds, works } from "./data/works";

const heroInterval = 5000;

function Hero() {
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, heroInterval);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <header className="relative min-h-[92vh] overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        {backgrounds.map((bg, index) => (
          <div
            key={bg.src}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${bg.src})`,
              opacity: index === currentBg ? 1 : 0,
            }}
            aria-hidden={index !== currentBg}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/55 to-black/80" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.42em] text-white/70">Willian Bonazzoli</p>
        <h1 className="max-w-4xl text-5xl font-medium uppercase leading-tight tracking-[0.12em] text-white md:text-7xl">
          Fotografia e Composição
        </h1>
        <p className="mt-6 max-w-2xl text-sm text-white/80 md:text-base">
          Portfólio com linguagem visual contemporânea, direção estética e foco em imagens com identidade.
        </p>

        <nav className="mt-10 flex flex-wrap items-center justify-center gap-4" aria-label="Ações principais">
          <a
            href="#galeria"
            className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-medium uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
          >
            Ver galeria
          </a>
          <a
            href="#contato"
            className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium uppercase tracking-[0.22em] text-white/90 transition hover:border-white/60 hover:text-white"
          >
            Solicitar orçamento
          </a>
        </nav>

        <div className="mt-10 flex gap-3" role="tablist" aria-label="Selecionar imagem de fundo">
          {backgrounds.map((bg, index) => (
            <button
              key={bg.src}
              type="button"
              role="tab"
              aria-selected={index === currentBg}
              aria-label={`Exibir imagem ${index + 1}`}
              onClick={() => setCurrentBg(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentBg ? "w-10 bg-white" : "w-3 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

function Gallery() {
  return (
    <section id="galeria" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Seleção Curada</p>
          <h2 className="mt-4 text-4xl uppercase tracking-[0.14em] text-white md:text-5xl">Trabalhos recentes</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Narrativas visuais em retrato, editorial e composição artística, com foco em luz, textura e presença.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {works.map((work, index) => (
            <li key={work.id}>
              <article className="group overflow-hidden rounded-sm border border-white/10 bg-black/30">
                <figure className="relative aspect-square overflow-hidden">
                  <Image
                    src={work.src}
                    alt={work.alt}
                    fill
                    priority={index < 2}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-linear-to-t from-black/85 to-transparent px-4 py-4">
                    <p className="truncate text-sm uppercase tracking-[0.12em] text-white/85">{work.alt}</p>
                    <span className="text-xs uppercase tracking-[0.2em] text-red-300">
                      #{String(work.id).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <a
            href="/galeria"
            className="inline-flex items-center rounded-full border border-red-400/60 bg-red-600/80 px-8 py-3 text-sm font-medium uppercase tracking-[0.22em] text-white transition hover:bg-red-500"
          >
            Ver todos os trabalhos
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      id: "01",
      title: "Concepção",
      description: "Definição de conceito, referências e linguagem visual alinhada ao objetivo do projeto.",
    },
    {
      id: "02",
      title: "Captura",
      description: "Direção fotográfica em sessão com foco técnico e sensibilidade de composição.",
    },
    {
      id: "03",
      title: "Edição",
      description: "Tratamento refinado de cor e textura para fechamento visual consistente e autoral.",
    },
  ];

  return (
    <section className="border-y border-white/10 bg-black/25 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Método de trabalho</p>
          <h2 className="mt-4 text-4xl uppercase tracking-[0.14em] text-white md:text-5xl">Do conceito ao resultado</h2>
        </header>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.id} className="rounded-sm border border-white/10 bg-black/30 p-6">
              <p className="text-3xl font-semibold text-red-300">{step.id}</p>
              <h3 className="mt-3 text-2xl uppercase tracking-[0.08em] text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato" className="px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-3xl uppercase tracking-[0.12em] text-white">Contato</h2>
          <p className="mt-2 text-white/70">Disponível para projetos editoriais, publicitários e autorais.</p>
          <a
            href="mailto:willianbonazzoli@gmail.com"
            className="mt-3 inline-block text-red-300 underline-offset-4 transition hover:underline"
          >
            willianbonazzoli@gmail.com
          </a>
        </div>

        <nav aria-label="Redes sociais" className="flex gap-5 text-sm uppercase tracking-[0.18em] text-white/70">
          <a href="#" className="transition hover:text-white">
            Instagram
          </a>
          <a href="#" className="transition hover:text-white">
            Behance
          </a>
          <a href="#" className="transition hover:text-white">
            LinkedIn
          </a>
        </nav>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.2em] text-white/45">
        (c) {new Date().getFullYear()} Willian Bonazzoli.
      </p>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <Process />
      <Footer />
    </main>
  );
}
