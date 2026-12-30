/* Bilingual Blog Manifest & Bodies (loaded via <script> for file:// and https:// compatibility) */
window.BLOG_DATA = [
  {
    slug: 'south-korea-humanoid-safety-guide',
    date: '2026-12-29',
    category: 'robotics',
    tags: ['Physical AI', 'Humanoid Safety', 'ISO', 'Computer Vision'],
    readTime: '3 min',
    media: {
      en: {
        type: 'video',
        src: 'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/south-korea-humanoid-safety-guide-en.mp4',
        poster: '../docs/img/blog/south-korea-humanoid-safety-guide-en.webp',
        alt: {
          en: 'South Korea voluntary safety guide for cageless humanoid robots video summary',
          es: 'Resumen en video de la guía voluntaria de seguridad de Corea del Sur para humanoides sin rejas',
        },
        caption: {
          en: '38-second video overview: South Korea operational safety guide for humanoids working alongside teams.',
          es: 'Resumen en video de 38 segundos: guía operativa de seguridad de Corea del Sur para humanoides trabajando junto a equipos.',
        },
      },
      es: {
        type: 'image',
        src: '../docs/img/blog/south-korea-humanoid-safety-guide-es.webp',
        alt: {
          en: 'Infographic summarizing South Korea voluntary humanoid safety guide',
          es: 'Infografía que resume la guía voluntaria de seguridad de humanoides de Corea del Sur',
        },
        caption: {
          en: 'Operational safety controls for bipedal and wheeled humanoids (Unite.AI / South Korean Ministries).',
          es: 'Controles operativos de seguridad para humanoides bípedos y sobre ruedas (Unite.AI / Ministerios de Corea del Sur).',
        },
      },
    },
    title: {
      en: 'Humanoids Without Cages Next to Your Teams? South Korea Releases the First Operational Safety Guide for Side-by-Side Work',
      es: '¿Humanoides sin rejas junto a tus equipos? Corea del Sur publica la primera guía operativa de seguridad para trabajar lado a lado',
    },
    summary: {
      en: 'South Korea industry and labor ministries issued a voluntary safety guide enabling conditional cageless collaboration with bipedal and wheeled humanoids.',
      es: 'Los ministerios de Industria y Trabajo de Corea del Sur publicaron una guía voluntaria de seguridad para colaboración condicional sin cercas con humanoides bípedos y sobre ruedas.',
    },
    body: {
      en: `The most uncomfortable question for any CTO before deploying a humanoid robot isn't how well it climbs stairs—it's whether it can **operate alongside people without a safety cage**. On December 29, South Korea's ministries of Industry and Employment & Labor addressed that gap with a [voluntary humanoid safety guide](https://www.unite.ai/south-korean-ministries-issue-voluntary-humanoid-safety-guide/) covering both **bipedal and wheeled platforms**. 🤖🦺

Until now, companies had to comply with general occupational safety laws without rules designed for anthropomorphic robots or finalized ISO standards. The new guide allows **conditional fence-free collaboration**—only after completing a risk assessment and applying task-specific controls. In areas with high residual risk (heavy loads, welding, or hazardous materials), physical isolation is still required. 📋⚖️

For **computer vision** and control engineers, the document breaks down concrete technical fronts:

- **Fall prevention**: posture control and active stability.
- **Collisions & crushing**: proximity detection, separation-distance monitoring, speed/force limits, and protective stops.
- **Batteries & energy**: charging safety requirements and emergency stop controls. 👁️🛑

Another strategic detail: authorities included simplified criteria for **labs and "data factories"** dedicated to training robotics models, acknowledging that rigid cages slow down real-world data collection and testing. Responsibilities are clearly split as well: the **manufacturer** owns inherently safe design, while the **employer** owns on-site risk assessment and workforce training. 🏭📊

From a leadership perspective, it is worth noting this is an **administrative, voluntary guide**, not yet a binding regulation—South Korea is waiting for international **ISO** standards to finalize and its industry to mature, with briefing sessions planned for January 2027. Still, alongside massive rounds like the **$840 million** raised today by [Robbyant (Ant Group)](https://technode.global/2026/12/29/chinas-ant-founded-robbyant-raises-840m-for-robot-ai-models/) for robot foundation models, verifiable safety is becoming the real ticket onto the factory floor. 🚀🔍

When the time comes to integrate humanoids into a real operation, what should come first on your validation checklist: **reliable human-proximity perception** or a **clear ISO regulatory framework** defining responsibilities between manufacturer and company? 💬💡

#PhysicalAI #HumanoidRobotics #IndustrialSafety #ComputerVision #AIRegulation #ISO #SystemsEngineering

## Sources

- [South Korean Ministries Issue Voluntary Humanoid Safety Guide — Unite.AI](https://www.unite.ai/south-korean-ministries-issue-voluntary-humanoid-safety-guide/)
- [China's Ant-founded Robbyant raises $840M for robot AI models — TechNode Global](https://technode.global/2026/12/29/chinas-ant-founded-robbyant-raises-840m-for-robot-ai-models/)`,
      es: `La pregunta más incómoda para cualquier CTO antes de desplegar un robot humanoide no es qué tan bien sube escaleras, sino si puede **operar junto a personas sin una jaula de seguridad**. El 29 de diciembre, los ministerios de Industria y de Empleo y Trabajo de Corea del Sur respondieron ese vacío con una [guía voluntaria de seguridad para humanoides](https://www.unite.ai/south-korean-ministries-issue-voluntary-humanoid-safety-guide/) que cubre tanto plataformas **bípedas como sobre ruedas**. 🤖🦺

Hasta ahora, las empresas debían cumplir leyes generales de salud ocupacional sin reglas pensadas para robots antropomórficos ni estándares internacionales ISO cerrados. La nueva guía permite la **colaboración sin cercas de forma condicional**: solo tras completar una evaluación de riesgos y aplicar controles específicos por tarea. En zonas con riesgos residuales altos (cargas pesadas, soldadura o materiales peligrosos), sigue exigiéndose aislamiento físico. 📋⚖️

Para los ingenieros de **visión por computadora** y control, el documento aterriza cuatro frentes técnicos concretos:

- **Prevención de caídas**: control de postura y estabilidad activa.
- **Colisiones y aplastamiento**: detección de proximidad, monitoreo de distancia de separación, límites de velocidad/fuerza y parada protectora.
- **Baterías y energía**: requisitos de seguridad en carga y parada de emergencia. 👁️🛑

Otro detalle estratégico: las autoridades incluyeron criterios simplificados para **laboratorios y "fábricas de datos"** dedicados a entrenar modelos robóticos, reconociendo que las cercas rígidas frenan la recolección de datos y las pruebas reales. Además, reparte responsabilidades con claridad: el **fabricante** responde por un diseño inherentemente seguro, mientras el **empleador** asume la evaluación en planta y la capacitación del personal. 🏭📊

Con mirada directiva, conviene destacar que es una guía **administrativa y voluntaria**, no todavía una norma vinculante —Corea espera a que se finalicen los estándares internacionales **ISO** y madure su industria, con sesiones informativas previstas para enero de 2027—. Aun así, en paralelo a rondas gigantes como los **$840 millones** levantados hoy por [Robbyant (Ant Group)](https://technode.global/2026/12/29/chinas-ant-founded-robbyant-raises-840m-for-robot-ai-models/) para modelos fundacionales de robótica, la seguridad verificable empieza a ser el verdadero boleto de entrada a las fábricas. 🚀🔍

Cuando llegue el momento de integrar humanoides en una operación real, ¿qué crees que debería ir primero en tu lista de validación: la **percepción fiable de proximidad humana** o un **marco normativo ISO claro** que defina responsabilidades entre fabricante y empresa? 💬💡

#PhysicalAI #RobóticaHumanoide #SeguridadIndustrial #VisiónPorComputadora #NormativaIA #ISO #IngenieríaDeSistemas

## Fuentes Web Consultadas

- [South Korean Ministries Issue Voluntary Humanoid Safety Guide — Unite.AI](https://www.unite.ai/south-korean-ministries-issue-voluntary-humanoid-safety-guide/)
- [China's Ant-founded Robbyant raises $840M for robot AI models — TechNode Global](https://technode.global/2026/12/29/chinas-ant-founded-robbyant-raises-840m-for-robot-ai-models/)`,
    },
  },
  {
    slug: 'weight-diffusion-humanoid-policies',
    date: '2026-12-28',
    category: 'robotics',
    tags: ['Physical AI', 'Diffusion Models', 'Unitree G1', 'Open Source'],
    readTime: '3 min',
    media: {
      en: {
        type: 'video',
        src: 'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/weight-diffusion-humanoid-policies-en.mp4',
        poster: '../docs/img/blog/weight-diffusion-humanoid-policies-en.webp',
        alt: {
          en: 'UC Berkeley Weight Diffusion for Unitree G1 humanoid policies video summary',
          es: 'Resumen en video de Weight Diffusion de UC Berkeley para políticas del humanoide Unitree G1',
        },
        caption: {
          en: '30-second video overview: generating neural policy weights directly in weight space for Unitree G1.',
          es: 'Resumen en video de 30 segundos: generación de pesos neuronales directamente en el espacio de pesos para Unitree G1.',
        },
      },
      es: {
        type: 'image',
        src: '../docs/img/blog/weight-diffusion-humanoid-policies-es.webp',
        alt: {
          en: 'Infographic summarizing UC Berkeley Weight Diffusion for humanoid policies',
          es: 'Infografía que resume Weight Diffusion de UC Berkeley para políticas de humanoides',
        },
        caption: {
          en: 'Architecture and findings from UC Berkeley Hybrid Robotics (arXiv:2610.20606).',
          es: 'Arquitectura y hallazgos de Hybrid Robotics de UC Berkeley (arXiv:2610.20606).',
        },
      },
    },
    title: {
      en: 'Diffusing Brains, Not Just Trajectories: UC Berkeley Releases Weight Diffusion to Generate Humanoid Policies Directly in Weight Space',
      es: 'Difundir cerebros, no solo trayectorias: UC Berkeley libera Weight Diffusion para generar políticas de humanoides directamente en el espacio de pesos',
    },
    summary: {
      en: 'Hybrid Robotics at UC Berkeley open-sourced Weight Diffusion (MIT): a Diffusion Transformer that generates neural network weights and biases for Unitree G1 zero-shot.',
      es: 'Hybrid Robotics de UC Berkeley liberó bajo licencia MIT Weight Diffusion: un Diffusion Transformer que genera pesos y sesgos neuronales para Unitree G1 zero-shot.',
    },
    body: {
      en: `Until now, diffusion models in robotics generated *what* a robot should do: a trajectory, a plan, or a chunk of actions. On December 27, the **Hybrid Robotics** lab at UC Berkeley (Shankar Sastry and Koushil Sreenath's team) took a leap forward by releasing the code and datasets for [Weight Diffusion](https://github.com/HybridRobotics) under an **MIT** license, based on their paper [arXiv:2610.20606](https://arxiv.org/abs/2610.20606). 🤖🧬

Instead of sampling actions, the model **directly generates the weights and biases** of a control network for a **Unitree G1** humanoid. As detailed on [the official project page](https://humanoid-weight-diffusion.github.io/), the resulting policy—a compact three-layer MLP with hidden dimensions \`(128, 128)\`—is exported to **ONNX** and runs *zero-shot* on real hardware without fine-tuning. ⚙️⚡

## Architecture Overview

As reported by [XERJ](https://xerj.org/science/weight-diffusion-humanoid-policy-weights-g1), the pipeline is both elegant and accessible:

- A **two-headed linear autoencoder** compresses each RL policy into a **2,048-dimensional latent vector** (one head for the actor's first layer and another for the rest).
- An **8-layer Diffusion Transformer (DiT)** trained with **1,000 DDPM steps** learns to generate those latents for walking, dancing, or executing a spin kick. 🧠📐

## Key Finding in Weight Space

> *"The network dedicates its first layer to describing the robot, not the motion."*

By averaging first-layer weights across 50 random seeds, the authors found that the **per-joint profile barely changes between walking, dancing, or kicking**, revealing a strong shared kinematic prior. 👁️📊

## Critical Scope & Trade-offs

With engineering rigor, it is worth bounding the scope: the approach still requires training on prior RL policies (for example, ~1 GB of data for *walking* on a single NVIDIA GPU), and today demonstrates dynamic locomotion in isolated tasks—not complex manipulation or open-world visual perception. Still, it opens the door to reusing **kinematic subspaces** and debugging robotic policies as geometric objects. 🔍⚖️

If we begin treating **neural weights themselves** as generatable, reusable artifacts, the lifecycle of a robotic controller changes completely. Where do you see the biggest immediate impact: accelerating cold-start training for new robots, or better understanding and inspecting policy safety? 💬🚀

#HumanoidRobotics #DiffusionModels #PhysicalAI #WeightSpace #UnitreeG1 #OpenSource #ArtificialIntelligence

## Sources

- [Modeling and Understanding Neural Weights of Humanoid Policies with Diffusion — Project Page](https://humanoid-weight-diffusion.github.io/)
- [Modeling and Understanding Neural Weights of Humanoid Policies with Diffusion — arXiv:2610.20606](https://arxiv.org/abs/2610.20606)
- [HybridRobotics/weight-diffusion (MIT) — GitHub](https://github.com/HybridRobotics)
- [Weight Diffusion: Humanoid Policy Weights for Unitree G1 — XERJ](https://xerj.org/science/weight-diffusion-humanoid-policy-weights-g1)`,
      es: `Hasta ahora, los modelos de difusión en robótica generaban *qué* debe hacer un robot: una trayectoria, un plan o un bloque de acciones. El 27 de diciembre, el laboratorio **Hybrid Robotics** de UC Berkeley (equipo de Shankar Sastry y Koushil Sreenath) dio un salto de nivel al liberar bajo licencia **MIT** el código y los datasets de [Weight Diffusion](https://github.com/HybridRobotics), basado en su estudio [arXiv:2610.20606](https://arxiv.org/abs/2610.20606). 🤖🧬

En lugar de muestrear acciones, el modelo **genera directamente los pesos y sesgos (*weights & biases*)** de una red de control para un humanoide **Unitree G1**. Como detalla [el sitio oficial del proyecto](https://humanoid-weight-diffusion.github.io/), la red resultante —un MLP compacto de tres capas con dimensiones ocultas \`(128, 128)\`— se exporta a **ONNX** y se ejecuta *zero-shot* en hardware real sin ajuste fino. ⚙️⚡

## Arquitectura del Sistema

La arquitectura reportada en [XERJ](https://xerj.org/science/weight-diffusion-humanoid-policy-weights-g1) resulta elegante y accesible:

- Un **autoencoder lineal de dos cabezas** comprime cada política RL en un vector latente de **2.048 dimensiones** (una cabeza para la primera capa del actor y otra para el resto).
- Un **Diffusion Transformer (DiT)** de 8 capas y **1.000 pasos DDPM** aprende a generar esos latentes para caminar, bailar o ejecutar una patada giratoria (*spin kick*). 🧠📐

## Hallazgo Clave en el Espacio de Pesos

> *"La red dedica su primera capa a describir al robot, no al movimiento."*

Al promediar los pesos de la primera capa entre 50 semillas, los autores descubrieron que **el perfil por articulación casi no cambia entre caminar, bailar o patear**, codificando un fuerte *prior* cinemático compartido. 👁️📊

## Alcance Crítico y Compromisos

Con rigor crítico, conviene acotar el alcance: el enfoque requiere entrenar sobre políticas previas recolectadas con RL (por ejemplo, ~1 GB de datos para *walking* en una sola GPU NVIDIA) y hoy demuestra locomoción dinámica en tareas aisladas, no manipulación compleja ni percepción visual abierta. Sin embargo, abre la puerta a reutilizar **subespacios cinemáticos** y depurar políticas robóticas como un objeto geométrico. 🔍⚖️

Si empezamos a tratar los propios **pesos neuronales** como artefactos generables y reutilizables, el ciclo de vida de un controlador robótico cambia por completo. ¿Dónde ves mayor impacto inmediato de esta idea: en acelerar el arranque en frío para nuevos robots o en entender e inspeccionar mejor la seguridad de sus políticas? 💬🚀

#RobóticaHumanoide #DiffusionModels #PhysicalAI #WeightSpace #UnitreeG1 #OpenSource #InteligenciaArtificial

## Fuentes Web Consultadas

- [Modeling and Understanding Neural Weights of Humanoid Policies with Diffusion — Project Page](https://humanoid-weight-diffusion.github.io/)
- [Modeling and Understanding Neural Weights of Humanoid Policies with Diffusion — arXiv:2610.20606](https://arxiv.org/abs/2610.20606)
- [HybridRobotics/weight-diffusion (MIT) — GitHub](https://github.com/HybridRobotics)
- [Weight Diffusion: Humanoid Policy Weights for Unitree G1 — XERJ](https://xerj.org/science/weight-diffusion-humanoid-policy-weights-g1)`,
    },
  },
  {
    slug: 'optimizing-computer-vision-edge-pipelines',
    date: '2026-12-21',
    category: 'computer-vision',
    tags: ['Computer Vision', 'Edge AI', 'Latency', 'ONNX'],
    readTime: '3 min',
    title: {
      en: 'Optimizing Computer Vision Pipelines on Edge Devices Without Losing Accuracy',
      es: 'Optimización de Pipelines de Computer Vision en Dispositivos Edge sin Perder Precisión',
    },
    summary: {
      en: 'Practical notes on quantization, frame batching, and pre-processing bottlenecks when running real-time vision models under tight latency budgets.',
      es: 'Notas prácticas sobre cuantización, batching de frames y cuellos de botella de preprocesamiento al ejecutar modelos de visión en tiempo real.',
    },
    body: {
      en: `## Why latency is usually not just the model

When deploying object detection or classification models on edge hardware, the first instinct is to shrink the neural network. In practice, **pre-processing and memory copies** often consume 30–50% of the end-to-end frame budget.

### Three fast wins before changing the architecture

- **Measure each stage separately:** split capture, resize/color conversion, inference, and post-processing (NMS).
- **Use INT8 or FP16 quantization with calibration:** validate recall on edge-case lighting conditions rather than only checking mean accuracy.
- **Avoid unnecessary frame drops:** decouple camera capture into a ring buffer so inference never blocks hardware I/O.

### Quick checklist

> Always benchmark p95 and p99 latency alongside mAP. An average of 25 ms means little if spikes break real-time tracking.

\`\`\`python
# Example stage timing pattern
t0 = time.perf_counter()
tensor = preprocess(frame)
t1 = time.perf_counter()
preds = session.run(None, {"input": tensor})
t2 = time.perf_counter()
\`\`\`

Tomorrow's note will cover lightweight tracking strategies (SORT vs ByteTrack) to reduce inference frequency on static scenes.`,
      es: `## Por qué la latencia rara vez depende solo del modelo

Al desplegar modelos de detección o clasificación en hardware edge, el primer instinto suele ser reducir la red neuronal. En la práctica, el **preprocesamiento y las copias de memoria** suelen consumir entre 30% y 50% del presupuesto total por frame.

### Tres mejoras rápidas antes de cambiar la arquitectura

- **Medir cada etapa por separado:** separar captura, redimensionado/conversión de color, inferencia y postprocesamiento (NMS).
- **Aplicar cuantización INT8 o FP16 con calibración:** validar el recall en condiciones de iluminación difíciles y no solo la precisión promedio.
- **Evitar pérdidas innecesarias de frames:** desacoplar la captura de cámara usando un buffer circular para que la inferencia no bloquee el I/O.

### Checklist rápido

> Mide siempre la latencia p95 y p99 junto con el mAP. Un promedio de 25 ms sirve de poco si los picos rompen el seguimiento en tiempo real.

\`\`\`python
# Patrón sencillo de medición por etapa
t0 = time.perf_counter()
tensor = preprocess(frame)
t1 = time.perf_counter()
preds = session.run(None, {"input": tensor})
t2 = time.perf_counter()
\`\`\`

En la próxima nota revisaremos estrategias ligeras de tracking (SORT vs ByteTrack) para reducir la frecuencia de inferencia en escenas estáticas.`,
    },
  },
  {
    slug: 'evaluating-ai-agents-deterministic-gates',
    date: '2026-12-20',
    category: 'ai',
    tags: ['AI Agents', 'LLM Evaluation', 'RAG', 'Quality Gates'],
    readTime: '3 min',
    title: {
      en: 'Building Deterministic Quality Gates Around Non-Deterministic AI Agents',
      es: 'Construyendo Quality Gates Deterministas para Agentes de IA No Deterministas',
    },
    summary: {
      en: 'How to pair traditional contract assertions with semantic similarity and grounding checks so agent regressions fail CI before reaching users.',
      es: 'Cómo combinar aserciones de contrato tradicionales con similitud semántica y validación de fuentes para detener regresiones en CI.',
    },
    body: {
      en: `## Testing probabilistic systems in CI/CD

AI agents do not always return identical phrasing across runs, which breaks brittle string-equality assertions. The solution is **layered evaluation**: keep deterministic checks strict and make semantic checks measurable.

### The three-layer gate

- **Contract Layer:** verify JSON structure, required tool-call parameters, and latency budgets.
- **Grounding Layer:** check that cited snippets actually exist in the retrieved context (RAG faithfulness).
- **Behavioral Layer:** score intent and completeness against a small curated golden dataset using cosine similarity and rubric-based graders.

### Key takeaway

> Treat prompts, retrieval chunking, and model versions like production code—every change should trigger the same regression suite before deployment.`,
      es: `## Cómo probar sistemas probabilísticos en CI/CD

Los agentes de IA no siempre devuelven la misma redacción exacta entre ejecuciones, lo que rompe aserciones frágiles de igualdad de strings. La solución es una **evaluación por capas**: mantener estrictas las validaciones deterministas y medir de forma cuantificable las semánticas.

### Quality Gate en tres capas

- **Capa de Contrato:** verificar estructura JSON, parámetros obligatorios de tool-calls y límites de latencia.
- **Capa de Grounding:** comprobar que las citas generadas existen realmente en el contexto recuperado (fidelidad RAG).
- **Capa de Comportamiento:** puntuar intención y completitud contra un golden dataset curado usando similitud de coseno y rúbricas.

### Aprendizaje clave

> Trata los prompts, el chunking de recuperación y las versiones de modelo como código de producción: todo cambio debe disparar la misma suite de regresión antes de desplegar.`,
    },
  },
  {
    slug: 'sensor-fusion-robotics-localization-notes',
    date: '2026-12-19',
    category: 'robotics',
    tags: ['Robotics', 'Sensor Fusion', 'IMU', 'ROS 2'],
    readTime: '3 min',
    title: {
      en: 'Sensor Fusion Fundamentals: Combining IMU, Wheel Odometry, and Vision Safely',
      es: 'Fundamentos de Fusión de Sensores: Combinando IMU, Odometría y Visión de Forma Segura',
    },
    summary: {
      en: 'A concise breakdown of why single-sensor localization drifts in mobile robots and how covariance weighting keeps state estimation stable.',
      es: 'Resumen conciso de por qué la localización con un solo sensor deriva en robots móviles y cómo la covarianza mantiene estable la estimación.',
    },
    body: {
      en: `## Every sensor fails in a different way

In mobile robotics, relying on a single sensor guarantees drift or blind spots:

- **Wheel encoders** accumulate error whenever wheels slip.
- **IMUs** respond quickly to rotation but drift rapidly on double integration.
- **Cameras / LiDAR** anchor global pose, yet struggle with motion blur, glass, or low texture.

### Practical rule of thumb

Start with a simple **Extended Kalman Filter (EKF)** combining wheel odometry + IMU at high frequency, then fuse slower visual or LiDAR corrections with realistic covariance values.

### Next step

> Always log timestamped raw sensor bags before tuning filter parameters so every adjustment is reproducible.`,
      es: `## Cada sensor falla de una manera distinta

En robótica móvil, depender de un único sensor garantiza deriva o puntos ciegos:

- **Encoders de rueda** acumulan error cuando existe deslizamiento.
- **IMUs** responden rápido a la rotación pero derivan velozmente al integrar dos veces.
- **Cámaras / LiDAR** anclan la posición global, pero sufren con desenfoque de movimiento, cristales o poca textura.

### Regla práctica

Comienza con un **Filtro de Kalman Extendido (EKF)** simple combinando odometría de ruedas + IMU a alta frecuencia, y luego fusiona correcciones visuales o LiDAR más lentas con matrices de covarianza realistas.

### Siguiente paso

> Registra siempre los bags de sensores crudos con marca de tiempo antes de ajustar parámetros del filtro para que cada mejora sea reproducible.`,
    },
  },
];
