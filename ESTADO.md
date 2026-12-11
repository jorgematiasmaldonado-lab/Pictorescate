# ESTADO · PictoRescate

> Archivo que leen Jarvis y Claude Code para saber cómo va el proyecto.
> Lo actualiza Claude Code al final de cada sesión de trabajo (ver `CLAUDE.md`).
> Primera versión armada por Claude Code a partir del código y los commits. El porcentaje es una estimación: corregilo si no coincide.

**Autor:** Maldonado Jorge Matias
**Última actualización:** 11/12/2026

## Descripción
App de comunicación con pictogramas entre rescatistas y pacientes con dificultades para comunicarse. Para el Departamento de Psicología de la Emergencia de Bomberos de Bialet Massé.

## Avance
**92 %** · **Fase 3 — Activación por código y estadísticas.**

## Último trabajo hecho
- La app pide un código por cuartel la primera vez que se abre.
- Cuenta en forma anónima cuántas veces se abre y qué herramientas se usan.
- Nunca envía datos de pacientes ni de las conversaciones.
- Panel de administración con códigos, límites por cuartel y gráficos de uso.
- Reglas de seguridad de Firebase: solo los administradores ven los números.

## Pendientes
- [x] Activación por código y estadísticas de uso.
- [ ] Pegar las reglas de seguridad en la consola de Firebase.
- [ ] Autorizar el dominio de GitHub Pages en Firebase.
- [ ] Dar de alta al administrador y crear los primeros códigos.
- [ ] Mudar la app a Firebase Hosting y poner el repositorio en privado.
- [ ] Probar en un simulacro con la coordinadora del departamento.

## Problemas conocidos
- Los subtítulos y el dictado necesitan internet.
- La activación necesita internet la primera vez.
- Las preguntas escritas a mano no se traducen; solo las frases listas.

## Próximos pasos
- Terminar la configuración de Firebase y repartir los códigos a los cuarteles.
