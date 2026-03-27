# Pendientes de Pago - Experimento de Persistencia

Este proyecto es una aplicación web (SPA) minimalista en **Vanilla JavaScript** (sin frameworks) diseñada como un experimento para comparar cuatro métodos diferentes de persistencia de datos en el frontend.

## Objetivo del Proyecto

Demostrar cómo se almacena la misma estructura de datos ("Pendientes de Pago") a través de cuatro niveles distintos de persistencia en el navegador, manteniendo exactamente la misma Interfaz de Usuario (UI) y Reglas de Negocio en cada variante.

## Arquitectura

El proyecto sigue una estructura modular rigurosa separando la UI y la Lógica del "Contrato de Almacenamiento":

- `shared/`
  Contiene la UI compartida, la hoja de estilos (`css/styles.css`), los validadores de formularios, utilerías de fecha y moneda, y los modelos.
  
- `variante-01-memoria/`
  Almacena los datos en un Array de JavaScript. No hay persistencia de estado real.

- `variante-02-localstorage/`
  Implementa `localStorage`. Los datos persisten de forma indefinida en el navegador.

- `variante-03-sessionstorage/`
  Implementa `sessionStorage`. Los datos persisten sólo mientras dura la sesión (hasta que se cierra la pestaña o ventana).

- `variante-04-indexeddb/`
  Implementa la API `IndexedDB`. Orientada a grandes volúmenes de datos con índices estructurados en almacenes de objetos (Object Stores).

## Tabla Comparativa

| Tipo de Persistencia | Persiste al Recargar Pág. | Persiste al Cerrar Pestaña | Persiste al Cerrar Naveg. | Límite Aproximado | Recomendación de Uso |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **01. Memoria (Variables)** | ❌ No | ❌ No | ❌ No | RAM de la Máquina | Cálculo temporal, variables de paso estricto, estado Reactivo que deba reiniciarse siempre. |
| **02. `localStorage`** | ✅ Sí | ✅ Sí | ✅ Sí | ~5 MB | Preferencias de usuario, carritos de compras básicos, tokens limitados, UI themes. |
| **03. `sessionStorage`** | ✅ Sí | ❌ No | ❌ No | ~5 MB | Formularios multi-pasos que no deben reanudarse luego de cerrar, datos ultra volátiles. |
| **04. `IndexedDB`** | ✅ Sí | ✅ Sí | ✅ Sí | Cientos de MB / GBs | Aplicaciones Offline-First, PWA, Caching agresivo de Recursos, Bases de Datos Relacionales (NoSQL) dentro del Frontend. |

## Cómo Ejecutar el Proyecto

Dado que la aplicación se construyó usando **ES Modules** (`import` / `export`), por motivos de seguridad que imponen los navegadores (política de origen único y CORS), el código **no funcionará si simplemente abres los archivos `index.html` haciendo doble clic en ellos**.

**DEBES usar un servidor web local estático**.

### Instrucciones Recomendadas (Live Server - VS Code)
Si estás en **Visual Studio Code**:
1. Instala la extensión **Live Server**.
2. Abre la carpeta `persistencia-experimento` como raíz de tu Workspace en VS Code.
3. Haz clic derecho en *cualquier* `index.html` dentro de cada variante y selecciona **"Open with Live Server"**.

### Instrucciones Alternativas (Localhost por Terminal)
1. Abre tu terminal (Powershell/CMD/Bash) dentro del directorio del proyecto (`persistencia-experimento`).
2. Usa un servidor local de Node o Python.
   - Si tienes **Node.js**:
     Ejecuta `npx serve .` y navega en tu navegador a `http://localhost:3000`.
   - Si tienes **Python**:
     Ejecuta `python -m http.server 8000` y visita `http://localhost:8000` en tu navegador.
3. Haz clic en las carpetas de las variantes desde el índice del directorio de tu navegador web para probarlas individualmente.

## Probando el Experimento 🧪
1. Agrega Pendientes de Pago en las 4 variantes.
2. Cierra las pestañas donde tienes abierto "Memoria" y "SessionStorage" y ábrelas de nuevo. Contempla el resultado.
3. Reinicia tu navegador y visita la variante "LocalStorage" e "IndexedDB".
4. Usa tus herramientas de desarrollador (`F12`), y en la pestaña `Application` (o `Storage` en Firefox), inspecciona gráficamente cómo están almacenados los datos bajo las ramas *Local Storage*, *Session Storage* e *IndexedDB*.
