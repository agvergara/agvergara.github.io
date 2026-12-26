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
  role: t('Senior Software Engineer at Reveni', 'Senior Software Engineer en Reveni'),
  lead: t(
    'Backend and AI engineer. I turn non-deterministic models into software you can rely on.',
    'Ingeniero backend y de IA. Convierto modelos no deterministas en software del que te puedes fiar.',
  ),
  description: t(
    'Backend and AI engineer in Madrid. Python, Kotlin, TypeScript and AWS. Previously Staff Engineer at Eventbrite.',
    'Ingeniero backend y de IA en Madrid. Python, Kotlin, TypeScript y AWS. Antes, Staff Engineer en Eventbrite.',
  ),
  place: t('Madrid, Spain', 'Madrid, España'),
};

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
      t('Backend and AI engineering at a fintech for online shop returns.', 'Backend e IA en una fintech de devoluciones para tiendas online.'),
      t(
        'Code review guardrails in Soporti, Reveni’s open source AI assistant: Jev, a judge model with a confidence threshold, answers risk questions about each pull request and clears the low-risk ones.',
        'Guardrails para la revisión de código en Soporti, el asistente de IA open source de Reveni: Jev, un modelo juez con umbral de confianza, contesta preguntas de riesgo sobre cada PR y da el visto bueno a las que no tienen peligro.',
      ),
      t(
        'So much for the review bottleneck: as of 26 December 2026, two weeks after going live, they approve close to 50% of backend pull requests. The first approval has gone from around 20 hours to under 1.',
        'Adiós al cuello de botella de las revisiones: a 26 de diciembre de 2026, a las dos semanas de activarlos, aprueban cerca del 50 % de las PR de backend. La primera aprobación ha pasado de unas 20 horas a menos de 1.',
      ),
      t(
        'Spec-driven development with Claude Code: subagents that plan, code, test and review in parallel, with quality gates and a human in the loop.',
        'Desarrollo spec-driven con Claude Code: subagentes que planifican, programan, prueban y revisan en paralelo, con quality gates y human in the loop.',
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
    points: [
      t(
        'Tech lead on large projects across teams: technical design, delivery and talking to everyone involved.',
        'Tech lead de proyectos grandes entre equipos: diseño técnico, entrega y hablar con todas las partes.',
      ),
      t(
        'Led the rebuild of a deprecated feature for organisers as an independent service, and carried it through to React and Android.',
        'Lideré la reconstrucción de una función obsoleta para organizadores como servicio independiente, y la llevé hasta React y Android.',
      ),
      t(
        'Took the services I owned through two company-wide stack changes: Python to Kotlin, then Kotlin to TypeScript.',
        'Llevé mis servicios por dos cambios de lenguaje de toda la empresa: de Python a Kotlin y de Kotlin a TypeScript.',
      ),
      t(
        'Infrastructure as code with AWS CDK, a move from PySOA to gRPC, and Redis from our own servers to ElastiCache.',
        'Infraestructura como código con AWS CDK, paso de PySOA a gRPC, y Redis de servidores propios a ElastiCache.',
      ),
      t(
        'Dashboards and alerts in Datadog and CloudWatch, and my share of on-call nights.',
        'Paneles y alertas en Datadog y CloudWatch, y mis noches de guardia.',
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
  },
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
    name: 'BikeBot',
    code: 'https://github.com/agvergara/BikeBot',
    stack: 'TypeScript, AWS CDK, DynamoDB',
    text: t(
      'I wanted a 125 and had no wish to check the listings every day. This does it every eight hours and tells me on Telegram.',
      'Quería una 125 y no me apetecía mirar los anuncios cada día. Esto los mira cada ocho horas y me avisa por Telegram.',
    ),
  },
  {
    name: 'FlatScraper',
    code: 'https://github.com/agvergara/FlatScraper',
    stack: 'Python, AWS Lambda',
    text: t('The same idea back in 2023, but to find a flat.', 'La misma idea, en 2023, pero para encontrar piso.'),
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
  [t('AI models', 'Modelos de IA'), 'Claude, ChatGPT, Gemini'],
  [
    t('Agents', 'Agentes'),
    t(
      'Claude Code (skills, hooks, subagents), building MCP servers, LangGraph, OpenAI Agents SDK, PydanticAI',
      'Claude Code (skills, hooks, subagentes), desarrollo de servidores MCP, LangGraph, OpenAI Agents SDK, PydanticAI',
    ),
  ],
  [t('Evals and guardrails', 'Evals y guardrails'), 'Jev, LLM as a judge'],
  [t('Cloud', 'Nube'), 'AWS, CDK, Lambda, ElastiCache, Docker'],
  [t('Keeping it up', 'Que no se caiga'), t('Datadog, CloudWatch, Splunk, Sentry, and Langfuse for LLMs', 'Datadog, CloudWatch, Splunk, Sentry y Langfuse para los LLM')],
  [t('Front and mobile', 'Front y móvil'), 'React, Jetpack Compose'],
  [t('Machine learning', 'Machine learning'), 'Keras, TensorFlow'],
];

export const studies = [
  [t('2026', '2026'), t('AWS Certified Solutions Architect, Associate', 'AWS Certified Solutions Architect, Associate'), 'Amazon Web Services'],
  [t('2019', '2019'), t('Postgraduate course in soft skills', 'Posgrado en habilidades interpersonales'), 'Universidad Francisco de Vitoria'],
  [t('2019', '2019'), t('Deep Learning Specialization', 'Especialización en deep learning'), 'Coursera'],
  [t('2019', '2019'), t('MongoDB Basics and Data Modeling', 'MongoDB: fundamentos y modelado de datos'), 'MongoDB University'],
  [
    t('2012 to 2018', '2012 a 2018'),
    t('BSc in Telecommunications Systems Engineering', 'Grado en Ingeniería en Sistemas de Telecomunicación'),
    'Universidad Rey Juan Carlos',
  ],
];

export const languages = [
  [t('Spanish', 'Español'), t('native', 'nativo')],
  [t('English', 'Inglés'), t('professional', 'profesional')],
];

export const ui = {
  sections: {
    about: t('About me', 'Sobre mí'),
    work: t('Experience', 'Experiencia'),
    projects: t('Projects', 'Proyectos'),
    skills: t('What I use', 'Con qué trabajo'),
    studies: t('Education', 'Formación'),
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
        'The best way to reach me is [LinkedIn](https://www.linkedin.com/in/antoniogvergara/). Send me a message there, in Spanish or in English, and tell me what it is about in the first line.',
        'Lo mejor es escribirme por [LinkedIn](https://www.linkedin.com/in/antoniogvergara/). Mándame un mensaje, en español o en inglés, y cuéntame en la primera línea de qué va.',
      ),
      t(
        'If it is about one of my projects, such as a bug, an idea or a question about how something works, open an issue in its repository on [GitHub](https://github.com/agvergara). That way the answer helps the next person too.',
        'Si es sobre uno de mis proyectos, como un fallo, una idea o una duda de cómo funciona algo, abre una incidencia en su repositorio de [GitHub](https://github.com/agvergara). Así la respuesta le sirve también a quien venga después.',
      ),
      t(
        'I live in Madrid, so I answer on Central European Time. There is no form here and no email address on purpose: both fill up with spam, and the two places above already work.',
        'Vivo en Madrid, así que contesto en horario peninsular. Aquí no hay formulario ni correo a propósito: los dos se llenan de spam, y los dos sitios de arriba ya funcionan.',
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
