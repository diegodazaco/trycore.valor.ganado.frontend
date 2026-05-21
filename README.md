# Trycore — Dashboard EVM (Frontend)

Aplicación web desarrollada en **Angular 17** para la visualización y gestión del **Earned Value Management (EVM)**. Permite al líder de proyecto registrar actividades, consultar indicadores EVM calculados en tiempo real y analizar el estado del proyecto de un vistazo.

---

## Tabla de contenidos

1. [Requisitos previos](#requisitos-previos)
2. [Instalación](#instalación)
3. [Ejecución en desarrollo](#ejecución-en-desarrollo)
4. [Configuración del entorno](#configuración-del-entorno)
5. [Funcionalidades del dashboard](#funcionalidades-del-dashboard)
6. [Estructura del proyecto](#estructura-del-proyecto)

---

## Requisitos previos

| Herramienta | Versión mínima |
|-------------|---------------|
| Node.js     | 18.x          |
| npm         | 9.x           |
| Angular CLI | 17.x          |

> El backend debe estar corriendo antes de iniciar el frontend. Ver repositorio `trycore.valor.ganado.backend.net`.

---

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/diegodazaco/trycore.valor.ganado.frontend.git
cd trycore.valor.ganado.frontend

# Instalar dependencias
npm install
```

---

## Ejecución en desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`.

> El servidor de desarrollo recarga automáticamente al detectar cambios en los archivos fuente.

---

## Configuración del entorno

La URL del backend se configura en `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api',
};
```

Ajusta `apiUrl` si el backend corre en un host o puerto diferente.

---

## Funcionalidades del dashboard

| Sección | Descripción |
|---------|-------------|
| **Selector de proyecto** | Cambia entre proyectos existentes o crea uno nuevo |
| **Banner de estado** | Indicación visual inmediata: 🟢 Bien · 🟡 Riesgo · 🔴 Alerta crítica |
| **Tarjetas KPI** | BAC, PV, EV, AC con color según rendimiento |
| **CPI y SPI** | Índices de desempeño con semáforo de color |
| **CV, SV, EAC, VAC** | Variaciones y estimaciones consolidadas del proyecto |
| **Gráfica de barras** | Comparación de PV vs EV vs AC por actividad |
| **Tabla de actividades** | Todos los indicadores EVM por actividad con acciones de edición y eliminación |
| **Formularios modales** | Creación y edición de proyectos y actividades con validación |

### Interpretación de indicadores

| Indicador | Verde (≥ 1) | Amarillo (0.8 – 1) | Rojo (< 0.8) |
|-----------|-------------|---------------------|---------------|
| **CPI**   | Bajo presupuesto | En riesgo | Sobre presupuesto |
| **SPI**   | Adelantado | En riesgo | Retrasado |

---

## Estructura del proyecto

```
src/
├── environments/
│   └── environment.ts                  # URL base de la API
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   ├── project.model.ts        # Interfaces de proyecto
│   │   │   └── activity.model.ts       # Interfaces de actividad e indicadores EVM
│   │   └── services/
│   │       └── evm-api.service.ts      # Cliente HTTP para el backend
│   ├── features/
│   │   └── dashboard/
│   │       ├── dashboard.component.ts  # Componente principal (estado y lógica)
│   │       ├── dashboard.component.html
│   │       └── components/
│   │           ├── evm-chart.component.ts       # Gráfica PV / EV / AC (Chart.js)
│   │           ├── activities-table.component.ts # Tabla de actividades e indicadores
│   │           ├── activity-form.component.ts   # Modal de creación/edición de actividad
│   │           └── project-form.component.ts    # Modal de creación/edición de proyecto
│   └── shared/
│       └── pipes/
│           └── json-sum.pipe.ts        # Pipe utilitario para sumar campos de un array
└── styles.css                          # Estilos globales con Tailwind CSS
```
