# Changelog

Cronología retrospectiva ilustrativa de las funcionalidades del proyecto; las fechas representan etapas de referencia y no commits históricos.

## 2026-12-02 · v2.8
- Historial, perfil y borrador activo persistentes entre sesiones y actualizaciones del mismo origen.
- Migración de borradores de la sesión anterior cuando todavía están disponibles.
- Panel Debug con respaldo ZIP portable, importación, estadísticas, errores, cuota y solicitud de persistencia.
- Saltos manuales de línea en preview y exportación, incluida la secuencia literal de barra invertida y n.
- Aviso de exportación rojo y más visible.

## 2026-12-02 · v2.7.3
- Mayor tolerancia de carga y espera por inactividad de cada clip durante la exportación, sin límite rígido de tiempo total.
- Pausa y reanudación automática de reproducción y grabación al cambiar de pestaña.
- Errores persistentes con fase y número del clip.
- Métricas de duración, tamaño, codificación, capacidad estimada del dispositivo y tiempo de procesamiento por intento, en historial temporal.

## 2026-12-02 · v2.7.2
- Paneles visibles de ajustes visuales y configuraciones del reel, con etiqueta de ajustes opcionales.
- Color y opacidad globales de capa translúcida, activación por clip y selección global.
- Limpiar textos conserva el estilo; elegir un color de fondo desde Sin fondo activa la caja.
- Número de versión al pie de página.

## 2026-12-02 · v2.7.1
- Hasta 30 clips en Secuencia y Anuncios, con lectura secuencial de metadatos.
- Botón Limpiar textos y CTA en cada reel, con estilo sin fondo.
- Texto vacío u ocupado solo por espacios no dibuja fondo ni texto en la preview o exportación.

## 2026-12-02 · v2.7
- Vista previa que acompaña el desplazamiento y ajustes visuales al comienzo de la edición.
- Copia de duración junto al recorte del primer clip.
- Edición del material sin perder los ajustes del reel ni consumir otro crédito.
- Borrador temporal recuperable con sessionStorage e IndexedDB, navegación protegida y opción Nuevo reel.

## 2026-12-02 · v2.6
- Nuevo formato Anuncios (beta), basado en Secuencia.
- Zoom progresivo y de impacto por clip, velocidad 0,8× a 2× y capa de color con opacidad.
- Barra de progreso realista o de retención sobre la duración total del anuncio.
- Cálculo de duración, transiciones y exportación según la velocidad de cada clip.

## 2026-11-29 · v2.5
- CTA opcional en el último clip, flecha, emojis y animación.
- Descarga repetida sin reprocesar y detección de cambios.

## 2026-11-25 · v2.4
- Duración entera por clip y copia global.
- Transiciones por unión y progreso de exportación.
- Entrada de texto con latido.

## 2026-11-18 · v2.3
- Calidad configurable: 8, 12 y 20 Mbps.
- Carga y liberación progresiva de clips.

## 2026-11-10 · v2.2
- Fundido cruzado, deslizamiento y zoom suave con GSAP.
- Duración de transición y mezcla gradual de audio.

## 2026-11-04 · v2.1
- Recorte por duración, audio y tipografías.
- Texto con caja, contorno, sombra o fondo transparente.

## 2026-10-30 · v2.0
- Separación de datos mediante router de API y archivos JSON simulados.
- Recursos de hooks, perfiles e historial preparados para migración a una API remota.

## 2026-10-12 · v1.3
- Secuencia de hasta diez clips, orden y frase por clip.
- Descripción única y exportación de un Reel.

## 2026-09-16 · v1.2
- Exportación local vertical mediante Canvas y MediaRecorder.
- Edición de posición, tamaño y color.

## 2026-08-20 · v1.1
- Perfil comercial y configuración de CTA.
- Dos créditos diarios y formato B-roll.

## 2026-07-15 · v1.0
- Maqueta inicial y flujo de creación diaria.

## Próximas mejoras
- Evaluar un editor/servicio JSON con validación e historial de versiones.
- Incorporar más de 1000 hooks, selección aleatoria y adaptación con IA.
- Registrar hooks utilizados por perfil y evitar repeticiones.
- Autenticación, membresías y persistencia mediante API remota.
