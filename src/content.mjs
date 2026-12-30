// Todo lo que se lee en la página. Cada texto, en inglés y en español.
const t = (en, es) => ({ en, es });

export const site = 'https://agvergara.github.io';
export const updated = '2026-12-26';
export const name = 'Antonio Gómez Vergara';
export const links = {
  github: 'https://github.com/agvergara',
  linkedin: 'https://www.linkedin.com/in/antoniogvergara/',
};

export const intro = {
  role: t(
    'Senior Software Engineer at Reveni. Previously Staff Engineer at Eventbrite.',
    'Senior Software Engineer en Reveni. Antes, Staff Engineer en Eventbrite.',
  ),
  lead: t(
    'Backend and AI engineer. I put AI agents into production, with the guardrails and traces that make them safe to trust.',
    'Ingeniero backend y de IA. Llevo agentes de IA a producción, con los guardrails y las trazas que hacen falta para fiarse de ellos.',
  ),
  description: t(
    'Backend and AI engineer in Madrid. Python, Kotlin, TypeScript and AWS. Previously Staff Engineer at Eventbrite.',
    'Ingeniero backend y de IA en Madrid. Python, Kotlin, TypeScript y AWS. Antes, Staff Engineer en Eventbrite.',
  ),
  place: t('Madrid, Spain', 'Madrid, España'),
};

export const figures = [
  {
    job: 'reveni',
    value: t('~50%', '~50 %'),
    text: t(
      'of backend pull requests approved by the guardrails I built at Reveni',
      'de las PR de backend las aprueban los guardrails que construí en Reveni',
    ),
  },
  { job: 'reveni', value: t('20 h → <1 h', '20 h → <1 h'), text: t('to the first approval', 'hasta la primera aprobación') },
  {
    job: 'eventbrite',
    value: t('5 teams', '5 equipos'),
    text: t('in the seven-month rebuild I led at Eventbrite', 'en la reconstrucción de siete meses que lideré en Eventbrite'),
  },
];

export const aboutHome = [
  t(
    'I trained as a telecommunications engineer and started out writing software for testing satellites. Machine learning got in through curiosity and never left.',
    'Soy ingeniero de telecomunicación y empecé haciendo software para probar satélites. El machine learning entró por curiosidad y ya no se fue.',
  ),
  t(
    'These days the model is the easy part. What hooks me is the harness around it: just enough context, tools with scoped permissions and evals that catch regressions. That is where an agent stops being a demo.',
    'Hoy el modelo es la parte fácil. Lo que me engancha es el harness que lleva alrededor: el contexto justo, tools con permisos acotados y evals que cazan regresiones. Ahí es donde un agente deja de ser una demo.',
  ),
];

export const about = [
  t(
    'I build backend services and the AWS infrastructure under them. At Eventbrite I went from Software Engineer I to Staff in four years, leading projects across teams from the first vague problem to the rollout. Since October 2026 I work on backend and AI at Reveni.',
    'Hago servicios de backend y la infraestructura de AWS que llevan debajo. En Eventbrite pasé de Software Engineer I a Staff en cuatro años, llevando proyectos entre equipos desde el primer problema difuso hasta que salían a producción. Desde octubre de 2026 trabajo en backend e IA en Reveni.',
  ),
  t(
    'I trained as a telecommunications engineer, so I started out in networks and in software for testing satellites. Machine learning got in through curiosity and never left.',
    'Soy ingeniero de telecomunicación, así que empecé entre redes y software para probar satélites. El machine learning entró por curiosidad y ya no se fue.',
  ),
  t(
    'These days the model is the easy part. What hooks me is the harness around it: just enough context, tools with scoped permissions, evals that catch regressions and traces that explain why something failed. That is where an agent stops being a demo.',
    'Hoy el modelo es la parte fácil. Lo que me engancha es el harness que lleva alrededor: el contexto justo, tools con permisos acotados, evals que cazan regresiones y trazas que explican por qué algo ha fallado. Ahí es donde un agente deja de ser una demo.',
  ),
];

export const outside = [
  t(
    'I have a big board game collection and I play D&D, so my career had to be a map. That is also where Dungeon Soundboard comes from. The hunt for a motorbike ended up as BikeBot. Most of my side projects start like that: something annoys me or makes me curious, and I would rather automate it than do it by hand.',
    'Tengo una colección grande de juegos de mesa y juego a D&D, así que mi carrera tenía que ser un mapa. De ahí sale también Dungeon Soundboard. La búsqueda de una moto acabó siendo BikeBot. Casi todos mis proyectos empiezan así: algo me molesta o me da curiosidad, y prefiero automatizarlo a hacerlo a mano.',
  ),
];

export const jobs = [
  {
    id: 'reveni',
    company: 'Reveni',
    role: t('Senior Software Engineer', 'Senior Software Engineer'),
    dates: t('Oct 2026 to now', 'Oct 2026, hasta hoy'),
    points: [
      t(
        'The guardrails I built approve close to 50% of backend pull requests, and the first approval has gone from around 20 hours to under 1. Measured on 26 December 2026, with their first two weeks of data.',
        'Los guardrails que construí aprueban cerca del 50 % de las PR de backend, y la primera aprobación ha pasado de unas 20 horas a menos de 1. Medido el 26 de diciembre de 2026, con sus dos primeras semanas de datos.',
      ),
      t(
        'I built [the auto-approval of pull requests](https://github.com/reveni-io/soporti/pull/282) in Soporti, Reveni’s open source AI assistant. Jev, a model by TypeSafe, answers the risk questions about each change. If it is not confident enough, there is no approval.',
        'Construí [la autoaprobación de PR](https://github.com/reveni-io/soporti/pull/282) en Soporti, el asistente de IA open source de Reveni. Las preguntas de riesgo sobre cada cambio las contesta Jev, un modelo de TypeSafe. Si no lo tiene lo bastante claro, no se aprueba.',
      ),
      t(
        'Spec-driven development with Claude Code: first the spec, then the agents write and test the code, and I get the last word.',
        'Spec-driven development con Claude Code: primero la spec, luego los agentes programan y prueban, y la última palabra es mía.',
      ),
      t(
        'All of it at a fintech that handles returns for online shops.',
        'Todo esto, en una fintech de devoluciones para tiendas online.',
      ),
    ],
    link: ['https://github.com/reveni-io/soporti', t('See Soporti on GitHub', 'Ver Soporti en GitHub')],
  },
  {
    id: 'eventbrite',
    company: 'Eventbrite',
    role: t('Software Engineer I to Staff Software Engineer', 'De Software Engineer I a Staff Software Engineer'),
    dates: t('2020 to 2026', '2020 a 2026'),
    steps: [
      [2020, 'Engineer I'],
      [2021, 'Engineer II'],
      [2022, 'Senior'],
      [2024, 'Staff'],
    ],
    end: 2026,
    points: [
      t(
        'Led the rebuild of Guestlists, the feature organisers use to invite people to their events, from deprecated code to an independent service. Seven months, coordinating the work across five teams, from the backend to React and Android.',
        'Lideré la reconstrucción de Guestlists, la función con la que los organizadores invitan a gente a sus eventos: de código obsoleto a servicio independiente. Siete meses coordinando el trabajo entre cinco equipos, desde el backend hasta React y Android.',
      ),
      t(
        'Tech lead on projects across teams: I took them from a vague problem to a technical design, and from there to production.',
        'Tech lead de proyectos entre equipos: los llevé de un problema difuso a un diseño técnico, y de ahí a producción.',
      ),
      t(
        'Mentored two engineers on the mobile team, and both were promoted.',
        'Fui mentor de dos ingenieros del equipo de mobile, y los dos ascendieron.',
      ),
      t(
        'Owned four services and worked through two company-wide language changes: Python to Kotlin, then Kotlin to TypeScript.',
        'Llevé cuatro servicios y viví dos cambios de lenguaje de toda la empresa: de Python a Kotlin y de Kotlin a TypeScript.',
      ),
      t(
        'Modernised what was underneath and kept it running: AWS CDK, PySOA to gRPC, Redis from our own servers to ElastiCache, alerts in Datadog and CloudWatch, and my share of on-call nights.',
        'Modernicé lo que había debajo y lo mantuve en marcha: AWS CDK, de PySOA a gRPC, Redis de servidores propios a ElastiCache, alertas en Datadog y CloudWatch, y mis noches de guardia.',
      ),
    ],
  },
  {
    id: 'deloitte',
    company: 'Deloitte',
    role: t('Data Analyst', 'Analista de datos'),
    dates: t('Sep 2019 to Jan 2020', 'Sep 2019 a ene 2020'),
    points: [
      t(
        'Large volumes of data in SQL and SAP R/3, and internal tools in Python to process them.',
        'Grandes volúmenes de datos en SQL y SAP R/3, y herramientas internas en Python para procesarlos.',
      ),
    ],
  },
  {
    id: 'thales',
    company: 'Thales Alenia Space',
    role: t('Software Developer, Test Means', 'Desarrollador de software, medios de prueba'),
    dates: t('Sep 2018 to Sep 2019', 'Sep 2018 a sep 2019'),
    points: [
      t(
        'Software for the department that tests space hardware.',
        'Software para el departamento que prueba el hardware espacial.',
      ),
      t(
        'Mentor in the European Space Agency’s Summer of Code in Space 2019: neural networks that help predict test results, portable enough to run on an Intel VPU.',
        'Mentor en el Summer of Code in Space 2019 de la Agencia Espacial Europea: redes neuronales que ayudan a predecir resultados de pruebas, portables hasta funcionar en una VPU de Intel.',
      ),
    ],
    link: ['https://github.com/ThalesAleniaSpace/SOCIS', t('See the SOCIS repository', 'Ver el repositorio de SOCIS')],
  },
  {
    id: 'telefonica',
    company: 'Telefónica I+D',
    role: t('SDN Developer, internship', 'Desarrollador SDN, en prácticas'),
    dates: t('May to Sep 2017', 'May a sep 2017'),
    points: [
      t(
        'Software-defined networks with Netphony and the Transport API. I added the piece that sends quantum encryption parameters between nodes.',
        'Redes definidas por software con Netphony y la Transport API. Añadí la parte que envía entre nodos los parámetros de cifrado cuántico.',
      ),
    ],
  },
];

export const projects = [
  {
    name: 'Rodada',
    url: 'https://somosrodada.github.io',
    stack: 'TypeScript, React, MapLibre, Supabase',
    text: t(
      'Group rides, by motorbike or by car. You pick a route, share the link and see everyone on the same map. Voice and the phone apps are on their way.',
      'Rutas en grupo, en moto o en coche. Eliges una ruta, pasas el enlace y os veis todos en el mismo mapa. La voz y las apps para el móvil están en camino.',
    ),
    decision: t(
      'The routes in the catalogue are worked out beforehand on my computer and stored with their turns, so opening one never waits for a routing server.',
      'Las rutas del catálogo se calculan antes en mi ordenador y se guardan con sus giros, así que abrir una no espera a ningún servidor de rutas.',
    ),
  },
  {
    name: 'Affordo',
    url: 'https://affordo-delta.vercel.app',
    code: 'https://github.com/agvergara/affordo',
    stack: 'TypeScript',
    text: t(
      'Can I afford this? And if not, when? It turns a price into hours of your own working life, and nothing you type leaves the browser.',
      '¿Me lo puedo permitir? Y si no, ¿cuándo? Convierte un precio en horas de tu propio trabajo, y nada de lo que escribes sale del navegador.',
    ),
    decision: t(
      'The maths lives in a TypeScript engine that never imports React, so I can test it with no screen involved.',
      'Las cuentas viven en un motor de TypeScript que nunca importa React, así que se prueban sin pantalla de por medio.',
    ),
  },
  {
    name: 'BikeBot',
    code: 'https://github.com/agvergara/BikeBot',
    stack: 'TypeScript, AWS CDK, DynamoDB',
    text: t(
      'I wanted a 125 and had no wish to check the listings every day. This does it every eight hours and tells me on Telegram.',
      'Quería una 125 y no me apetecía mirar los anuncios cada día. Esto los mira cada ocho horas y me avisa por Telegram.',
    ),
    decision: t(
      'It only saves, and only speaks up, when a bike is new or its price has changed.',
      'Solo guarda, y solo avisa, si la moto es nueva o ha cambiado de precio.',
    ),
  },
];

export const moreProjects = [
  {
    name: 'Dungeon Soundboard',
    code: 'https://github.com/agvergara/DungeonSoundboard',
    stack: 'Kotlin, Jetpack Compose',
    text: t(
      'Sword clashes, dragon roars and tavern chatter for D&D nights, one tap away on Android.',
      'Espadazos, rugidos de dragón y ruido de taberna para las partidas de D&D, a un toque en Android.',
    ),
  },
  {
    name: 'FlatScraper',
    code: 'https://github.com/agvergara/FlatScraper',
    stack: 'Python, AWS Lambda',
    text: t('The idea behind BikeBot, but back in 2023 and to find a flat.', 'La idea de BikeBot, pero en 2023 y para encontrar piso.'),
  },
  {
    name: 'RNN Text Generator',
    code: 'https://github.com/agvergara/RNN_Text_Generator',
    stack: 'Python, Keras',
    text: t(
      'Two recurrent networks that write. One learnt from the Bible, the other from reggaeton lyrics.',
      'Dos redes recurrentes que escriben. Una aprendió de la Biblia y la otra, de letras de reguetón.',
    ),
  },
];

export const skills = [
  [t('Languages', 'Lenguajes'), 'Python, Kotlin, TypeScript, SQL'],
  [t('Backend', 'Backend'), 'Django, Node.js, gRPC, Redis, PostgreSQL, MySQL, DynamoDB'],
  [
    t('Agents', 'Agentes'),
    t(
      'Claude Code (skills, hooks, subagents), building MCP servers, LangGraph, OpenAI Agents SDK, PydanticAI',
      'Claude Code (skills, hooks, subagentes), desarrollo de servidores MCP, LangGraph, OpenAI Agents SDK, PydanticAI',
    ),
  ],
  [t('Evals and guardrails', 'Evals y guardrails'), 'Jev (TypeSafe), LLM as a judge'],
  [t('AI models', 'Modelos de IA'), 'Claude, ChatGPT, Gemini'],
  [t('Cloud', 'Nube'), 'AWS, CDK, Lambda, ElastiCache, Docker'],
  [t('Keeping it up', 'Que no se caiga'), t('Datadog, CloudWatch, Splunk, Sentry, and Langfuse for LLMs', 'Datadog, CloudWatch, Splunk, Sentry y Langfuse para los LLM')],
  [t('Front and mobile', 'Front y móvil'), 'React, Jetpack Compose'],
  [t('Machine learning', 'Machine learning'), 'Keras, TensorFlow'],
];

export const studies = [
  [t('2026', '2026'), t('AWS Certified Solutions Architect, Associate', 'AWS Certified Solutions Architect, Associate'), 'Amazon Web Services'],
  [t('2019', '2019'), t('Deep Learning Specialization', 'Especialización en deep learning'), 'Coursera'],
  [
    t('2012 to 2018', '2012 a 2018'),
    t('BSc in Telecommunications Systems Engineering', 'Grado en Ingeniería en Sistemas de Telecomunicación'),
    'Universidad Rey Juan Carlos',
    'urjc',
  ],
];

export const languages = t('Spanish (native) and English (professional)', 'Español (nativo) e inglés (profesional)');

export const ui = {
  sections: {
    about: t('About me', 'Sobre mí'),
    work: t('Experience', 'Experiencia'),
    projects: t('Projects', 'Proyectos'),
    skills: t('What I use', 'Con qué trabajo'),
    more: t('More projects', 'Más proyectos'),
    studies: t('Education and languages', 'Formación e idiomas'),
    languages: t('Languages', 'Idiomas'),
    outside: t('Outside work', 'Fuera del trabajo'),
  },
  map: t('Where I have been, in order. Pick a stop to read about it.', 'Por dónde he pasado, en orden. Elige una parada para leer sobre ella.'),
  mapLabel: t('My career as a map', 'Mi carrera como un mapa'),
  mapAlt: t(
    'Pixel art map. A road goes past a university, a radio mast, a satellite, an office tower and a concert stage, and ends at a shop with parcels at the door and a motorbike.',
    'Mapa en pixel art. Un camino pasa por una universidad, una antena, un satélite, una torre de oficinas y un escenario, y acaba en una tienda con paquetes en la puerta y una moto.',
  ),
  skip: t('Skip to content', 'Saltar al contenido'),
  open: t('Open the app', 'Abrir la app'),
  code: t('Source code', 'Código'),
  write: t('Message me on LinkedIn', 'Escríbeme por LinkedIn'),
  other: t('Español', 'English'),
  home: t('Home', 'Inicio'),
  dark: t('Dark mode', 'Modo oscuro'),
  back: t('Back to the map', 'Volver al mapa'),
  markdown: t('This page in Markdown', 'Esta página en Markdown'),
};

export const pages = {
  about: {
    title: t('About', 'Sobre mí'),
    body: [
      ...about,
      ...outside,
    ],
  },
  contact: {
    title: t('Contact', 'Contacto'),
    body: [
      t(
        'I like talking about backend, AI platforms and agents in production. If you are into any of that too, tell me about it, in English or in Spanish.',
        'Me gusta hablar de backend, de plataformas de IA y de agentes en producción. Si tú también andas con algo de eso, cuéntamelo, en español o en inglés.',
      ),
      t(
        '[Message me on LinkedIn](https://www.linkedin.com/in/antoniogvergara/)',
        '[Escríbeme por LinkedIn](https://www.linkedin.com/in/antoniogvergara/)',
      ),
      t(
        'I answer on Madrid time. If you have found a bug in one of my projects or have an idea for it, open an issue in its repository on [GitHub](https://github.com/agvergara).',
        'Contesto en horario de Madrid. Si has encontrado un fallo en uno de mis proyectos o tienes una idea, abre una issue en su repositorio de [GitHub](https://github.com/agvergara).',
      ),
    ],
  },
  privacy: {
    title: t('Privacy', 'Privacidad'),
    body: [
      t(
        'This site collects nothing about you. It has no cookies, no analytics, no ads, no forms and no accounts. The font and every image are served from this same address, so opening a page does not tell any other company that you were here. If you switch between day and night, your browser remembers it on your device and nobody else sees it.',
        'Esta web no recoge nada sobre ti. No tiene cookies, analítica, anuncios, formularios ni cuentas. La letra y todas las imágenes salen de esta misma dirección, así que abrir una página no le cuenta a ninguna otra empresa que has estado aquí. Si cambias entre día y noche, tu navegador lo recuerda en tu dispositivo y no lo ve nadie más.',
      ),
      t(
        'It is hosted on GitHub Pages. Like any web server, GitHub receives your IP address when you load a page and may keep it for a while for security reasons. I have no access to those records. You can read how they treat them in the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
        'Está alojada en GitHub Pages. Como cualquier servidor web, GitHub recibe tu dirección IP al cargar una página y puede guardarla un tiempo por seguridad. Yo no tengo acceso a esos registros. Cómo los tratan está en la [declaración de privacidad de GitHub](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement).',
      ),
      t(
        'The links to LinkedIn, GitHub and my projects take you to other sites, with their own rules.',
        'Los enlaces a LinkedIn, a GitHub y a mis proyectos te llevan a otros sitios, con sus propias normas.',
      ),
    ],
  },
};
