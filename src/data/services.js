// Servicios de AP Consulting Group. Cada servicio tiene su propia página en /servicios/:slug
export const services = [
  {
    slug: 'capacitaciones',
    title: 'Capacitaciones',
    icon: '/assets/group7.svg',
    short: 'Programas de formación a la medida para potenciar las competencias de tu equipo.',
    intro:
      'Diseñamos programas de capacitación in-company alineados con los objetivos de tu organización. Combinamos teoría aplicada, casos reales y dinámicas prácticas para lograr aprendizajes que se traducen en resultados.',
    bullets: [
      'Diagnóstico de necesidades de formación',
      'Contenidos personalizados por área y nivel',
      'Facilitadores con experiencia en la industria',
      'Material didáctico y evaluación de aprendizaje',
      'Certificado de participación para cada asistente',
    ],
    forWho: 'Empresas que quieren desarrollar el talento de sus equipos de forma medible.',
  },
  {
    slug: 'seminarios',
    title: 'Seminarios',
    icon: '/assets/group8.svg',
    short: 'Seminarios y conferencias con expertos sobre los temas que tu sector necesita.',
    intro:
      'Organizamos seminarios presenciales y virtuales con especialistas de primer nivel. Espacios dinámicos para actualizar conocimientos, generar networking e inspirar a tu organización.',
    bullets: [
      'Temáticas de liderazgo, ventas, finanzas y más',
      'Ponentes especializados por industria',
      'Modalidad presencial, virtual o híbrida',
      'Materiales y grabación posterior',
      'Logística y coordinación integral',
    ],
    forWho: 'Organizaciones que buscan actualizar y motivar a sus colaboradores.',
  },
  {
    slug: 'consultoria',
    title: 'Consultoría',
    icon: '/assets/group9.svg',
    short: 'Acompañamiento estratégico para resolver los retos concretos de tu organización.',
    intro:
      'Te ayudamos a tomar mejores decisiones con un enfoque estratégico y orientado a resultados. Analizamos tu situación, definimos un plan de acción y te acompañamos en su ejecución.',
    bullets: [
      'Análisis y diagnóstico organizacional',
      'Definición de estrategia y objetivos',
      'Optimización de procesos y estructura',
      'Indicadores de gestión (KPIs)',
      'Acompañamiento en la implementación',
    ],
    forWho: 'Empresas que enfrentan un reto específico y necesitan una mirada experta.',
  },
  {
    slug: 'talleres',
    title: 'Talleres Prácticos',
    icon: '/assets/group10.svg',
    short: 'Talleres dinámicos enfocados en habilidades aplicables de inmediato.',
    intro:
      'Sesiones cortas e intensivas, 100% prácticas, para desarrollar habilidades específicas en tu equipo. Aprender haciendo, con ejercicios y retroalimentación inmediata.',
    bullets: [
      'Formato práctico y participativo',
      'Grupos reducidos para mayor impacto',
      'Ejercicios sobre casos reales',
      'Herramientas listas para aplicar',
      'Plan de acción al finalizar',
    ],
    forWho: 'Equipos que necesitan resultados rápidos en una habilidad concreta.',
  },
  {
    slug: 'diagnostico',
    title: 'Diagnóstico Empresarial',
    icon: '/assets/group11.svg',
    short: 'Evaluamos tu situación actual e identificamos oportunidades de mejora.',
    intro:
      'Una evaluación integral de tu organización para detectar fortalezas, brechas y oportunidades. El punto de partida ideal antes de invertir en formación o consultoría.',
    bullets: [
      'Evaluación de procesos y capacidades',
      'Análisis de clima y cultura organizacional',
      'Identificación de brechas de competencias',
      'Informe ejecutivo con hallazgos',
      'Hoja de ruta de mejora priorizada',
    ],
    forWho: 'Organizaciones que quieren saber dónde están antes de decidir hacia dónde ir.',
  },
  {
    slug: 'acompanamiento',
    title: 'Acompañamiento',
    icon: '/assets/group12.svg',
    short: 'Te acompañamos en la implementación para asegurar resultados sostenibles.',
    intro:
      'No te dejamos solo después del diagnóstico o la capacitación. Te acompañamos en el día a día para asegurar que los cambios se mantengan y los resultados perduren.',
    bullets: [
      'Sesiones de seguimiento periódicas',
      'Mentoría a líderes y equipos',
      'Medición de avances y resultados',
      'Ajustes sobre la marcha',
      'Soporte continuo por WhatsApp y correo',
    ],
    forWho: 'Empresas que quieren garantizar que los cambios se conviertan en hábitos.',
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
