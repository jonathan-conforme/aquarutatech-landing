import Badge from "@/components/ui/Badge";
import Button, { buttonStyles } from "@/components/ui/Button";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[var(--color-background)] py-24">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <Badge color="success">
            Prueba gratis durante 15 días · Sin contratos
          </Badge>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-[var(--color-foreground)] md:text-6xl">
           Controla toda tu distribuidora y venta en ruta desde una sola plataforma
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-[var(--color-muted)]">
            Administra clientes, rutas, ventas, inventario, compras,
            empleados y caja con un software diseñado exclusivamente
            para negocios de reparto y distribución.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            {/* CTA Principal -> Enlace a WhatsApp con estilo Primary */}
            <a
              href="https://wa.me/593980659712?text=Hola,%20quiero%20probar%20el%20Software%20AquaRutaTech.%20Me%20gustaría%20recibir%20más%20información."
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                buttonStyles.base,
                buttonStyles.variants.primary,
                "w-full sm:w-auto text-center"
              )}
            >
              Comenzar prueba gratuita
            </a>

            {/* CTA Secundario -> Enlace interno con estilo Secondary */}
            <a
              href="#pricing"
              className={clsx(
                buttonStyles.base,
                buttonStyles.variants.secondary,
                "w-full sm:w-auto text-center"
              )}
            >
              Ver planes
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-[var(--color-muted)]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-sky-300" /> Sin tarjeta de crédito</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-sky-300" /> Configuración rápida</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-sky-300" /> Soporte para Ecuador</span>
          </div>

          <Image
            src="/images/lapto.png"
            alt="Panel del vendedor de AquaRutaTech"
            width={1200}
            height={480}
            quality={100}
            priority
            className="h-auto w-auto"

          />

        </div>
      </Container>
    </section>
  );
}