# Plan de trabajo — Fase 3: Diseño de estrategias de mitigación y protección

**Curso:** Aplicaciones y Servicios Seguros — código 219029.  
**Caso:** TecnoSYS Inc.  
**Modalidad:** colaborativa, con aportes individuales.  
**Fecha de elaboración del plan:** 30 de noviembre de 2026.  
**Periodo de la actividad según la guía:** 24 de noviembre al 21 de diciembre de 2026.  
**Dedicación indicada:** 12,8 horas de trabajo independiente por estudiante.  
**Valor:** 100 puntos.  
**Entrega final exigida:** un documento académico en PDF, con formato APA 7, llamado `fase 3 - grupo_xx.pdf`.

Este archivo organiza el trabajo pendiente. No constituye el informe final ni acredita que se hayan realizado el laboratorio o las investigaciones.

## 1. Revisión de los tres archivos

| Documento revisado | Contenido principal | Implicación para el plan |
| --- | --- | --- |
| [Guía de aprendizaje — Fase 3](<Guía de aprendizaje - Fase 3 - Diseño de estrategias de mitigación y protección.pdf>) — 8 páginas | Define el caso, los cinco pasos, los mínimos individuales, la consolidación y la entrega. | Cada integrante debe analizar al menos 5 vulnerabilidades diferentes, seleccionar al menos 5 recomendaciones, proponer al menos 5 controles técnicos y desarrollar la práctica. El grupo consolida los aportes en un PDF. |
| [Rúbrica de evaluación — Fase 3](<Rúbrica de evaluación - Fase 3 - Diseño de estrategias de mitigación y protección.pdf>) — 4 páginas | Distribuye los 100 puntos y describe los niveles de desempeño. | La calidad del análisis, la justificación, la adaptación a TecnoSYS, la evidencia del laboratorio y la presentación APA 7 deben verificarse antes de entregar. |
| [Anexo 4 — Laboratorio HTTP y HTTPS](<Anexo 4 - Lab Utilizar Wireshark para examinar tráfico HTTP y HTTPS (1).pdf>) — 10 páginas | Describe dos capturas con tcpdump, su análisis con Wireshark y seis preguntas. | Cada integrante debe obtener evidencia propia de ambas partes, responder cuatro preguntas de observación y dos de reflexión, y relacionar los resultados con el caso. |

**Criterio de cumplimiento:** los mínimos son por integrante; reunir cinco elementos de cada tipo entre todo el grupo no satisface lo indicado en la guía. En vulnerabilidades, la rúbrica ubica el análisis de cuatro en nivel medio; se trabajará con el mínimo de cinco establecido por la guía.

## 2. Objetivo y alcance

Diseñar y justificar estrategias de mitigación y controles de protección para las vulnerabilidades previamente identificadas en TecnoSYS, y sustentar el uso de HTTPS mediante una práctica documentada de análisis de tráfico.

El trabajo comprende análisis de vulnerabilidades, selección de recomendaciones, propuesta de adopción de controles, laboratorio y consolidación académica. La guía solicita propuestas de controles; no establece como evidencia la implementación de todos ellos en infraestructura real de TecnoSYS.

## 3. Insumos pendientes y organización

Los tres PDF no incluyen el caso completo de TecnoSYS ni el consolidado de vulnerabilidades de la fase anterior. Por ello, todavía no se pueden seleccionar hallazgos concretos, asociar CVE o definir controles específicos con fundamento en la arquitectura real del caso.

| Insumo o decisión | Acción necesaria | Trabajo que habilita |
| --- | --- | --- |
| Caso completo de TecnoSYS y arquitectura | Recuperar el material del curso e identificar componentes, servicios y contexto organizacional. | Adaptar riesgos, recomendaciones y controles al escenario. |
| Consolidado de vulnerabilidades de la fase 2 | Recuperar hallazgos, evidencias y versiones de los componentes cuando estén disponibles. | Seleccionar y priorizar las vulnerabilidades de cada integrante. |
| Integrantes y número de grupo | Registrar nombres y acordar distribución de aportes. | Identificar responsables, autores y nombre definitivo del PDF. |
| VM CyberOps Workstation de la fase 2 | Comprobar acceso, conectividad, tcpdump y Wireshark. | Ejecutar el laboratorio individual. |
| Acceso a NetAcad | Comprobar que cada integrante pueda completar el inicio de sesión solicitado. | Completar la segunda parte del laboratorio. |
| Condiciones de entrega en el campus | Confirmar hora de cierre y entorno de envío; elegir un único responsable de entrega. | Entregar el documento dentro del plazo. |

Asignar las funciones de coordinación, integración, revisión y entrega. Una persona puede asumir varias funciones, pero todos los integrantes deben aportar a las actividades individuales. Compartir avances en el foro para discutirlos y conservar evidencia de participación.

## 4. Actividades y criterios de terminación

### Etapa 1. Analizar y priorizar vulnerabilidades

**Base documental:** guía, página 3; primer criterio de la rúbrica, páginas 1–2.

1. Revisar el consolidado de la fase anterior y comprobar qué componente o servicio afecta cada hallazgo.
2. Distribuir el análisis: cada integrante selecciona al menos cinco vulnerabilidades diferentes. Coordinar la selección para reducir repeticiones entre aportes cuando sea posible.
3. Documentar el impacto sobre confidencialidad, integridad y disponibilidad, los CVE relacionados y la probabilidad de ocurrencia con su justificación.
4. Priorizar considerando el impacto y la probabilidad de explotación, apoyándose en un marco como CVSS. Registrar versión, puntuación, vector y fuente cuando se utilice una valoración CVSS.
5. Verificar que cada CVE corresponda al producto, versión y condiciones del hallazgo. Si no existe un CVE aplicable, explicarlo y sustentar la vulnerabilidad con su evidencia; no asignar identificadores por similitud de nombre.

**Campos de la matriz propuesta:** identificador, integrante, componente y versión, vulnerabilidad, evidencia de la fase 2, impacto en confidencialidad/integridad/disponibilidad, CVE y fuente, valoración CVSS cuando aplique, probabilidad justificada y prioridad.

**Terminada cuando:** cada integrante tenga al menos cinco análisis completos, trazables al caso y ordenados por prioridad. Las condiciones que no se puedan comprobar deben quedar identificadas como pendientes de validación.

### Etapa 2. Seleccionar recomendaciones fundamentadas

**Base documental:** guía, páginas 3–4; segundo criterio de la rúbrica, página 2.

1. Consultar los materiales de la guía y seleccionar referentes pertinentes, como ISO 27001, CIS Benchmarks, OWASP, NIST, AWS Well-Architected o las orientaciones de CSA, según los componentes presentes en el caso.
2. Cada integrante documenta al menos cinco recomendaciones, indicando referente, área o sección, recomendación y propósito.
3. Añadir la vulnerabilidad a la que responde cada recomendación y justificar por qué resulta adecuada para TecnoSYS.
4. Verificar la edición y el apartado de cada fuente antes de citarlo. Distinguir las recomendaciones del referente de las decisiones propuestas por el grupo.

**Plantilla de trabajo:**

| ID | Vulnerabilidad vinculada | Referente y edición | Área o sección | Recomendación | Propósito y justificación para TecnoSYS |
| --- | --- | --- | --- | --- | --- |
| E-01 | Por completar | Por completar | Por completar | Por completar | Por completar |

**Terminada cuando:** cada integrante tenga al menos cinco recomendaciones específicas, justificadas y respaldadas por referencias verificables.

### Etapa 3. Proponer controles técnicos y su adopción

**Base documental:** guía, página 4; tercer criterio de la rúbrica, página 3.

1. Cada integrante propone al menos cinco controles técnicos vinculados con las vulnerabilidades y recomendaciones anteriores.
2. Para cada control, documentar los cuatro campos exigidos: nombre, componentes beneficiados, requerimientos para su adopción y descripción de la adopción.
3. Precisar las acciones de configuración o despliegue propuestas, sus dependencias y la forma de comprobar que el control cumple su propósito. Estos detalles fortalecen el nivel de especificidad solicitado por la rúbrica.
4. Ajustar las propuestas a los recursos y características conocidos del caso; identificar cualquier supuesto.

**Plantilla de trabajo:**

| ID | Vulnerabilidad y estrategia vinculadas | Nombre del control | Componentes beneficiados | Requerimientos de adopción | Pasos de adopción propuestos | Verificación prevista |
| --- | --- | --- | --- | --- | --- | --- |
| C-01 | Por completar | Por completar | Por completar | Por completar | Por completar | Por completar |

**Terminada cuando:** cada integrante tenga al menos cinco controles con una adopción comprensible y verificable, y se pueda seguir la relación `vulnerabilidad → recomendación → control`.

### Etapa 4. Ejecutar y documentar el laboratorio individual

**Base documental:** guía, páginas 4–5; Anexo 4 completo; cuarto criterio de la rúbrica, páginas 3–4.

#### Preparación

- Iniciar la VM CyberOps Workstation con el usuario `analyst` y la contraseña de laboratorio `cyberops`, indicados en el anexo.
- Ejecutar `ip address` y registrar las interfaces y sus direcciones IP.
- Identificar la interfaz que se utilizará para las capturas y revisar la fecha y hora de la VM.
- Preparar el registro de evidencias: integrante, fecha, paso, captura de pantalla y explicación del resultado.

#### Parte 1: HTTP

1. Iniciar la captura con el comando siguiente, sustituyendo `enp0s3` si la interfaz identificada es otra:

   ```bash
   sudo tcpdump -i enp0s3 -s 0 -w httpdump.pcap
   ```

2. Consultar el manual de tcpdump sobre las opciones `-s` y `-w`, como solicita el anexo.
3. Abrir `http://www.altoromutual.com/login.jsp` e iniciar sesión con las credenciales de demostración `Admin` / `Admin` indicadas en la práctica.
4. Cerrar el navegador y detener la captura con `Ctrl+C`.
5. Abrir `httpdump.pcap` en Wireshark, aplicar el filtro `http`, localizar el mensaje `POST` y expandir el formulario `application/x-www-form-urlencoded`.
6. Registrar los dos datos observados y conservar una captura que sustente la respuesta.

#### Parte 2: HTTPS

1. Iniciar una nueva captura:

   ```bash
   sudo tcpdump -i enp0s3 -s 0 -w httpsdump.pcap
   ```

2. Abrir `www.netacad.com`, observar la URL y completar el inicio de sesión solicitado por el anexo.
3. Cerrar el navegador y detener la captura con `Ctrl+C`.
4. Abrir `httpsdump.pcap` en Wireshark y aplicar el filtro `tcp.port == 443`.
5. Localizar los registros de datos de aplicación y expandir la sección TLS/SSL que muestre la herramienta.
6. Documentar qué sección aparece en lugar de HTTP y si los datos de aplicación son legibles en la captura.
7. Conservar ambas capturas de paquetes como respaldo del análisis. El entregable obligatorio sigue siendo el PDF; adjuntar archivos adicionales solo si lo indica el campus o el docente.

#### Preguntas que debe responder cada integrante

| N.º | Pregunta del anexo | Evidencia o desarrollo previsto |
| --- | --- | --- |
| 1 | ¿Cuáles son los dos datos que aparecen al expandir el formulario HTTP? | Captura del `POST`, identificación de los campos y explicación de lo observado. Anexo, página 5. |
| 2 | ¿Qué se observa respecto a la URL del sitio de la parte HTTPS? | URL observada y explicación de su relación con el protocolo utilizado. Anexo, página 6. |
| 3 | ¿Qué sustituye a la sección HTTP en la captura HTTPS? | Captura y descripción de la sección que muestra Wireshark. Anexo, página 9. |
| 4 | ¿Los datos de aplicación cifrados están en texto plano o son legibles? | Inspección del registro seleccionado y conclusión sustentada en esa evidencia. Anexo, página 10. |
| 5 | ¿Cuáles son las ventajas de HTTPS frente a HTTP? | Comparación basada en ambas capturas y aplicación al escenario de TecnoSYS. Anexo, página 10. |
| 6 | ¿Todos los sitios que utilizan HTTPS son confiables? | Reflexión argumentada y consideraciones para el uso de HTTPS en TecnoSYS. Anexo, página 10. |

**Terminada cuando:** cada integrante tenga evidencia de ambas partes, respuestas a las seis preguntas y reflexiones relacionadas con el caso. Las respuestas deben describir los resultados obtenidos; las imágenes de ejemplo del anexo no sustituyen las evidencias propias.

### Etapa 5. Consolidar el informe grupal

**Base documental:** guía, páginas 5–7; quinto criterio de la rúbrica, página 4.

1. Integrar los aportes individuales conservando la identificación de sus autores y la evidencia de participación.
2. Resolver duplicidades, diferencias de terminología y contradicciones entre las matrices.
3. Comprobar que las estrategias respondan a los hallazgos y que los controles desarrollen esas estrategias.
4. Incorporar la práctica de cada integrante con sus evidencias y respuestas, evitando que un único laboratorio sustituya los aportes individuales.
5. Redactar las secciones académicas, revisar citas y referencias, y exportar a PDF.

**Estructura propuesta del documento final:**

1. Portada: curso, fase, grupo, tutor, fecha y autores que efectivamente participaron.
2. Introducción: contexto de TecnoSYS y alcance de la fase.
3. Objetivos: general y específicos.
4. Desarrollo:
   - Consolidado del análisis y priorización de vulnerabilidades.
   - Consolidado de recomendaciones y su justificación en referentes.
   - Consolidado de controles técnicos y propuestas de adopción.
   - Prácticas individuales de HTTP/HTTPS, evidencias y respuestas.
5. Conclusiones sustentadas en el análisis y el laboratorio.
6. Referencias bibliográficas en APA 7.
7. Anexos, si hacen falta para conservar evidencia legible.

**Terminada cuando:** exista un PDF legible, completo, revisado contra la guía y la rúbrica, con el nombre `fase 3 - grupo_xx.pdf`, sustituyendo `xx` por el número real del grupo.

## 5. Cronograma propuesto

La distribución siguiente parte del 30 de noviembre y reserva el 21 de diciembre para la entrega. Las horas son una propuesta por estudiante que suma las 12,8 horas indicadas en la guía; las actividades grupales requieren participación coordinada. La comprobación de acceso a la VM y NetAcad debe hacerse al inicio para detectar dependencias con tiempo.

| Fechas de 2026 | Actividad | Responsable | Horas por estudiante | Resultado esperado |
| --- | --- | --- | --- | --- |
| 30 nov.–1 dic. | Recuperar insumos, comprobar accesos y acordar funciones. | Todos; coordinación registra acuerdos. | 0,5 | Insumos disponibles y distribución de trabajo. |
| 2–5 dic. | Analizar y priorizar las vulnerabilidades. | Cada integrante. | 2,5 | Al menos 5 análisis por integrante. |
| 6–8 dic. | Investigar y justificar recomendaciones. | Cada integrante. | 2,0 | Al menos 5 recomendaciones por integrante. |
| 9–11 dic. | Proponer controles y describir su adopción. | Cada integrante. | 2,0 | Al menos 5 controles por integrante. |
| 12–15 dic. | Ejecutar el laboratorio y responder sus preguntas. | Cada integrante. | 3,0 | Dos capturas de tráfico, evidencias y seis respuestas por integrante. |
| 16–18 dic. | Consolidar aportes y redactar el documento académico. | Todos; responsable de integración consolida. | 1,5 | Borrador completo del informe. |
| 19–20 dic. | Revisar contenido, rúbrica, APA 7 y PDF exportado. | Todos; responsable de revisión coordina. | 1,3 | PDF final aprobado por el grupo. |
| 21 dic., antes de la hora de cierre del campus | Enviar el archivo y conservar el comprobante. | Integrante designado para entrega. | Incluida en el cierre anterior. | Entrega registrada. |
| **Total** | | | **12,8** | |

## 6. Comprobación contra la rúbrica

| Criterio | Puntaje máximo | Condición de calidad que se revisará |
| --- | --- | --- |
| Análisis de vulnerabilidades | 25 | Impacto, CVE relacionados y probabilidad documentados con claridad; mínimos individuales completos y relación comprobable con el caso. |
| Estrategias basadas en estándares y marcos | 20 | Recomendaciones pertinentes, propósito claro, referencias verificables y justificación específica para TecnoSYS. |
| Controles técnicos | 20 | Controles específicos, adaptados al escenario, con requerimientos y adopción suficientemente descritos. |
| Análisis de tráfico | 20 | Práctica completa, todas las preguntas respondidas y reflexión sobre HTTPS aplicada al caso. |
| Documentación según APA 7 | 15 | Estructura académica completa, citas y referencias consistentes, y presentación revisada. |
| **Total** | **100** | La revisión debe cubrir los cinco criterios. |

## 7. Detalles de los documentos que deben tenerse en cuenta

- **Guiones de comandos:** el anexo presenta guiones tipográficos en algunos comandos. Los comandos de este plan utilizan el carácter `-` para facilitar su ejecución.
- **Interfaz de captura:** `enp0s3` es el ejemplo del anexo; debe comprobarse con `ip address` antes de capturar.
- **Fecha de la VM:** el anexo incluye un ejemplo de ajuste de fecha del año 2020. No copiar esa fecha; verificar la fecha y hora actuales si se presenta el problema descrito de conexión segura.
- **Nombres en Wireshark:** el anexo utiliza las denominaciones SSL y TLS. Registrar la denominación y la versión que muestre la instalación utilizada.
- **Disponibilidad de sitios y acceso:** comprobar al inicio los recursos de la práctica. Si un sitio no permite completar el flujo indicado o redirige HTTP a HTTPS, documentar el comportamiento y gestionar con el tutor una alternativa que conserve el objetivo de comparación.
- **Formato bibliográfico:** la página 7 de la guía conserva el texto de plantilla «Elija un elemento». Las instrucciones explícitas de las páginas 5–6 y la rúbrica establecen APA 7 como formato de trabajo.
- **Datos pendientes:** el número del grupo, los integrantes, la hora de cierre y los hallazgos de la fase anterior deben completarse con información del curso; no deducirlos de estos PDF.

## 8. Lista final de seguimiento

- [ ] Recuperar el caso y el consolidado de vulnerabilidades de la fase 2.
- [ ] Registrar integrantes, grupo y responsables de integración, revisión y entrega.
- [ ] Comprobar que cada integrante aporte al menos 5 vulnerabilidades diferentes con los campos exigidos.
- [ ] Comprobar que cada integrante aporte al menos 5 recomendaciones fundamentadas.
- [ ] Comprobar que cada integrante aporte al menos 5 controles técnicos con su propuesta de adopción.
- [ ] Verificar la relación entre vulnerabilidades, recomendaciones y controles.
- [ ] Completar por integrante ambas partes del laboratorio y las 6 respuestas con evidencia propia.
- [ ] Compartir y discutir los avances en el foro.
- [ ] Consolidar los cuatro bloques de desarrollo y las secciones académicas exigidas.
- [ ] Revisar citas, referencias, tablas, figuras, ortografía y presentación APA 7.
- [ ] Incluir como autores únicamente a quienes participaron con aportes.
- [ ] Abrir el PDF exportado y comprobar que el texto y las evidencias sean legibles.
- [ ] Nombrar el archivo `fase 3 - grupo_xx.pdf` con el número de grupo correcto.
- [ ] Confirmar la hora de cierre, realizar un único envío por el integrante designado y conservar el comprobante.
