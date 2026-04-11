# Sistema de Evaluación Conductual y Análisis de Riesgo

Este proyecto es una plataforma web experimental que combina mecánicas de juego clásicas con herramientas de psicología conductual y aprendizaje no supervisado. El sistema recolecta métricas de interacción del usuario para clasificar perfiles de riesgo mediante algoritmos de clustering.

![Visualización de Clústeres K-Means](./Figure_clusters.png)


## Tecnologías Utilizadas

  * **Frontend:** HTML5, CSS3 (Variables, Flexbox, Grid), JavaScript.
  * **Persistencia:** LocalStorage para gestión de sesiones y vectores.
  * **IA/Análisis:** Python, Scikit-Learn (K-Means), Pandas, Matplotlib/Seaborn.
  * **APIs:** Fetch API para consumo de datos climáticos.

-----

## Capas del Ecosistema

### Interfaz y Experiencia de Usuario (Frontend)

  * **Gestión de Sesión:** Implementada en `login.html` con un sistema de persistencia en `localStorage`.
  * **Mesa de Juego:** Un simulador de Blackjack completo (`blackjack.js`) que registra victorias, derrotas y gestión de capital.
  * **Mini-juegos de Diagnóstico:** \* **BART (Balloon Analogue Risk Task):** Un estándar en psicología para medir la toma de decisiones bajo incertidumbre.
      * **Test de Frecuencias:** Un barrido auditivo para estimar la edad biológica auditiva del usuario.
  * **Estilos:** Sistema modular de CSS con una estética oscura y técnica.
  

### Recolección de Datos (Vectores)

El sistema transforma el comportamiento del usuario en un **Vector Conductual** visible en `tabla.html`. Cada registro incluye:

  * `bj_ganadas` / `bj_perdidas`: Rendimiento en el simulador de cartas.
  * `coins_actuales`: Capacidad de ahorro y gestión de recursos.
  * `bart_neto`: Resultado económico en pruebas de riesgo extremo.
  * `bart_perfil`: Etiqueta generada por la lógica de negocio basada en el score ajustado de bombeo.
  
## Estructura del Proyecto

```text

.

├── css/

│   ├── blackjack.css

│   ├── minijuegos.css

│   └── shared.css

├── js/

│   ├── bart.js

│   ├── blackjack.js

│   ├── coins.js

│   ├── datos.js

│   ├── errores.js

│   ├── frecuencias.js

│   └── weather.js
├── clustering_results.png

├── index.html

├── Kmeans_vectors.py

├── login.html

├── minijuegos.html

├── tabla.html

└── tienda.html

```

-----

### Análisis de Inteligencia Artificial (Backend/Data Science)

El archivo `Kmeans_vectors.py` procesa la información recolectada utilizando la librería **Scikit-Learn**:

  * **Preprocesamiento:** Uso de `StandardScaler` para normalizar las métricas de juego.
  * **Clustering:** Implementación del algoritmo **K-Means** para agrupar a los usuarios en tres clústeres (Estratega, Casual y Agresivo).
  
  
## Arquitectura y Flujo de Datos

```mermaid
graph TD
    %% Definición de Nodos principales
    Index[index.html <br/><i>Lista & Búsqueda</i>]
    Fav[favoritos.html <br/><i>Mis Favoritos</i>]
    Desc[descripcion.html <br/><i>Detalles de Película</i>]
    LS[(Local Storage)]
    IMDb{{Web de IMDb}}

    %% Relaciones y flujo de datos
    Index -- "Escribe: pelicula_fav" --> LS
    Index -- "Escribe: pelicula_seleccionada" --> LS
    
    LS -- "Lee: pelicula_fav" --> Fav
    LS -- "Lee: pelicula_seleccionada" --> Desc

    %% Navegación de usuario
    Index -- "Botón Favoritos" --> Fav
    Index -- "Botón Ver Detalles" --> Desc
    
    Fav -- "Botón Eliminar" --> LS
    Desc -- "Botón Ver en IMDb" --> IMDb

    %% Estilo
    style LS fill:#f9f,stroke:#333,stroke-width:2px,color:#000
    style IMDb fill:#f1c40f,stroke:#333,color:#000
```

-----

## Requisitos Técnicos

  * **Web:** Navegador moderno con soporte para ES6+.
  * **Análisis de Datos:** Python con `pandas`, `numpy`, `scikit-learn`, `matplotlib` y `seaborn`.

## Instalación y Uso

1.  **Entorno Web:** Abrir `index.html` en el navegador.
2.  **Generación de Datos:** Jugar para acumular estadísticas en la sección de "Vectores".
3.  **Análisis:** Ejecutar el script de Python para visualizar la segmentación de clústeres.

## Notas de Desarrollo

El proyecto utiliza un sistema de manejo de errores personalizado (`errores.js`) basado en **POO** que categoriza fallos de validación, almacenamiento y autenticación.
