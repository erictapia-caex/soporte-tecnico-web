# SOPORTE TÉCNICO CAT · Reglas de Eric para trabajar en la app

Orden de Eric (25-12-2026). Se cumple SIEMPRE, en cada sesión que trabaje en la app:

1. **Antes de subir cualquier cambio a GitHub, tomar la versión actual de GitHub**
   (`erictapia-caex/soporte-tecnico-web`, rama `main`) y hacer el cambio sobre esa versión.
   Nunca subir un `index.html` viejo, guardado de antes, porque borra lo que otras
   sesiones ya subieron. Lo mismo con la copia de la app en Claude (artifact
   "SOPORTE TÉCNICO CAT"): antes de actualizarla, leer la versión actual.

2. **No borrar nunca los avisos de actualización** que están al final de `index.html`:
   - `avisoVersionNueva`: cuadro rojo con borde verde y letras con contorno negro,
     "ACEPTAR NUEVA ACTUALIZACIÓN". Sale con la app abierta cuando se sube un cambio.
   - `avisoActualizada`: recuadro verde "✅ App actualizada". Sale una vez al abrir
     la app después de un cambio.

   Antes de subir, revisar que `index.html` tenga los dos (buscar `avisoVersionNueva`
   y `avisoActualizada`). Si falta alguno, volver a ponerlo antes de subir.
