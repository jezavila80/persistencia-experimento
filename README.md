# Pendientes de Pago - Experimento de Persistencia

Este proyecto es una aplicación web (SPA) minimalista en **Vanilla JavaScript** (sin frameworks) diseñada como un experimento y caso de estudio para comparar detalladamente cuatro métodos diferentes de persistencia de datos en el frontend.

## Descripción General del Proyecto

El objetivo es demostrar cómo se almacena y administra la misma estructura de datos a través de cuatro niveles distintos de persistencia nativa en el navegador, manteniendo exactamente la misma Interfaz de Usuario (UI) y las mismas Reglas de Negocio en cada iteración del experimento.

## Funcionalidades Principales

- **Gestión de Pendientes (CRUD):** Agregar, eliminar y marcar pagos como pagados o pendientes.
- **Pagos a Meses (Cuotas):** Al activar la opción "A meses", la aplicación divide el monto ingresado para generar pagos sucesivos, agregando indicadores visuales consecutivos (ej. `1/6`, `2/6`) en la lista.
- **Calendario Visual Interactivo:** Un calendario mensual con navegación integrada que detecta y marca los días en donde existen cargos pendientes, mostrando una insignia con el total de cobros para cada día.
- **Panel de Estadísticas Dinámicas:** Contadores en tiempo real que calculan automáticamente el *Total Registrado* (dinero), el *Total Pendiente* y la cantidad total de pagos vigentes.

## Requisitos Técnicos

- Un navegador web moderno (lanzado posteriormente a 2018) con soporte para ES Modules (`<script type="module">`).
- Soporte nativo para APIs web: `localStorage`, `sessionStorage` e `IndexedDB`.
- **Servidor Local Estático** (obligatorio para la ejecución debido a políticas `CORS`).

## Árbol de Carpetas y Archivos

```text
persistencia-experimento/
├── README.md                      # Documentación principal del proyecto
├── shared/                        # 🧠 Núcleo compartido (Reglas de negocio y UI)
│   ├── css/
│   │   └── styles.css             # Hoja de estilos global, temas oscuros y responsividad
│   └── js/
│       ├── model.js               # Clase constructor 'PendingPayment'
│       ├── ui.js                  # Manejo centralizado del DOM (Calendario, Lista, Formulario)
│       ├── utils.js               # Utilidades helpers (Formateo de moneda, UI UUIDs)
│       └── validators.js          # Lógica para validación segura de formularios
├── variante-01-memoria/           # 📦 Arreglos volátiles JS
│   ├── index.html                 # Vista HTML común
│   └── js/
│       ├── app.js                 # Controlador del ciclo de vida
│       └── storage.js             # Implementación transitoria en memoria
├── variante-02-localstorage/      # 📦 API localStorage
│   ├── index.html
│   └── js/
│       ├── app.js
│       └── storage.js             # Implementación persistente sin caducidad
├── variante-03-sessionstorage/    # 📦 API sessionStorage
│   ├── index.html
│   └── js/
│       ├── app.js
│       └── storage.js             # Implementación persistente atada a la pestaña
└── variante-04-indexeddb/         # 📦 API IndexedDB
    ├── index.html
    └── js/
        ├── app.js
        └── storage.js             # Implementación de base de datos embebida asíncrona
```

## Tabla Comparativa de Persistencia

| Tipo de Persistencia | Sobrevive a F5 (Recarga) | Sobrevive a Cerrar Pestaña | Sobrevive Cerrar Navegador | Límite Aproximado | Recomendación de Uso |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **01. Memoria (Variables)** | ❌ No | ❌ No | ❌ No | RAM del usuario | Interacciones temporales, carruseles, estado local UI. |
| **02. `localStorage`** | ✅ Sí | ✅ Sí | ✅ Sí | ~5 MB | Preferencias de usuario, carritos de compras ligeros, tokens. |
| **03. `sessionStorage`** | ✅ Sí | ❌ No | ❌ No | ~5 MB | Pasos de formularios multi-pantalla, workflows estrictos en sesión. |
| **04. `IndexedDB`** | ✅ Sí | ✅ Sí | ✅ Sí | Cientos de MB / GB | Progressive Web Apps (PWA), Offline-First Apps, Cache masivo. |

> [!IMPORTANT]  
> **Nota importante sobre IndexedDB:** Los datos guardados para la variante IndexedDB están ligados al puerto de ejecución local. Esto significa que si el servidor está abierto en un puerto `3000`, los datos estarán visibles solamente en ese puerto. Si posteriormente se levanta o cambia al puerto `9090` (u otro), no estarán los datos anteriores, y así sucesivamente (ya que el navegador lo detecta como un origen nuevo).

## Pasos de Instalación y Ejecución Local

Dado que el código se fragmentó como **ES Modules** para emular una arquitectura empresarial sin bundlers como Webpack/Vite, no puedes hacer doble clic en los `.html`. Es necesario servir el proyecto vía HTTP.

### Servidor Local Recomendado

Si tienes Node.js instalado, puedes usar el paquete `serve` de npm:
```bash
# Ejecuta estó en la terminal en la raíz del proyecto
npx serve -l 9090 .
```
1. Una vez ejecutado, abre tu navegador en `http://localhost:9090`.
2. Verás una lista de directorios. Entra en cualquiera de las carpetas `variante-*` para abrir la aplicación.

### Alternativas Rápidas
- **VS Code:** Descargar la extensión de *Live Server*, abrir el folder raíz y darle clic derecho -> "Open con Live Server" a cualquier `index.html`.
- **Python:** Abre la terminal en el proyecto y ejecuta `python -m http.server 8000` (luego ve a `http://localhost:8000`).

## Ejemplos de Uso en el Experimento

Para sacar provecho del experimento de análisis de comportamiento de la persistencia:

1. **Apertura paralela:** Abre las variables `variante-01-memoria/` y `variante-03-sessionstorage/` en dos pestañas diferentes.
2. **Creación con Meses:** Registra un cobro a "6 meses" en ambas aplicaciones para visualizar la propagación de cuotas (ej. `1/6`, `2/6`) en el calendario y lista a lo largo de los meses.
3. **Prueba de Fuego (F5):** Refresca la ventana de la Memoria. Verás que los datos desaparecen irrevocablemente del modelo DOM, mientras que Session Storage sobrevive íntegro.
4. **Ciclo final:** Cierra por completo la pestaña de Session Storage y vuelve a entrar localmente al enlace, notarás que tus datos ahora fueron eliminados porque el hilo conductor de la sesión murió. Si usaras IndexedDB (`variante-04`), el archivo se hubiera guardado permanentemente incluso apagando la PC.
