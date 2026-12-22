# Rutina sentada · 60 días

Proyecto personal, sin ánimo de lucro, publicado como muestra. PWA pensada para el móvil: un plan de 60 días de tren superior y core, sentado y con mancuernas ligeras.

**Web:** https://blopeznet.github.io/entrenamiento/

> No es consejo médico ni un programa profesional. Consulta a un sanitario antes de entrenar, sobre todo si tienes una lesión o usas electroestimulación (EMS).

## Funciones

- Series como botones grandes; el descanso arranca solo (con sonido y vibración donde el navegador lo permite).
- Vistas Entreno, Lista del día y Progreso (rejilla de 60 días).
- Diagrama, tempo, instrucciones y vídeo de cada ejercicio.
- "Días ya completados": marca de golpe los primeros N días.
- Ajustes: descarga del entrenamiento en Markdown, para pedir a una IA rutinas o ejercicios nuevos.
- La pantalla no se apaga durante el entreno, si el navegador lo permite.
- Instalable en la pantalla de inicio y usable sin conexión.

## Plan

| Días | Fase | Bloques |
| --- | --- | --- |
| 1–14 | Adaptación | Base |
| 15–30 | Consolidación | A (impares) / B (pares) |
| 31–45 | Progresión | A / B |
| 46–60 | Refuerzo final | A / B |

Cada 10 días hay una sesión ligera de descarga.

## Privacidad

Sin cuentas, sin analítica y sin servidor. El progreso se guarda solo en el `localStorage` de tu navegador. Los enlaces de vídeo abren YouTube.

## Usar en el móvil

Abre la web y elige **Añadir a pantalla de inicio**. En iOS la app instalada tiene su propio almacenamiento, separado de Safari: marca el progreso dentro de ella.

## Desarrollo

Vite + React + TypeScript.

```bash
npm install
npm run dev      # --host: accesible desde el teléfono en la misma red
npm test
npm run build
```

## Estructura

- `src/data` ejercicios · `src/assets/diagrams` diagramas
- `src/domain` calendario y progreso (lógica pura)
- `src/hooks` estado, temporizador, pantalla encendida
- `src/components` un `.tsx` + `.css` por componente

## Despliegue

Cada push a `main` pasa los tests, compila y publica en GitHub Pages (`.github/workflows/deploy.yml`).
