// Planes de AP Consulting Group. Precios mensual/anual (anual con descuento).
export const plans = [
  {
    name: 'Plan Esencial',
    monthly: 299,
    annual: 2990, // ~2 meses gratis
    featured: false,
    description: 'Ideal para equipos pequeños que dan sus primeros pasos en la formación.',
    features: [
      'Sesión de diagnóstico inicial',
      '1 capacitación al mes',
      'Material didáctico incluido',
      'Certificado de participación',
      'Soporte por correo',
    ],
  },
  {
    name: 'Plan Profesional',
    monthly: 599,
    annual: 5990,
    featured: true,
    description: 'El más elegido por PyMEs que buscan resultados sostenidos.',
    features: [
      'Todo lo del Plan Esencial',
      '3 capacitaciones al mes',
      'Acceso a seminarios exclusivos',
      'Facilitador certificado',
      'Seguimiento post-programa',
      'Soporte prioritario por WhatsApp',
    ],
  },
  {
    name: 'Plan Premium',
    monthly: 999,
    annual: 9990,
    featured: false,
    description: 'Acompañamiento integral para organizaciones en crecimiento.',
    features: [
      'Todo lo del Plan Profesional',
      'Capacitaciones ilimitadas',
      'Consultoría estratégica mensual',
      'Diagnóstico empresarial anual',
      'Mentoría a líderes',
      'Gerente de cuenta dedicado',
    ],
  },
]
