"use client";

import Link from "next/link";
import { useState } from "react";

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-t border-gray-200 py-4">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 text-left"
      >
        <span className="font-semibold text-gray-800">{q}</span>
        <span className="text-gray-400 select-none">{isOpen ? "˄" : "˅"}</span>
      </button>

      {/* Respuesta con efecto suave (max-height) */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-40 mt-3" : "max-h-0"
        }`}
      >
        <p className="text-sm text-gray-600">{a}</p>
      </div>
    </div>
  );
}

export default function Footer() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "¿Cómo se instalan las tapas de registro OLANIX?",
      a: "Respuesta placeholder. Aquí irá el texto real del Figma.",
    },
    {
      q: "¿En qué superficies se pueden instalar?",
      a: "Respuesta placeholder. Aquí irá el texto real del Figma.",
    },
    {
      q: "¿Qué tamaños y formatos están disponibles?",
      a: "Respuesta placeholder. Aquí irá el texto real del Figma.",
    },
    {
      q: "¿Las tapas se pueden retirar o volver a instalar?",
      a: "Respuesta placeholder. Aquí irá el texto real del Figma.",
    },
    {
      q: "¿Dónde puedo comprar productos OLANIX?",
      a: "Respuesta placeholder. Aquí irá el texto real del Figma.",
    },
    {
      q: "¿OLANIX ofrece garantía?",
      a: "Respuesta placeholder. Aquí irá el texto real del Figma.",
    },
  ];

  return (
    <footer>
      {/* 1) FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            {/* Izquierda */}
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Preguntas frencutes
              </h2>
              <p className="mt-3 text-gray-500">
                Encuentra respuestas rápidas sobre nuestros productos y su
                instalación.
              </p>
            </div>

            {/* Derecha: acordeón */}
            <div className="border-b border-gray-200">
              {faqs.map((x, i) => (
                <FaqItem
                  key={x.q}
                  q={x.q}
                  a={x.a}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2) CTA */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            La solución que tu proyecto necesita
          </h3>
          <p className="mt-3 text-gray-600">
            Instalación rápida, múltiples tamaños y respaldo OLANIX en todo el país.
          </p>

          <div className="mt-8">
            <Link
              href="/productos"
              className="inline-flex items-center justify-center rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white hover:bg-red-700"
            >
              VISUALIZAR TAMAÑOS
            </Link>
          </div>
        </div>
      </section>

      {/* 3) Footer “real” */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-3">
            {/* Columna 1 */}
            <div>
              <h4 className="font-extrabold tracking-wide uppercase text-sm">
                Innovación que se instala fácil
              </h4>
              <p className="mt-4 text-sm text-slate-300 leading-6 max-w-sm">
                Creamos soluciones prácticas, de alta calidad y fáciles de usar,
                diseñadas para optimizar procesos y elevar los estándares de la
                construcción moderna.
              </p>

              {/* Social icons (placeholder) */}
              <div className="mt-6 flex gap-3">
                {["IG", "FB", "IN", "YT", "TT"].map((x) => (
                  <a
                    key={x}
                    href="#"
                    className="h-9 w-9 rounded-md bg-slate-800 flex items-center justify-center text-xs font-bold hover:bg-slate-700"
                    aria-label={x}
                  >
                    {x}
                  </a>
                ))}
              </div>
            </div>

            {/* Columna 2 */}
            <div>
              <h4 className="font-extrabold tracking-wide uppercase text-sm">
                OLANIX
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li><Link className="hover:text-white" href="/nosotros">NOSOTROS</Link></li>
                <li><Link className="hover:text-white" href="/productos">PRODUCTOS</Link></li>
                <li><a className="hover:text-white" href="#contacto">CONTACTO</a></li>
              </ul>
            </div>

            {/* Columna 3 */}
            <div>
              <h4 className="font-extrabold tracking-wide uppercase text-sm">
                DOCUMENTOS
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li><a className="hover:text-white" href="#">FICHAS TÉCNICAS</a></li>
                <li><a className="hover:text-white" href="#">MANUALES DE INSTALACIÓN</a></li>
              </ul>
            </div>
          </div>

          {/* Línea inferior */}
          <div className="mt-14 flex flex-col gap-6 border-t border-slate-700 pt-8 md:flex-row md:items-center md:justify-between">
            <div className="font-bold">OLANIX</div>
            <div className="text-xs text-slate-400">
              Todos los derechos reservados Olanix Company ®
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}