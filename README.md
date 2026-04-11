# Sistema de Evaluación Conductual y Análisis de Riesgo

Este proyecto es una plataforma web experimental que combina mecánicas de juego clásicas con herramientas de psicología conductual y aprendizaje no supervisado. El sistema recolecta métricas de interacción del usuario para clasificar perfiles de riesgo mediante algoritmos de clustering.


![Visualización de Clústeres K-Means](.Figure_clusters.png)

## Estructura del Proyecto

El ecosistema se divide en tres capas principales:

### 1. Interfaz y Experiencia de Usuario (Frontend)
* **Gestión de Sesión:** Implementada en `login.html` con un sistema de persistencia en `localStorage`.
* **Mesa de Juego:** Un simulador de Blackjack completo (`blackjack.js`) que registra victorias, derrotas y gestión de capital.
* **Mini-juegos de Diagnóstico:** * **BART (Balloon Analogue Risk Task):** Un estándar en psicología para medir la toma de decisiones bajo incertidumbre.
    * **Test de Frecuencias:** Un barrido auditivo para estimar la edad biológica auditiva del usuario.
* **Estilos:** Sistema modular de CSS (`shared.css`, `minijuegos.css`, `blackjack.css`) con una estética oscura y técnica.

### 2. Recolección de Datos (Vectores)
El sistema transforma el comportamiento del usuario en un **Vector Conductual** visible en `tabla.html`. Cada registro incluye:
* `bj_ganadas` / `bj_perdidas`: Rendimiento en el simulador de cartas.
* `coins_actuales`: Capacidad de ahorro y gestión de recursos.
* `bart_neto`: Resultado económico en pruebas de riesgo extremo.
* `bart_perfil`: Etiqueta generada por la lógica de negocio basada en el score ajustado de bombeo.

### 3. Análisis de Inteligencia Artificial (Backend/Data Science)
El archivo `Kmeans_vectors.py` procesa la información recolectada utilizando la librería **Scikit-Learn**:
* **Preprocesamiento:** Uso de `StandardScaler` para normalizar las métricas de juego.
* **Clustering:** Implementación del algoritmo **K-Means** para agrupar a los usuarios en tres clústeres:
    1.  **Estratega (Bajo Riesgo):** Usuarios con alta tasa de éxito y gestión conservadora.
    2.  **Casual (Moderado):** Jugadores con comportamiento equilibrado.
    3.  **Agresivo (Alto Riesgo):** Perfiles con tendencia a la pérdida por persistencia en escenarios de azar.

## Requisitos Técnicos

### Web
* Navegador moderno con soporte para ES6+ y LocalStorage.
* Conexión a fuentes de Google Fonts (Nunito y Space Mono).

### Análisis de Datos
Para ejecutar el script de Python, se requieren las siguientes dependencias:
```bash
pip install pandas numpy scikit-learn matplotlib seaborn
```

## Instalación y Uso

1.  **Entorno Web:** Desplegar los archivos en cualquier servidor estático o abrir `index.html` directamente en el navegador.
2.  **Generación de Datos:** Jugar a las distintas modalidades para acumular estadísticas en la sección de "Vectores".
3.  **Análisis:** Exportar los datos de la tabla a un formato CSV compatible con el script de Python para visualizar los centroides y la segmentación de clústeres.

## Notas de Desarrollo
El proyecto utiliza un sistema de manejo de errores personalizado (`errores.js`) que categoriza fallos de validación, almacenamiento y autenticación, garantizando la integridad de los datos conductuales antes de ser procesados por el modelo de IA.
