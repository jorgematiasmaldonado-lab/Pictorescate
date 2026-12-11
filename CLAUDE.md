# Instrucciones para Claude Code · PictoRescate

Autor del proyecto: **Maldonado Jorge Matias** · JMM Gestiones & Tecnología.

## Reglas del proyecto
- Todo en **español**: código, comentarios, interfaz, mensajes de commit y documentación.
- Nunca subir al repositorio datos personales (padrones, DNI, teléfonos, listas de personal o de clientes), contraseñas ni claves secretas.
- Agregá acá las reglas propias de este proyecto.

## Seguridad (obligatorio en cada cambio)
- Todo texto que venga de una persona o de la base de datos se muestra con `esc()` o con `textContent`. Nunca usar `innerHTML` con texto sin limpiar.
- Nada de código dentro de etiquetas `<script>` en los HTML ni atributos como `onclick=`: todo el código va en `app.js` (la app) o `admin.js` (el panel). La política de seguridad de contenido (CSP) bloquea el código en línea.
- Si se suma un servicio externo nuevo, agregar su dominio a la CSP (`<meta http-equiv="Content-Security-Policy">`) en `index.html` o `admin.html`.
- Nunca enviar a Firebase datos de pacientes, de las conversaciones ni números de teléfono. Solo contadores anónimos.
- Al cambiar `app.js` o `index.html`, subir el número de `VERSION` en `sw.js` para que los celulares se actualicen.

## Al terminar cada sesión de trabajo
Actualizá **`ESTADO.md`** (es lo que lee Jarvis para informar cómo va el proyecto).
Si no existe, crealo copiando la plantilla de
https://github.com/jorgematiasmaldonado-lab/J.A.R.V.I.S/blob/main/docs/plantillas/ESTADO.md
1. **Última actualización:** fecha de hoy.
2. **Avance:** porcentaje y fase actual, con el formato `**NN %** · **Fase N — Nombre.**`
3. **Último trabajo hecho:** 3 a 6 viñetas concretas de esta sesión.
4. **Pendientes:** tildar lo terminado (`- [x]`), agregar lo nuevo (`- [ ]`).
5. **Problemas conocidos:** agregar o quitar.
6. **Próximos pasos:** lo siguiente que conviene hacer.
Escribilo en frases cortas que se entiendan leídas en voz alta.
No pongas en ESTADO.md datos personales, contraseñas, claves ni datos de clientes.
