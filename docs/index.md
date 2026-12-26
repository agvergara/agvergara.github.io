---
title: "Antonio Gómez Vergara | Senior Backend & AI Engineer"
description: "Backend and AI engineer in Madrid. Python, Kotlin, TypeScript and AWS. Previously Staff Engineer at Eventbrite."
url: https://agvergara.github.io/
lang: en
updated: 2026-12-26
---

# Antonio Gómez Vergara

Senior Software Engineer at Reveni. Previously Staff Engineer at Eventbrite. Madrid, Spain.

Backend and AI engineer. I put AI agents into production, with the guardrails and traces that make them safe to trust.

- **~50%** of backend pull requests approved by the guardrails I built at Reveni
- **20 h → <1 h** to the first approval
- **5 teams** in the seven-month rebuild I led at Eventbrite

[Message me on LinkedIn](https://www.linkedin.com/in/antoniogvergara/) · [GitHub](https://github.com/agvergara)

## About me

I trained as a telecommunications engineer and started out writing software for testing satellites. Machine learning got in through curiosity and never left.

These days the model is the easy part. What hooks me is the harness around it: just enough context, tools with scoped permissions and evals that catch regressions. That is where an agent stops being a demo.

## Experience

### Reveni

Senior Software Engineer. Oct 2026 to now.

- The guardrails I built approve close to 50% of backend pull requests, and the first approval has gone from around 20 hours to under 1. Measured on 26 December 2026, with their first two weeks of data.
- I built [the auto-approval of pull requests](https://github.com/reveni-io/soporti/pull/282) in Soporti, Reveni’s open source AI assistant. Jev, a model by TypeSafe, answers the risk questions about each change. If it is not confident enough, there is no approval.
- Spec-driven development with Claude Code: first the spec, then the agents write and test the code, and I get the last word.
- All of it at a fintech that handles returns for online shops.
- [See Soporti on GitHub](https://github.com/reveni-io/soporti)

### Eventbrite

Software Engineer I to Staff Software Engineer. 2020 to 2026.

- Engineer I (2020), Engineer II (2021), Senior (2022), Staff (2024)
- Led the rebuild of Guestlists, the feature organisers use to invite people to their events, from deprecated code to an independent service. Seven months, coordinating the work across five teams, from the backend to React and Android.
- Tech lead on projects across teams: I took them from a vague problem to a technical design, and from there to production.
- Mentored two engineers on the mobile team, and both were promoted.
- Owned four services and worked through two company-wide language changes: Python to Kotlin, then Kotlin to TypeScript.
- Modernised what was underneath and kept it running: AWS CDK, PySOA to gRPC, Redis from our own servers to ElastiCache, alerts in Datadog and CloudWatch, and my share of on-call nights.

### Deloitte

Data Analyst. Sep 2019 to Jan 2020.

- Large volumes of data in SQL and SAP R/3, and internal tools in Python to process them.

### Thales Alenia Space

Software Developer, Test Means. Sep 2018 to Sep 2019.

- Software for the department that tests space hardware.
- Mentor in the European Space Agency’s Summer of Code in Space 2019: neural networks that help predict test results, portable enough to run on an Intel VPU.
- [See the SOCIS repository](https://github.com/ThalesAleniaSpace/SOCIS)

### Telefónica I+D

SDN Developer, internship. May to Sep 2017.

- Software-defined networks with Netphony and the Transport API. I added the piece that sends quantum encryption parameters between nodes.

## Projects

### Rodada

Group rides, by motorbike or by car. You pick a route, share the link and see everyone on the same map. Voice and the phone apps are on their way. The routes in the catalogue are worked out beforehand on my computer and stored with their turns, so opening one never waits for a routing server. TypeScript, React, MapLibre, Supabase. [Open the app](https://somosrodada.github.io).

### Affordo

Can I afford this? And if not, when? It turns a price into hours of your own working life, and nothing you type leaves the browser. The maths lives in a TypeScript engine that never imports React, so I can test it with no screen involved. TypeScript. [Open the app](https://affordo-delta.vercel.app). [Source code](https://github.com/agvergara/affordo).

### BikeBot

I wanted a 125 and had no wish to check the listings every day. This does it every eight hours and tells me on Telegram. It only saves, and only speaks up, when a bike is new or its price has changed. TypeScript, AWS CDK, DynamoDB. [Source code](https://github.com/agvergara/BikeBot).

### More projects

- [Dungeon Soundboard](https://github.com/agvergara/DungeonSoundboard): Sword clashes, dragon roars and tavern chatter for D&D nights, one tap away on Android. Kotlin, Jetpack Compose.
- [FlatScraper](https://github.com/agvergara/FlatScraper): The idea behind BikeBot, but back in 2023 and to find a flat. Python, AWS Lambda.
- [RNN Text Generator](https://github.com/agvergara/RNN_Text_Generator): Two recurrent networks that write. One learnt from the Bible, the other from reggaeton lyrics. Python, Keras.

## What I use

- Languages: Python, Kotlin, TypeScript, SQL
- Backend: Django, Node.js, gRPC, Redis, PostgreSQL, MySQL, DynamoDB
- Agents: Claude Code (skills, hooks, subagents), building MCP servers, LangGraph, OpenAI Agents SDK, PydanticAI
- Evals and guardrails: Jev (TypeSafe), LLM as a judge
- AI models: Claude, ChatGPT, Gemini
- Cloud: AWS, CDK, Lambda, ElastiCache, Docker
- Keeping it up: Datadog, CloudWatch, Splunk, Sentry, and Langfuse for LLMs
- Front and mobile: React, Jetpack Compose
- Machine learning: Keras, TensorFlow

## Education and languages

- 2026: AWS Certified Solutions Architect, Associate, Amazon Web Services
- 2019: Deep Learning Specialization, Coursera
- 2012 to 2018: BSc in Telecommunications Systems Engineering, Universidad Rey Juan Carlos
- Languages: Spanish (native) and English (professional)

## Outside work

I have a big board game collection and I play D&D, so my career had to be a map. That is also where Dungeon Soundboard comes from. The hunt for a motorbike ended up as BikeBot. Most of my side projects start like that: something annoys me or makes me curious, and I would rather automate it than do it by hand.
