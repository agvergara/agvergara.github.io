---
title: "Antonio Gómez Vergara | Senior Backend & AI Engineer"
description: "Ingeniero backend y de IA en Madrid. Python, Kotlin, TypeScript y AWS. Antes, Staff Engineer en Eventbrite."
url: https://agvergara.github.io/es/
lang: es
updated: 2026-12-26
---

# Antonio Gómez Vergara

Senior Software Engineer en Reveni. Antes, Staff Engineer en Eventbrite. Madrid, España.

Ingeniero backend y de IA. Llevo agentes de IA a producción, con los guardrails y las trazas que hacen falta para fiarse de ellos.

- **~50 %** de las PR de backend las aprueban los guardrails que construí en Reveni
- **20 h → <1 h** hasta la primera aprobación
- **5 equipos** en la reconstrucción de siete meses que lideré en Eventbrite

[Escríbeme por LinkedIn](https://www.linkedin.com/in/antoniogvergara/) · [GitHub](https://github.com/agvergara)

## Sobre mí

Soy ingeniero de telecomunicación y empecé haciendo software para probar satélites. El machine learning entró por curiosidad y ya no se fue.

Hoy el modelo es la parte fácil. Lo que me engancha es el harness que lleva alrededor: el contexto justo, tools con permisos acotados y evals que cazan regresiones. Ahí es donde un agente deja de ser una demo.

## Experiencia

### Reveni

Senior Software Engineer. Oct 2026, hasta hoy.

- Los guardrails que construí aprueban cerca del 50 % de las PR de backend, y la primera aprobación ha pasado de unas 20 horas a menos de 1. Medido el 26 de diciembre de 2026, con sus dos primeras semanas de datos.
- Construí [la autoaprobación de PR](https://github.com/reveni-io/soporti/pull/282) en Soporti, el asistente de IA open source de Reveni. Las preguntas de riesgo sobre cada cambio las contesta Jev, un modelo de TypeSafe. Si no lo tiene lo bastante claro, no se aprueba.
- Spec-driven development con Claude Code: primero la spec, luego los agentes programan y prueban, y la última palabra es mía.
- Todo esto, en una fintech de devoluciones para tiendas online.
- [Ver Soporti en GitHub](https://github.com/reveni-io/soporti)

### Eventbrite

De Software Engineer I a Staff Software Engineer. 2020 a 2026.

- Engineer I (2020), Engineer II (2021), Senior (2022), Staff (2024)
- Lideré la reconstrucción de Guestlists, la función con la que los organizadores invitan a gente a sus eventos: de código obsoleto a servicio independiente. Siete meses coordinando el trabajo entre cinco equipos, desde el backend hasta React y Android.
- Tech lead de proyectos entre equipos: los llevé de un problema difuso a un diseño técnico, y de ahí a producción.
- Fui mentor de dos ingenieros del equipo de mobile, y los dos ascendieron.
- Llevé cuatro servicios y viví dos cambios de lenguaje de toda la empresa: de Python a Kotlin y de Kotlin a TypeScript.
- Modernicé lo que había debajo y lo mantuve en marcha: AWS CDK, de PySOA a gRPC, Redis de servidores propios a ElastiCache, alertas en Datadog y CloudWatch, y mis noches de guardia.

### Deloitte

Analista de datos. Sep 2019 a ene 2020.

- Grandes volúmenes de datos en SQL y SAP R/3, y herramientas internas en Python para procesarlos.

### Thales Alenia Space

Desarrollador de software, medios de prueba. Sep 2018 a sep 2019.

- Software para el departamento que prueba el hardware espacial.
- Mentor en el Summer of Code in Space 2019 de la Agencia Espacial Europea: redes neuronales que ayudan a predecir resultados de pruebas, portables hasta funcionar en una VPU de Intel.
- [Ver el repositorio de SOCIS](https://github.com/ThalesAleniaSpace/SOCIS)

### Telefónica I+D

Desarrollador SDN, en prácticas. May a sep 2017.

- Redes definidas por software con Netphony y la Transport API. Añadí la parte que envía entre nodos los parámetros de cifrado cuántico.

## Proyectos

### Rodada

Rutas en grupo, en moto o en coche. Eliges una ruta, pasas el enlace y os veis todos en el mismo mapa. La voz y las apps para el móvil están en camino. Las rutas del catálogo se calculan antes en mi ordenador y se guardan con sus giros, así que abrir una no espera a ningún servidor de rutas. TypeScript, React, MapLibre, Supabase. [Abrir la app](https://somosrodada.github.io).

### Affordo

¿Me lo puedo permitir? Y si no, ¿cuándo? Convierte un precio en horas de tu propio trabajo, y nada de lo que escribes sale del navegador. Las cuentas viven en un motor de TypeScript que nunca importa React, así que se prueban sin pantalla de por medio. TypeScript. [Abrir la app](https://affordo-delta.vercel.app). [Código](https://github.com/agvergara/affordo).

### BikeBot

Quería una 125 y no me apetecía mirar los anuncios cada día. Esto los mira cada ocho horas y me avisa por Telegram. Solo guarda, y solo avisa, si la moto es nueva o ha cambiado de precio. TypeScript, AWS CDK, DynamoDB. [Código](https://github.com/agvergara/BikeBot).

### Más proyectos

- [Dungeon Soundboard](https://github.com/agvergara/DungeonSoundboard): Espadazos, rugidos de dragón y ruido de taberna para las partidas de D&D, a un toque en Android. Kotlin, Jetpack Compose.
- [FlatScraper](https://github.com/agvergara/FlatScraper): La idea de BikeBot, pero en 2023 y para encontrar piso. Python, AWS Lambda.
- [RNN Text Generator](https://github.com/agvergara/RNN_Text_Generator): Dos redes recurrentes que escriben. Una aprendió de la Biblia y la otra, de letras de reguetón. Python, Keras.

## Con qué trabajo

- Lenguajes: Python, Kotlin, TypeScript, SQL
- Backend: Django, Node.js, gRPC, Redis, PostgreSQL, MySQL, DynamoDB
- Agentes: Claude Code (skills, hooks, subagentes), desarrollo de servidores MCP, LangGraph, OpenAI Agents SDK, PydanticAI
- Evals y guardrails: Jev (TypeSafe), LLM as a judge
- Modelos de IA: Claude, ChatGPT, Gemini
- Nube: AWS, CDK, Lambda, ElastiCache, Docker
- Que no se caiga: Datadog, CloudWatch, Splunk, Sentry y Langfuse para los LLM
- Front y móvil: React, Jetpack Compose
- Machine learning: Keras, TensorFlow

## Formación e idiomas

- 2026: AWS Certified Solutions Architect, Associate, Amazon Web Services
- 2019: Especialización en deep learning, Coursera
- 2012 a 2018: Grado en Ingeniería en Sistemas de Telecomunicación, Universidad Rey Juan Carlos
- Idiomas: Español (nativo) e inglés (profesional)

## Fuera del trabajo

Tengo una colección grande de juegos de mesa y juego a D&D, así que mi carrera tenía que ser un mapa. De ahí sale también Dungeon Soundboard. La búsqueda de una moto acabó siendo BikeBot. Casi todos mis proyectos empiezan así: algo me molesta o me da curiosidad, y prefiero automatizarlo a hacerlo a mano.
