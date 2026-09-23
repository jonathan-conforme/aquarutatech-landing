import React from 'react';
import clsx from "clsx";
import Button, { buttonStyles } from "@/components/ui/Button"; // Ajusta la ruta a tu Button.tsx
import { Check, X } from "lucide-react";
import { Plan } from "./types";

interface Props {
  plan: Plan;
  isAnnual?: boolean;
}

export default function PricingCard({ plan, isAnnual = false }: Props) {
  const Icon = plan.icon;

  // Selecciona el precio correspondiente
  const currentPrice = isAnnual ? plan.priceAnnual : plan.priceMonthly;
  const periodText = isAnnual ? "USD / mes (anual)" : "USD / al mes";

  // --- CONSTRUCCIÓN DEL ENLACE DE WHATSAPP DINÁMICO ---
  const WHATSAPP_NUMBER = "593980659712";
  const planName = plan.name;
  const planPeriod = isAnnual ? "Anual" : "Mensual";

  // Texto personalizado que detalla el plan, período y precio
  const totalAnnualPrice = (plan.priceAnnual * 12).toFixed(2);

  const textMessage = isAnnual
    ? `Hola, me interesa adquirir el *Plan ${plan.name}* en la modalidad *Anual* con el 17% de descuento ($${totalAnnualPrice}/año, equivalente a $${plan.priceAnnual}/mes). Me gustaría recibir información para activarlo.`
    : `Hola, me interesa adquirir el *Plan ${plan.name}* en la modalidad *Mensual* ($${plan.priceMonthly}/mes). Me gustaría recibir información para activarlo.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textMessage)}`;

  return (
    <article
      className={`
        relative
        h-full
        flex
        flex-col
        justify-between
        rounded-[24px]
        border
        bg-white
        p-6
        transition-all
        duration-300
        hover:shadow-xl
        hover:-translate-y-1
        ${plan.popular
          ? "border-blue-600 shadow-md ring-2 ring-blue-600/20 z-10"
          : "border-slate-200"
        }
      `}
    >
      {/* Badge destacado */}
      {plan.badge && (
        <span className="absolute right-4 top-4 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          {plan.badge}
        </span>
      )}

      <div>
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {plan.name}
            </h3>
            <p className="mt-2 text-xs text-slate-500 leading-snug min-h-[36px]">
              {plan.description}
            </p>
          </div>
          {Icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-blue-600">
              <Icon size={20} />
            </div>
          )}
        </div>

        {/* Precio Dinámico */}
        {/* Sección de Precio Dinámico en PricingCard.tsx */}
        <div className="mt-5">
          <div className="flex items-baseline gap-1 text-slate-900">
            <span className="text-4xl font-extrabold tracking-tight">
              ${currentPrice}
            </span>
            <span className="text-xs font-medium text-slate-500">
              USD / mes
            </span>
          </div>

          {/* Aclaratoria del cobro y beneficio cuando la facturación es anual */}
          {isAnnual ? (
            <div className="mt-2 text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100">
              Facturado anualmente a <strong>${(plan.priceAnnual * 12).toFixed(2)} / año</strong>
              <span className="block text-[11px] font-semibold text-green-700 mt-0.5">
                ✓ Pagas 10 meses y obtienes 12 meses de servicio
              </span>
            </div>
          ) : (
            <p className="mt-2 text-xs text-slate-400">
              Facturado mensualmente sin compromiso.
            </p>
          )}
        </div>

        {/* Botón de Acción */}
  <div className="mt-5">
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={clsx(
      buttonStyles.base,
      plan.popular ? buttonStyles.variants.primary : buttonStyles.variants.secondary,
      "w-full text-center" // Ocupa todo el ancho disponible
    )}
  >
    Comprar plan
  </a>
</div>

        {/* Límites Cuantificables */}
        <ul className="mt-6 space-y-3">
          <li className="flex items-center gap-2.5 text-xs text-slate-600">
            <Check size={15} className="text-blue-600 shrink-0" />
            <span>
              {typeof plan.limits.users === "number"
                ? `${plan.limits.users} ${plan.limits.users === 1 ? 'usuario' : 'usuarios'} logueado(s)`
                : plan.limits.users}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-xs text-slate-600">
            <Check size={15} className="text-blue-600 shrink-0" />
            <span>
              {typeof plan.limits.employees === "number" ? `Hasta ${plan.limits.employees} empleados` : plan.limits.employees}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-xs text-slate-600">
            <Check size={15} className="text-blue-600 shrink-0" />
            <span>
              {typeof plan.limits.clients === "number" ? `Hasta ${plan.limits.clients} clientes` : plan.limits.clients}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-xs text-slate-600">
            <Check size={15} className="text-blue-600 shrink-0" />
            <span>
              {typeof plan.limits.routes === "number" ? `Hasta ${plan.limits.routes} rutas por día` : plan.limits.routes}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-xs text-slate-600">
            <Check size={15} className="text-blue-600 shrink-0" />
            <span>
              {typeof plan.limits.products === "number" ? `Hasta ${plan.limits.products} productos` : plan.limits.products}
            </span>
          </li>
        </ul>

        <div className="my-5 h-px bg-slate-100" />

        {/* Disponibilidad de Módulos */}
        <ul className="space-y-2.5">
          <FeatureItem enabled={plan.modules.routes} text="Gestión de rutas" />
          <FeatureItem enabled={plan.modules.inventory} text="Inventario de botellones" />
          <FeatureItem enabled={plan.modules.cash} text="Cierre de caja" />
          <FeatureItem enabled={plan.modules.purchases} text="Módulo de compras" />
          <FeatureItem enabled={plan.modules.payroll} text="Módulo de nómina" />
          <FeatureItem enabled={plan.modules.offline} text="Modo offline" />
          <FeatureItem enabled={plan.modules.electronic_invoicing} text="Facturación electrónica" />
        </ul>
      </div>
    </article>
  );
}

function FeatureItem({ enabled, text }: { enabled: boolean; text: string }) {
  return (
    <li className="flex items-center justify-between text-xs">
      <span className={enabled ? "text-slate-700 font-medium" : "text-slate-400 line-through decoration-slate-200"}>
        {text}
      </span>
      {enabled ? (
        <Check size={15} className="text-blue-600 shrink-0" />
      ) : (
        <X size={15} className="text-slate-300 shrink-0" />
      )}
    </li>
  );
}