/* Bilingual Projects Manifest & Bodies (5 Own/Open-Source + 7 Enterprise Public Summaries) */
window.PROJECTS_DATA = [
  /* ===== 5 OWN & OPEN-SOURCE PROJECTS (mirrored from index.html) ===== */
  {
    slug: 'autonomous-qa-engine',
    date: '2026-10-30',
    category: 'independent',
    publicSummaryBadge: false,
    organization: {
      en: 'Independent / Open Source',
      es: 'Independiente / Open Source',
    },
    role: {
      en: 'Creator & Lead SDET',
      es: 'Creador y Lead SDET',
    },
    tags: ['Playwright', 'TypeScript', 'Python', 'RAG', 'GitHub Actions'],
    readTime: '4 min',
    repoUrl: 'https://github.com/marttinroman/autonomous-qa-engine',
    demoUrl: '',
    title: {
      en: 'Autonomous QA & AI-TestOps Engine',
      es: 'Autonomous QA & AI-TestOps Engine',
    },
    summary: {
      en: 'Continuous Quality Gate for Web, APIs, and AI (LLM/RAG) pipelines running at $0 infrastructure cost on GitHub Actions.',
      es: 'Quality Gate continuo para Web, APIs e IA (LLM/RAG) ejecutándose con coste de infraestructura $0 sobre GitHub Actions.',
    },
    body: {
      en: `## Overview

Modern software combines interactive frontends, microservices, and non-deterministic Generative AI. This engine acts as a unified autonomous Quality Gate before and after deployments, addressing prompt regressions, hallucinations, and flaky tests under a single automated umbrella.

## 3-Layer Validation Architecture

- **Layer 1 — UI & Flows (Playwright & TypeScript):** multi-browser parallel execution with Page Object Model, dynamic test fixtures, and auto-waiting resilience.
- **Layer 2 — API Contracts (JSON Schema & Latency):** strict schema conformity checks, HTTP assertions, and automated latency threshold scoring in CI.
- **Layer 3 — AI Evaluation (RAG Semantic Harness):** evaluates LLM prompt drift, source faithfulness, and vector embedding similarity using cosine distance benchmarks.

## Business Value

Leverages GitHub Actions ephemeral runners and GitHub Pages live reporting with **$0 dedicated infrastructure cost**.`,
      es: `## Resumen

Las arquitecturas de software modernas combinan interfaces interactivas, microservicios y componentes de IA no deterministas. Este motor actúa como un Quality Gate autónomo unificado antes y después de cada despliegue, atacando regresiones de prompts, alucinaciones y pruebas inestables.

## Arquitectura de Validación en 3 Capas

- **Capa 1 — UI y Flujos (Playwright & TypeScript):** ejecución paralela multi-navegador bajo Page Object Model, fixtures dinámicos y esperas automáticas.
- **Capa 2 — Contratos API (JSON Schema & Latencia):** validación estricta de esquemas, aserciones HTTP y medición de umbrales de latencia en CI.
- **Capa 3 — Evaluación de IA (Harness Semántico RAG):** evaluación de deriva en prompts, fidelidad de fuentes y similitud semántica con distancia coseno.

## Valor de Negocio

Aprovecha runners efímeros de GitHub Actions y reportes en vivo en GitHub Pages con **$0 de coste en infraestructura dedicada**.`,
    },
  },
  {
    slug: 'e2e-framework-boilerplate',
    date: '2026-09-18',
    category: 'independent',
    publicSummaryBadge: false,
    organization: {
      en: 'Independent / Open Source',
      es: 'Independiente / Open Source',
    },
    role: {
      en: 'Author & Maintainer',
      es: 'Autor y Mantenedor',
    },
    tags: ['Playwright', 'TypeScript', 'POM', 'CI/CD'],
    readTime: '3 min',
    repoUrl: 'https://github.com/marttinroman/e2e-framework-boilerplate',
    demoUrl: '',
    title: {
      en: 'E2E Framework Boilerplate',
      es: 'E2E Framework Boilerplate',
    },
    summary: {
      en: 'Modular end-to-end testing framework with Playwright and TypeScript, automated report generation, and parallel execution in GitHub Actions.',
      es: 'Framework modular de pruebas end-to-end con Playwright y TypeScript, generación de reportes automáticos y paralelización en GitHub Actions.',
    },
    body: {
      en: `## Purpose

A production-ready starter blueprint designed to help QA teams stand up maintainable, zero-flake Playwright automation suites in minutes rather than weeks.

## Highlights

- **Layered architecture:** clear separation between configuration, reusable base utilities, Page Objects, fixtures, and test specs.
- **Parallel CI execution:** pre-configured GitHub Actions workflow with HTML trace artifacts on failure.
- **Developer experience:** strict TypeScript, ESLint, Prettier, and reusable conventions.`,
      es: `## Propósito

Plantilla lista para producción pensada para ayudar a equipos de QA a levantar suites de automatización Playwright mantenibles y sin flakes en minutos.

## Aspectos Destacados

- **Arquitectura en capas:** separación clara entre configuración, utilidades base, Page Objects, fixtures y specs.
- **Ejecución paralela en CI:** workflow de GitHub Actions preconfigurado con trazas HTML ante fallos.
- **Experiencia de desarrollo:** TypeScript estricto, ESLint, Prettier y convenciones reutilizables.`,
    },
  },
  {
    slug: 'ai-vector-validation-suite',
    date: '2026-08-24',
    category: 'independent',
    publicSummaryBadge: false,
    organization: {
      en: 'Independent / Open Source',
      es: 'Independiente / Open Source',
    },
    role: {
      en: 'Author & Maintainer',
      es: 'Autor y Mantenedor',
    },
    tags: ['Python', 'LLMs', 'RAG', 'Vector DB'],
    readTime: '3 min',
    repoUrl: 'https://github.com/marttinroman/ai-vector-validation-suite',
    demoUrl: '',
    title: {
      en: 'AI Vector Validation Suite',
      es: 'AI Vector Validation Suite',
    },
    summary: {
      en: 'Tool to evaluate and benchmark responses in RAG systems and vector databases with similarity and hallucination metrics.',
      es: 'Herramienta para evaluar y benchmarkear respuestas en sistemas RAG y bases de datos vectoriales con métricas de similitud y alucinación.',
    },
    body: {
      en: `## Problem

Traditional unit and E2E tests cannot verify whether a Retrieval-Augmented Generation pipeline stayed faithful to its source documents after a prompt or embedding change.

## Capabilities

- Cosine semantic similarity benchmarking against curated reference answers.
- Grounding and hallucination risk checks across retrieved context chunks.
- Automated threshold scoring suitable for CI/CD quality gates.`,
      es: `## Problema

Las pruebas unitarias y E2E tradicionales no permiten comprobar si un pipeline RAG mantiene fidelidad hacia sus documentos fuente tras cambiar un prompt o modelo de embeddings.

## Capacidades

- Benchmark de similitud semántica de coseno frente a respuestas de referencia curadas.
- Controles de grounding y riesgo de alucinación sobre los fragmentos recuperados.
- Scoring automatizado por umbrales apto para quality gates en CI/CD.`,
    },
  },
  {
    slug: 'api-performance-harness',
    date: '2026-07-15',
    category: 'independent',
    publicSummaryBadge: false,
    organization: {
      en: 'Independent / Open Source',
      es: 'Independiente / Open Source',
    },
    role: {
      en: 'Author & Maintainer',
      es: 'Autor y Mantenedor',
    },
    tags: ['k6', 'Docker', 'Performance', 'CI/CD'],
    readTime: '3 min',
    repoUrl: 'https://github.com/marttinroman/api-performance-harness',
    demoUrl: '',
    title: {
      en: 'API Performance Harness',
      es: 'API Performance Harness',
    },
    summary: {
      en: 'Distributed load and stress testing suite with k6, configured as a quality control gate before releasing to production.',
      es: 'Suite de pruebas de carga y estrés distribuido con k6, configurado como control de calidad previo al pase a producción.',
    },
    body: {
      en: `## Overview

Containerized load, spike, and stress testing harness built with k6 to detect API latency regressions and throughput bottlenecks before production releases.

## Key Features

- SLA-driven pass/fail thresholds (p95, p99 latency, error rate).
- Dockerized execution for reproducible local and CI runs.
- Scenario templates covering smoke, load, stress, and soak testing.`,
      es: `## Resumen

Harness contenerizado de pruebas de carga, picos y estrés construido con k6 para detectar regresiones de latencia y cuellos de botella antes de liberar a producción.

## Características Principales

- Umbrales de aprobación/fallo basados en SLA (latencia p95, p99 y tasa de error).
- Ejecución con Docker para resultados reproducibles en local y CI.
- Plantillas de escenarios para pruebas smoke, carga, estrés y resistencia (soak).`,
    },
  },
  {
    slug: 'visual-regression-engine',
    date: '2026-06-12',
    category: 'independent',
    publicSummaryBadge: false,
    organization: {
      en: 'Independent / Open Source',
      es: 'Independiente / Open Source',
    },
    role: {
      en: 'Author & Maintainer',
      es: 'Autor y Mantenedor',
    },
    tags: ['Visual Testing', 'Playwright', 'CI/CD', 'Automation'],
    readTime: '3 min',
    repoUrl: 'https://github.com/marttinroman/visual-regression-engine',
    demoUrl: '',
    title: {
      en: 'Visual Regression Engine',
      es: 'Visual Regression Engine',
    },
    summary: {
      en: 'Pixel-by-pixel visual regression testing pipeline with multi-viewport support and dynamic snapshot diff comparison.',
      es: 'Pipeline de pruebas de regresión visual píxel a píxel con soporte multi-viewport y comparación de snapshots dinámicos.',
    },
    body: {
      en: `## Overview

Automated visual verification pipeline designed to catch unintended CSS regressions, layout shifts, and broken responsive views across desktop and mobile viewports.

## Key Features

- Multi-viewport snapshot capture and diff generation.
- Configurable pixel tolerance thresholds to minimize noise.
- Seamless CI integration for pull request review workflows.`,
      es: `## Resumen

Pipeline automatizado de verificación visual diseñado para detectar regresiones de CSS, desplazamientos de layout y vistas responsivas rotas en escritorio y móvil.

## Características Principales

- Captura de snapshots multi-viewport y generación de diffs visuales.
- Tolerancias de píxeles configurables para reducir falsos positivos.
- Integración directa en CI para revisión de pull requests.`,
    },
  },

  /* ===== 7 ENTERPRISE PROJECTS (public fields only — Not sharable Information excluded) ===== */
  {
    slug: 'enterprise-ai-e2e-agent-validation',
    date: '2026-05-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'Software Mind North America — Compliance Platform (External Client)',
      es: 'Software Mind North America — Plataforma de Compliance (Cliente Externo)',
    },
    role: {
      en: 'Senior SDET & AI Test Automation Engineer',
      es: 'Senior SDET e Ingeniero de Automatización de Pruebas IA',
    },
    tags: ['TypeScript', 'Playwright', 'Azure DevOps', 'LLMs', 'RAG'],
    readTime: '4 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'AI-Powered Application E2E Test Automation & Agent Validation Framework',
      es: 'Framework de Automatización E2E y Validación de Agentes IA para Aplicaciones Empresariales',
    },
    summary: {
      en: 'Autonomous TypeScript/Playwright E2E ecosystem evaluating both deterministic workflows and fine-tuned LLM/RAG agents integrated with Azure DevOps and MCP servers.',
      es: 'Ecosistema E2E autónomo con TypeScript y Playwright que evalúa tanto flujos deterministas como agentes LLM/RAG integrado con Azure DevOps y servidores MCP.',
    },
    body: {
      en: `> **Public Summary:** Only publicly shareable project scope and employer details are included. Confidential client identifiers remain excluded.

## Situation

The organization was developing complex generative AI-driven applications, chatbots, and AI assistants for governance, law, and compliance workflows—requiring rigorous validation of probabilistic LLM behavior that traditional deterministic frameworks could not handle alone.

## Task

Architect a highly autonomous E2E testing ecosystem capable of evaluating both standard software components and dynamic AI agent responses while drastically reducing manual script authoring overhead.

## Action

- Engineered an AI-first test automation framework using **TypeScript** and **Playwright**, leveraging **Cursor AI IDE**, **GitHub Copilot**, and CLI workflows.
- Integrated **Azure DevOps REST APIs**, **Azure Test Plans**, and **Azure MCP Servers** for automated triage, failure analysis, and Last Known Good Build (LKGB) management.
- Applied **Spec-Driven Development (SDD)** via OpenSpec and Spec Kit for requirement-to-script generation.
- Leveraged **RAG** and vector databases (**QMD**) to validate LLM accuracy, citation correctness, and agent grounding.

## Result

Stabilized deployment pipelines across environments (including Testing in Production validations and LKGB management), significantly reduced regression execution times, and established a quantifiable baseline for AI agent accuracy and compliance.`,
      es: `> **Resumen Público:** Incluye únicamente alcance técnico y datos públicos del empleador. Identificadores confidenciales del cliente permanecen excluidos.

## Situación

La organización desarrollaba aplicaciones impulsadas por IA generativa, chatbots y asistentes IA orientados a gobernanza, legal y compliance, requiriendo validar comportamientos probabilísticos de LLMs que los frameworks deterministas tradicionales no cubrían eficientemente.

## Tarea

Diseñar un ecosistema E2E altamente autónomo capaz de evaluar tanto componentes tradicionales como respuestas dinámicas de agentes IA, reduciendo drásticamente el esfuerzo manual de creación de scripts.

## Acción

- Arquitectura de un framework AI-first con **TypeScript** y **Playwright**, apoyado en **Cursor AI IDE**, **GitHub Copilot** y flujos CLI.
- Integración de **Azure DevOps REST APIs**, **Azure Test Plans** y **Azure MCP Servers** para triage automatizado, detección de fallos y gestión de Last Known Good Builds (LKGB).
- Implementación de **Spec-Driven Development (SDD)** mediante OpenSpec y Spec Kit para generación requisito-a-script.
- Uso de **RAG** y bases vectoriales (**QMD**) para validar precisión de LLMs, exactitud de citas y grounding de agentes.

## Resultado

Se estabilizaron los pipelines de despliegue en todos los entornos (incluyendo validaciones TIP y gestión LKGB), se redujeron tiempos de regresión y se estableció una línea base cuantificable de precisión y compliance de agentes IA.`,
    },
  },
  {
    slug: 'edtech-lms-ui-backend-automation',
    date: '2024-06-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'Tech & Solve / Kibernum — Stride Learning / K12',
      es: 'Tech & Solve / Kibernum — Stride Learning / K12',
    },
    role: {
      en: 'QA Automation Engineer',
      es: 'Ingeniero de Automatización QA',
    },
    tags: ['Selenium WebDriver', 'Java', 'AWS', 'Jenkins', 'Jira/Zephyr'],
    readTime: '3 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'Autonomous Ed-Tech UI/Backend Automation Engine',
      es: 'Motor Autónomo de Automatización UI y Backend para Ed-Tech',
    },
    summary: {
      en: 'Scalable Selenium/Java UI and backend validation engine integrated with AWS, Jenkins, and Jira Zephyr for complex LMS and Learnosity multimedia suites.',
      es: 'Motor escalable de validación UI/backend con Selenium y Java integrado con AWS, Jenkins y Jira Zephyr para plataformas LMS y suites multimedia Learnosity.',
    },
    body: {
      en: `## Situation

A leading U.S. Educational Technology platform managing complex Learning Management Systems (LMS) and multimedia content players (Learnosity Author, Publish, and Play) needed to accelerate agile sprints without manual testing bottlenecks.

## Task

Design and scale a UI and backend automation strategy capable of evaluating LMS workflows continuously without human intervention.

## Action

- Architected scalable **Selenium WebDriver (Java)** test suites integrated into cloud CI/CD pipelines via **GitHub**, **Bitbucket**, and **Jenkins** on **AWS**.
- Performed exploratory testing across LMS and interactive content players to convert edge cases into resilient automated regression suites.
- Orchestrated automated test data preparation and test management using **SmartBear Zephyr** in **Jira Cloud**.
- Built backend routines bypassing the UI for direct state manipulation and deep validation of LMS data structures.

## Result

Accelerated sprint delivery with a zero-human-intervention evaluation process, expanded test coverage across multi-tiered educational modules, and prevented critical defects from reaching production.`,
      es: `## Situación

Una plataforma líder de tecnología educativa (Ed-Tech) en EE. UU. con complejos Learning Management Systems (LMS) y reproductores multimedia (Learnosity Author, Publish y Play) necesitaba acelerar sus sprints ágiles eliminando cuellos de botella de pruebas manuales.

## Tarea

Diseñar y escalar una estrategia de automatización UI y backend capaz de evaluar flujos LMS de forma continua sin intervención humana.

## Acción

- Arquitectura de suites escalables con **Selenium WebDriver (Java)** integradas en pipelines CI/CD sobre **AWS** con **GitHub**, **Bitbucket** y **Jenkins**.
- Pruebas exploratorias sobre módulos LMS y reproductores interactivos para convertir casos borde en regresiones automatizadas resilientes.
- Orquestación de datos de prueba y gestión de calidad mediante **SmartBear Zephyr** en **Jira Cloud**.
- Rutinas backend para manipulación directa de estado y validación profunda de estructuras LMS previas al renderizado UI.

## Resultado

Se aceleró la cadencia de entrega en sprints con un proceso de evaluación sin intervención humana, ampliando cobertura y evitando defectos críticos en producción.`,
    },
  },
  {
    slug: 'legacy-selenium-to-cypress-migration',
    date: '2022-12-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'Software Mind North America — TimeTrack App (Jul–Dec 2022)',
      es: 'Software Mind North America — TimeTrack App (Jul–Dic 2022)',
    },
    role: {
      en: 'QA Automation Engineer',
      es: 'Ingeniero de Automatización QA',
    },
    tags: ['Cypress', 'JavaScript', 'Selenium', 'C#', 'TeamCity'],
    readTime: '3 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'Legacy Automation Migration & Cross-Framework Optimization',
      es: 'Migración de Automatización Legacy y Optimización Multi-Framework',
    },
    summary: {
      en: 'Migrated brittle C# Selenium suites to Cypress JavaScript for an internal production Time Tracking app, integrating dual reporting streams in TeamCity CI/CD.',
      es: 'Migración de suites frágiles en Selenium C# a Cypress JavaScript para una app interna de Time Tracking en producción, con doble reportería en TeamCity CI/CD.',
    },
    body: {
      en: `> **Public Summary:** Includes only publicly shareable scope and employer details (Jul 2022 – Dec 2022). Confidential client identifiers remain excluded.

## Situation

Existing testing infrastructures relied heavily on brittle, legacy **C# Selenium** tests causing flaky runs and CI/CD bottlenecks for the internal self-developed **TimeTrack** application in production.

## Task

Modernize the testing suite by migrating legacy tests to **Cypress (JavaScript)**, integrating custom reporting, and optimizing execution speed in CI/CD.

## Action

- Executed the architectural migration from **Selenium C#** to **Cypress JavaScript**.
- Benchmarked flaky legacy Selenium execution against the modernized Cypress equivalents.
- Integrated Cypress into **TeamCity CI/CD** pipelines.
- Configured simultaneous open-source HTML reporters and native TeamCity reporters without degrading execution velocity.

## Result

Achieved a highly stable and accelerated test execution cycle, virtually eliminating flaky tests and improving release traceability through dual reporting.`,
      es: `> **Resumen Público:** Incluye únicamente alcance técnico y datos públicos del empleador (Jul 2022 – Dic 2022). Identificadores confidenciales del cliente permanecen excluidos.

## Situación

La infraestructura dependía de pruebas legacy frágiles en **Selenium C#** que generaban ejecuciones inestables y cuellos de botella en CI/CD para la aplicación interna **TimeTrack** en producción.

## Tarea

Modernizar la suite migrando los tests legacy a **Cypress (JavaScript)**, integrando reportería personalizada y optimizando la velocidad en CI/CD.

## Acción

- Migración arquitectónica completa desde **Selenium C#** hacia **Cypress JavaScript**.
- Comparativas de rendimiento frente a las pruebas flaky heredadas en Selenium.
- Integración del nuevo framework dentro de pipelines en **TeamCity CI/CD**.
- Configuración simultánea de reportes HTML open-source y reportería nativa de TeamCity sin penalizar la velocidad.

## Resultado

Se logró un ciclo de pruebas estable y acelerado, eliminando prácticamente los flaky tests y mejorando la trazabilidad de liberaciones con doble reportería.`,
    },
  },
  {
    slug: 'banking-cicd-backend-qa-infrastructure',
    date: '2021-06-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'Bancaribe C.A.',
      es: 'Bancaribe C.A.',
    },
    role: {
      en: 'IT Quality Certification & Automation Lead',
      es: 'Líder de Certificación de Calidad TI y Automatización',
    },
    tags: ['Java', 'Cucumber', 'BDD', 'SQL Server', 'Oracle', 'Jenkins'],
    readTime: '4 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'Banking CI/CD & Backend Validation QA Certification Infrastructure',
      es: 'Infraestructura QA CI/CD y Validación Backend para Banca',
    },
    summary: {
      en: 'Shift-Left QA transformation with Java, Cucumber BDD, Jenkins, and multi-database SQL/API backend validations across B2P and B2B banking channels.',
      es: 'Transformación QA Shift-Left con Java, Cucumber BDD, Jenkins y validaciones backend SQL/API multi-base de datos para canales bancarios B2P y B2B.',
    },
    body: {
      en: `## Situation

Core electronic banking channels (Web, Mobile, ATM, POS, IVR, API, SaaS) for B2P and B2B depended on manual monitoring and legacy QA processes, slowing releases and increasing deployment risk.

## Task

Lead the digital transformation of the IT Quality Certification division by establishing a **Shift-Left** testing culture and a scalable continuous testing pipeline.

## Action

- Engineered a test automation architecture using **Java**, **Selenium WebDriver**, **Cucumber**, and **Gherkin** enforcing TDD and BDD practices.
- Modernized local and CI workflows with **IntelliJ IDEA**, **Maven**, **Git**, and **Jenkins**.
- Built automated backend validation and data mining scripts executing complex joins/subqueries across **SQL Server**, **Sybase**, and **Oracle**.
- Validated transactional lifecycles through **REST**, **SOAP**, and **WSO2 API Manager** gateways independently of the UI.

## Result

Transformed legacy certification into an agile continuous testing pipeline, eliminated manual environment maintenance overhead, and drastically reduced deployment risks across core banking channels.`,
      es: `## Situación

Los canales electrónicos bancarios (Web, Mobile, ATM, POS, IVR, API, SaaS) para B2P y B2B dependían de monitoreo manual y procesos QA legacy, retrasando liberaciones y elevando el riesgo de despliegue.

## Tarea

Liderar la transformación digital de la división de Certificación de Calidad TI implantando cultura **Shift-Left** y un pipeline escalable de pruebas continuas.

## Acción

- Arquitectura de automatización con **Java**, **Selenium WebDriver**, **Cucumber** y **Gherkin** bajo prácticas TDD y BDD.
- Modernización de entornos locales y CI con **IntelliJ IDEA**, **Maven**, **Git** y **Jenkins**.
- Scripts automatizados de validación backend y minería de datos con joins/subconsultas complejas en **SQL Server**, **Sybase** y **Oracle**.
- Validación de ciclos transaccionales sobre gateways **REST**, **SOAP** y **WSO2 API Manager** de forma independiente a la UI.

## Resultado

Se transformó la certificación legacy en un pipeline ágil de pruebas continuas, eliminando mantenimiento manual y reduciendo drásticamente el riesgo de despliegue en canales bancarios.`,
    },
  },
  {
    slug: 'fintech-pos-emv-terminal-certification',
    date: '2018-06-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'Tecnocomputacion 3000 C.A. / InTecsus Technologies C.A.',
      es: 'Tecnocomputacion 3000 C.A. / InTecsus Technologies C.A.',
    },
    role: {
      en: 'Embedded POS Software & Certification Engineer',
      es: 'Ingeniero de Software Embebido POS y Certificación',
    },
    tags: ['C', 'Assembler', 'EMV', 'DES/3DES', 'Ingenico POS'],
    readTime: '4 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'FinTech Point-of-Sale (POS) & EMV Terminal Certification Architecture',
      es: 'Arquitectura FinTech para Terminales POS y Certificación EMV',
    },
    summary: {
      en: 'Low-level C/Assembler POS software evolution and cryptographic certification achieving Mastercard TIP and Visa ADVT compliance across major banking clients.',
      es: 'Evolución de software POS en C/Assembler y certificación criptográfica logrando cumplimiento Mastercard TIP y Visa ADVT para múltiples bancos.',
    },
    body: {
      en: `> **Public Summary:** Public employer and industry client references only (Banco Mercantil, Banco Provincial, Banesco, Consorcio Credicard). Non-sharable entries excluded.

## Situation

Financial institutions required secure, resilient Point-of-Sale (POS) and smart card applications across multiple terminal models (**Ingenico** i5100, Telium 1/2, ICT families) meeting strict international EMV and cryptographic standards.

## Task

Develop, evolve, and validate low-level POS and smart card applications while leading franchise certification protocols and hardware integration.

## Action

- Led modification, adjustment, and QA lifecycles for POS applications servicing multiple banking entities.
- Engineered smart card and loyalty software (MPCOS EMV) in **C** and **Assembler**.
- Introduced **Agile**, **TDD**, and **BDD** practices into embedded terminal development.
- Implemented **DES / Triple DES** security algorithms and supported **ATM state table** modifications.
- Executed on-site certification environments to achieve mandatory **Mastercard TIP** and **Visa ADVT** approvals.

## Result

Secured **Mastercard TIP** and **Visa ADVT** certifications, improved transactional reliability, and standardized POS terminal deployments across high-volume banking networks.`,
      es: `> **Resumen Público:** Incluye únicamente referencias públicas de empleador y clientes bancarios (Banco Mercantil, Banco Provincial, Banesco, Consorcio Credicard). Información no compartible excluida.

## Situación

El sector bancario requería aplicaciones POS y de tarjetas inteligentes altamente seguras para múltiples modelos de terminales (**Ingenico** i5100, Telium 1/2, familias ICT) cumpliendo estrictos estándares internacionales EMV y criptográficos.

## Tarea

Desarrollar, evolucionar y validar aplicaciones POS de bajo nivel liderando la certificación de franquicias y la integración con hardware.

## Acción

- Liderazgo de modificación, ajuste y QA para aplicaciones POS en múltiples entidades bancarias.
- Desarrollo de software de fidelización y smart cards (MPCOS EMV) en **C** y **Assembler**.
- Adopción de prácticas **Agile**, **TDD** y **BDD** en desarrollo embebido.
- Implementación criptográfica **DES / Triple DES** y soporte en modificación de **tablas de estado de ATM**.
- Ejecución de entornos de prueba en sitio para certificaciones **Mastercard TIP** y **Visa ADVT**.

## Resultado

Se obtuvieron certificaciones **Mastercard TIP** y **Visa ADVT**, elevando la confiabilidad transaccional y estandarizando despliegues POS en redes bancarias de alto volumen.`,
    },
  },
  {
    slug: 'smart-card-epurse-ewallet-system',
    date: '2014-05-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'E-Smart Consulting',
      es: 'E-Smart Consulting',
    },
    role: {
      en: 'Smart Card & Embedded Systems Developer',
      es: 'Desarrollador de Smart Cards y Sistemas Embebidos',
    },
    tags: ['C', 'Assembler', 'MPCOS EMV', 'DES/3DES', 'Smart Cards'],
    readTime: '3 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'Decentralized E-Wallet & Electronic Purse Ecosystem',
      es: 'Ecosistema Descentralizado de Monedero Electrónico (ePurse)',
    },
    summary: {
      en: 'Offline-capable electronic purse and loyalty platform built with C/Assembler on MPCOS EMV smart cards and DES/3DES cryptography for retail and commercial sites.',
      es: 'Plataforma offline de monedero electrónico y fidelización desarrollada en C/Assembler sobre tarjetas MPCOS EMV con criptografía DES/3DES para comercios.',
    },
    body: {
      en: `> **Public Summary:** Public scope and employer details only (retail/commerce clients including Gina CCCT, Giftcard, Dorsay). Non-sharable entries excluded.

## Situation

Decentralized retail and commercial sites required secure electronic purse and loyalty systems capable of operating **offline** without continuous centralized network connectivity.

## Task

Architect and program a standalone smart card payment ecosystem with strong cryptographic guarantees for offline transactions.

## Action

- Engineered low-level financial applications for **GemClub Micro**, **MPCOS EMV**, and **MPCOS Entry** smart cards in **C** and **Assembler**.
- Programmed standalone readers (**GCR500**, **GemPC410**, **GemPC430USB**) running **OROS v2.22** and **Intellect Presto 210p OS**.
- Implemented **DES** and **Triple DES (3DES)** encryption to secure offline transactional data.
- Built custom serial communication software in **Visual Basic** bridging Pocket PCs and receipt printers.

## Result

Delivered a resilient offline e-wallet network across retail and commercial clients with **zero-breach cryptographic compliance** and streamlined on-site payments.`,
      es: `> **Resumen Público:** Incluye únicamente alcance y datos públicos del empleador (clientes retail/comercio como Gina CCCT, Giftcard, Dorsay). Información no compartible excluida.

## Situación

Comercios y entornos descentralizados requerían sistemas seguros de monedero electrónico y fidelización capaces de operar **offline** sin depender de conectividad centralizada continua.

## Tarea

Diseñar y programar un ecosistema autónomo de pagos con tarjetas inteligentes garantizando alta protección criptográfica en transacciones offline.

## Acción

- Desarrollo de aplicaciones financieras de bajo nivel para **GemClub Micro**, **MPCOS EMV** y **MPCOS Entry** en **C** y **Assembler**.
- Programación de lectores autónomos (**GCR500**, **GemPC410**, **GemPC430USB**) sobre **OROS v2.22** e **Intellect Presto 210p OS**.
- Implementación de cifrado **DES** y **Triple DES (3DES)** para proteger datos transaccionales offline.
- Software de comunicación serial en **Visual Basic** integrando Pocket PCs con impresoras de recibos.

## Resultado

Se desplegó una red resiliente de monedero electrónico offline en comercios con **cero brechas criptográficas** y pagos agilizados en sitio.`,
    },
  },
  {
    slug: 'smart-card-physical-access-control',
    date: '2014-01-01',
    category: 'enterprise',
    publicSummaryBadge: true,
    organization: {
      en: 'E-Smart Consulting',
      es: 'E-Smart Consulting',
    },
    role: {
      en: 'Embedded Security & Hardware Integration Engineer',
      es: 'Ingeniero de Seguridad Embebida e Integración de Hardware',
    },
    tags: ['C', 'Assembler', 'DES/3DES', 'MPCOS EMV', 'Hardware Relays'],
    readTime: '3 min',
    repoUrl: '',
    demoUrl: '',
    title: {
      en: 'Cryptographic Access Control & Physical Security Architecture',
      es: 'Arquitectura de Control de Acceso Criptográfico y Seguridad Física',
    },
    summary: {
      en: 'Autonomous physical access control linking DES/3DES smart card authentication with custom hardware relay circuits for industrial, refinery, and military facilities.',
      es: 'Control de acceso físico autónomo conectando autenticación smart card DES/3DES con relés de hardware personalizados para instalaciones industriales, refinerías y militares.',
    },
    body: {
      en: `> **Public Summary:** Public scope and employer details only (industrial, refinery, and administrative military facilities including Exxon Mobil Refinery Plant, Ochina, and Compass industrial dining rooms). Non-sharable entries excluded.

## Situation

High-security industrial complexes, oil extraction/refinery plants, industrial dining rooms, and military facilities required tamper-proof physical access control operable without central network dependency.

## Task

Engineer an autonomous physical access architecture combining smart card cryptographic verification with custom hardware action relays.

## Action

- Programmed low-level security applications for **GemClub Micro** and **MPCOS EMV** smart cards in **C** and **Assembler**.
- Performed component-level hardware modifications on standalone readers (**Gemplus GCR500**) to actuate external electromagnetic locks, door strikes, and turnstiles upon valid authentication.
- Applied **DES / 3DES** encryption to protect stored access credentials.
- Executed on-site installation, end-to-end hardware validation, and troubleshooting across nationwide facilities.

## Result

Established a decentralized, cryptographically secured physical access network that automated secure entry protocols and eliminated unauthorized perimeter breaches.`,
      es: `> **Resumen Público:** Incluye únicamente alcance y datos públicos del empleador (instalaciones industriales, refinería y militares como Exxon Mobil Refinery Plant, Ochina y comedores industriales Compass). Información no compartible excluida.

## Situación

Complejos industriales de alta seguridad, refinerías petroleras, comedores industriales e instalaciones militares requerían control de acceso físico a prueba de manipulaciones operable sin dependencia de red central.

## Tarea

Diseñar una arquitectura autónoma de control de acceso combinando verificación criptográfica por tarjeta inteligente con relés de hardware personalizados.

## Acción

- Programación de seguridad de bajo nivel para tarjetas **GemClub Micro** y **MPCOS EMV** en **C** y **Assembler**.
- Modificaciones de hardware a nivel de componente en lectores autónomos (**Gemplus GCR500**) para accionar cerraduras electromagnéticas, pestillos y torniquetes tras autenticación válida.
- Cifrado **DES / 3DES** para proteger credenciales de acceso almacenadas.
- Instalación en sitio, pruebas end-to-end de hardware y soporte en instalaciones a nivel nacional.

## Resultado

Se estableció una red descentralizada y criptográficamente segura de control de acceso físico que automatizó protocolos de entrada y redujo riesgos de intrusión.`,
    },
  },
];
