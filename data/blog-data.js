/* Bilingual Blog Manifest & Bodies (loaded via <script> for file:// and https:// compatibility) */
window.BLOG_DATA = [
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
