"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import PricingCard from "./PricingCard";
import { plans } from "./plans";

import {
  ShieldCheck,
  Clock3,
  BadgeDollarSign,
  Headset,
  FileText,
  ArrowRight,
} from "lucide-react";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-slate-50 py-28"
    >
      {/* Fondo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#dbeafe_0%,transparent_55%)] opacity-70" />

      <Container className="relative z-10">
        <SectionTitle
          badge="Inicia sin riesgos"
          title="Elige el plan que mejor se adapta a tu distribuidora"
          description="Únete a los primeros en digitalizar sus rutas. Prueba AquaRutaTech completamente gratis por 14 días con soporte local garantizado."
        />

        {/* CONTROLES: Toggle Mensual / Anual */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className={`text-sm font-semibold ${!isAnnual ? "text-slate-900" : "text-slate-500"}`}>
            Facturación Mensual
          </span>
          
         <button
  type="button"
  onClick={() => setIsAnnual(!isAnnual)} // <--- Asegúrate de tener esto
  className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
    isAnnual ? "bg-blue-600" : "bg-slate-300"
  }`}
>
  <span
    className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
      isAnnual ? "translate-x-7" : "translate-x-0"
    }`}
  />
</button>

          <span className={`text-sm font-semibold flex items-center gap-1.5 ${isAnnual ? "text-slate-900" : "text-slate-500"}`}>
            Facturación Anual
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700">
              Ahorra 17% (2 meses gratis)
            </span>
          </span>
        </div>

        {/* PLANES: Vista adaptativa con scroll en móvil/tablet y Grid 5 columnas en PC */}
        <div className="mt-12 flex gap-4 overflow-x-auto pb-6 pt-4 snap-x snap-mandatory xl:grid xl:grid-cols-5 xl:gap-4 xl:overflow-visible xl:pb-0">
          {plans.map((plan) => (
            <div key={plan.name} className="min-w-[280px] sm:min-w-[300px] flex-1 snap-center xl:min-w-0">
              <PricingCard plan={plan} isAnnual={isAnnual} />
            </div>
          ))}
        </div>

        {/* Facturación electrónica */}
        <div className="mt-24 rounded-[32px] border border-sky-200 bg-white p-10 shadow-xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
                <FileText size={18} />
                Próximamente
              </div>

              <h3 className="mt-6 text-4xl font-bold text-slate-900">
                Facturación Electrónica
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                Muy pronto podrás activar el módulo de Facturación
                Electrónica en cualquiera de los planes de AquaRutaTech.
                Será un complemento opcional para que solamente pagues
                si realmente lo necesitas.
              </p>

              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3 text-slate-700">
                  <ShieldCheck className="text-green-600" size={20} />
                  Compatible con cualquier plan.
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <ShieldCheck className="text-green-600" size={20} />
                  Activación cuando tú decidas.
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <ShieldCheck className="text-green-600" size={20} />
                  Precio independiente.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-sky-600 p-10 text-white">
              <p className="text-sm uppercase tracking-widest text-sky-200">
                Próximamente
              </p>

              <h4 className="mt-4 text-5xl font-black">
                Nueva Versión
              </h4>

              <p className="mt-6 max-w-xs leading-7 text-sky-100">
                Estamos trabajando para incorporar la facturación
                electrónica directamente dentro de AquaRutaTech.
              </p>
            </div>
          </div>
        </div>

        {/* Garantías */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <Clock3 className="text-sky-600" size={34} />
            <h4 className="mt-5 font-bold text-slate-900">14 días gratis</h4>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Explora todas las funciones sin costo.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <BadgeDollarSign className="text-sky-600" size={34} />
            <h4 className="mt-5 font-bold text-slate-900">Sin permanencia</h4>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Cancela tu suscripción cuando quieras.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <ShieldCheck className="text-sky-600" size={34} />
            <h4 className="mt-5 font-bold text-slate-900">Sin tarjeta</h4>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Comienza tu prueba sin ingresar métodos de pago.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <Headset className="text-sky-600" size={34} />
            <h4 className="mt-5 font-bold text-slate-900">Soporte local</h4>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Atención en español para empresas de Ecuador.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 rounded-[36px] bg-sky-600 p-14 text-center text-white shadow-2xl">
          <h3 className="text-4xl font-bold">
            Empieza a controlar tu distribuidora hoy mismo
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-sky-100">
            Organiza clientes, rutas, inventario, ventas y empleados
            desde una sola plataforma diseñada para empresas de agua
            embotellada y purificada.
          </p>

          <button className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-sky-700 transition hover:scale-105">
            Crear cuenta gratis
            <ArrowRight size={20} />
          </button>
        </div>
      </Container>
    </section>
  );
}