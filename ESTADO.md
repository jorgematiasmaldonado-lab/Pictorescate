# ESTADO · PictoRescate

> Archivo que leen Jarvis y Claude Code para saber cómo va el proyecto.
> Lo actualiza Claude Code al final de cada sesión de trabajo (ver `CLAUDE.md`).
> Primera versión armada por Claude Code a partir del código y los commits. El porcentaje es una estimación: corregilo si no coincide.

**Autor:** Maldonado Jorge Matias
**Última actualización:** 13/12/2026

## Descripción
App de comunicación con pictogramas entre rescatistas y pacientes con dificultades para comunicarse. Para el Departamento de Psicología de la Emergencia de Bomberos de Bialet Massé.

## Avance
**93 %** · **Fase 3 — Activación por código y estadísticas.**

## Último trabajo hecho
- Se sumó el registro anónimo de uso para el Panel JMM: visitas, errores, dispositivo y horario.
- No guarda datos personales: solo un código al azar por dispositivo.
- Si no hay internet, la visita no se registra y la app funciona igual.
- Versión de la app subida para que los celulares tomen el cambio.

## Pendientes
- [x] Activación por código y estadísticas de uso.
- [x] Configurar Firebase: reglas, dominio, administrador y primeros códigos.
- [x] Llamar a un familiar desde la app.
- [ ] Mudar la app a Firebase Hosting y poner el repositorio en privado.
- [ ] Probar en un simulacro con la coordinadora del departamento.

## Problemas conocidos
- Los subtítulos y el dictado necesitan internet.
- La activación necesita internet la primera vez.
- Las preguntas escritas a mano no se traducen; solo las frases listas.

## Próximos pasos
- Terminar la configuración de Firebase y repartir los códigos a los cuarteles.
