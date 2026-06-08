// Artículos / recursos. Cada uno tiene su página en /recursos/:slug
export const posts = [
  {
    slug: 'plan-de-capacitacion-efectivo',
    title: 'Claves para diseñar un plan de capacitación efectivo',
    date: '07 Jun 2026',
    category: 'Capacitación',
    image: '/assets/authorblog1.png',
    excerpt:
      'Un buen plan de capacitación no es una lista de cursos: es una estrategia alineada con los objetivos del negocio. Te contamos cómo construirlo paso a paso.',
    body: [
      'Capacitar a un equipo sin un plan claro es como entrenar sin meta: se invierte tiempo y dinero, pero los resultados rara vez llegan. Un plan de capacitación efectivo parte siempre de los objetivos del negocio y de un diagnóstico honesto de las brechas de competencias.',
      'El primer paso es identificar qué habilidades necesita tu equipo para alcanzar las metas de la organización. Esto se logra con entrevistas, encuestas y evaluaciones de desempeño. Con esa información se priorizan los temas que generan mayor impacto.',
      'Luego se define el formato: capacitaciones in-company, talleres prácticos, seminarios o una combinación. Cada formato tiene su lugar según el objetivo, el nivel del equipo y el tiempo disponible.',
      'Finalmente, todo plan debe incluir indicadores. Medir el aprendizaje y, sobre todo, su aplicación en el puesto de trabajo es lo que separa una capacitación memorable de un gasto olvidado. En AP Consulting Group acompañamos a las empresas en cada una de estas etapas.',
    ],
  },
  {
    slug: 'senales-necesitas-consultoria',
    title: '5 señales de que tu empresa necesita consultoría',
    date: '02 Jun 2026',
    category: 'Consultoría',
    image: '/assets/authorblog2.png',
    excerpt:
      '¿Cómo saber si es momento de buscar ayuda externa? Estas son las señales más comunes que vemos en las organizaciones antes de un proceso de consultoría.',
    body: [
      'Muchas empresas conviven durante años con problemas que frenan su crecimiento sin identificar la causa. Una mirada externa y experta suele revelar en semanas lo que internamente costaba ver. Estas son cinco señales claras.',
      '1) Los resultados se estancaron a pesar del esfuerzo. 2) Los procesos dependen de personas y no de sistemas. 3) Hay reprocesos y fricción constante entre áreas. 4) Las decisiones se toman por intuición y no por datos. 5) El equipo está desmotivado o con alta rotación.',
      'Si reconoces dos o más de estas señales, probablemente sea momento de un diagnóstico. La consultoría no es un lujo de grandes corporaciones: es una inversión que ordena, prioriza y acelera resultados.',
      'En AP Consulting Group comenzamos siempre con un diagnóstico para entender tu situación real antes de proponer cualquier solución.',
    ],
  },
  {
    slug: 'medir-impacto-seminario',
    title: 'Cómo medir el impacto de un seminario corporativo',
    date: '28 May 2026',
    category: 'Seminarios',
    image: '/assets/authorblog3.png',
    excerpt:
      'Organizar un seminario es solo la mitad del trabajo. La otra mitad es demostrar que valió la pena. Te mostramos cómo medir su retorno.',
    body: [
      'Un seminario bien ejecutado genera energía, conocimiento y conexión. Pero para justificar la inversión es necesario medir su impacto más allá de la satisfacción del momento.',
      'El modelo más usado evalúa cuatro niveles: la reacción de los participantes, el aprendizaje adquirido, el cambio de comportamiento en el trabajo y, finalmente, los resultados de negocio. Cada nivel requiere instrumentos distintos.',
      'Encuestas inmediatas, evaluaciones de conocimiento, observación en el puesto y seguimiento de indicadores a 60 y 90 días permiten construir una imagen completa del retorno.',
      'Diseñar el seminario pensando desde el inicio en cómo se va a medir es la mejor garantía de que tendrá impacto real. Así trabajamos cada evento en AP Consulting Group.',
    ],
  },
  {
    slug: 'liderazgo-equipos-alto-rendimiento',
    title: 'Liderazgo: el factor que define a los equipos de alto rendimiento',
    date: '20 May 2026',
    category: 'Liderazgo',
    image: '/assets/authorblog4.png',
    excerpt:
      'La diferencia entre un equipo promedio y uno extraordinario casi siempre está en su liderazgo. Exploramos qué hábitos marcan la diferencia.',
    body: [
      'Los equipos de alto rendimiento no nacen, se construyen. Y en el centro de esa construcción siempre hay un líder que sabe inspirar, ordenar y desarrollar a su gente.',
      'El liderazgo efectivo combina claridad de objetivos, comunicación honesta y la capacidad de dar retroalimentación que ayude a crecer. No se trata de mandar, sino de habilitar el potencial de cada persona.',
      'Desarrollar estas habilidades es posible con la formación adecuada. Programas de liderazgo, mentoría y acompañamiento transforman a buenos profesionales en grandes líderes.',
      'En AP Consulting Group ayudamos a las organizaciones a formar líderes capaces de sostener el crecimiento en el tiempo.',
    ],
  },
]

export const getPost = (slug) => posts.find((p) => p.slug === slug)
