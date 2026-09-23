import {
  Rocket,
  Zap,
  Sparkles,
  Building2,
  Crown,
} from "lucide-react";
import { Plan } from "./types";

export const plans: Plan[] = [
  {
    name: "Básico Esencial",
    description: "Ideal para pequeños negocios que comienzan a digitalizar sus operaciones.",
    priceMonthly: 14.99,
    priceAnnual: 12.49, // Pagado anualmente $149.90/año (2 meses gratis)
    icon: Rocket,
    limits: {
      users: 1,
      employees: 3,
      clients: 300,
      products: 10,
      routes: 25,
    },
    modules: {
      routes: true,
      inventory: true,
      cash: true,
      purchases: true,
      payroll: false,
      offline: false,
      electronic_invoicing: false,
      priority_support: false,
    },
  },
  {
    name: "Básico Pro",
    description: "Para negocios en crecimiento que requieren un usuario adicional de gestión.",
    priceMonthly: 19.99,
    priceAnnual: 16.65, // Pagado anualmente $199.90/año (2 meses gratis)
    icon: Zap,
    limits: {
      users: 2,
      employees: 5,
      clients: 500,
      products: 10,
      routes: 25,
    },
    modules: {
      routes: true,
      inventory: true,
      cash: true,
      purchases: true,
      payroll: false,
      offline: false,
      electronic_invoicing: false,
      priority_support: false,
    },
  },
  {
    name: "Premium",
    badge: "Más vendido",
    popular: true,
    description: "La mejor opción para distribuidoras con múltiples rutas e inventario activo.",
    priceMonthly: 29.99,
    priceAnnual: 24.99, // Pagado anualmente $299.90/año (2 meses gratis)
    icon: Sparkles,
    limits: {
      users: 4,
      employees: 7,
      clients: 1500,
      products: 20,
      routes: 50,
    },
    modules: {
      routes: true,
      inventory: true,
      cash: true,
      purchases: true,
      payroll: false,
      offline: false,
      electronic_invoicing: false,
      priority_support: true,
    },
  },
  {
    name: "Empresarial",
    description: "Pensado para empresas consolidadas que requieren gestión de nómina.",
    priceMonthly: 49.99,
    priceAnnual: 41.65, // Pagado anualmente $499.90/año (2 meses gratis)
    icon: Building2,
    limits: {
      users: 10,
      employees: 15,
      clients: 3000,
      products: "Ilimitados",
      routes: "Ilimitadas",
    },
    modules: {
      routes: true,
      inventory: true,
      cash: true,
      purchases: true,
      payroll: true,
      offline: false,
      electronic_invoicing: false,
      priority_support: true,
    },
  },
  {
    name: "VIP / Corporativo",
    description: "Máximo rendimiento y capacidad para grandes flotas y distribuidoras.",
    priceMonthly: 99.99,
    priceAnnual: 83.32, // Pagado anualmente $999.90/año (2 meses gratis)
    icon: Crown,
    limits: {
      users: 20,
      employees: 25,
      clients: "Ilimitados",
      products: "Ilimitados",
      routes: "Ilimitadas",
    },
    modules: {
      routes: true,
      inventory: true,
      cash: true,
      purchases: true,
      payroll: true,
      offline: false,
      electronic_invoicing: false,
      priority_support: true,
    },
  },
];