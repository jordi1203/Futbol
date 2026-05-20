# ⚽ Gestor Deportivo CD Xeraco

¡Bienvenido al sistema de administración oficial de la delegación del **CD Xeraco**! Esta es una aplicación web multi-página premium y moderna construida con tecnologías nativas rápidas (HTML5, CSS3, JavaScript) diseñada específicamente para llevar el control de la plantilla, tácticas, equipaciones y estadísticas detalladas de tus partidos.

No requiere de complejas bases de datos en la nube ni de costosas instalaciones: funciona de forma local y persistente en el navegador del usuario utilizando **`localStorage`**, lo que garantiza velocidad máxima, compatibilidad móvil absoluta y privacidad total.

---

## 🚀 Cómo Empezar a Usarlo

¡Es extremadamente fácil! Puedes iniciar la aplicación de dos maneras:

### Opción A (La más rápida)
1. Navega a la carpeta del proyecto.
2. Haz doble clic en el archivo **`index.html`** para abrir el panel de control directamente en tu navegador favorito (Chrome, Edge, Firefox, Safari).

### Opción B (Servidor de Desarrollo Local)
Si deseas servirlo a través de un servidor HTTP local para facilitar el testeo móvil en tu misma red Wi-Fi:
- Ejecuta `npx serve` o cualquier servidor web estático simple (como el Live Server de VS Code) sobre la carpeta del proyecto.

---

## 📂 Estructura de Módulos (Multi-Página)

La plataforma está estructurada en páginas dedicadas, facilitando la organización del código y mejorando el rendimiento en todo tipo de dispositivos:

1. **`index.html` (Dashboard)**: 
   - El panel general del delegado. Muestra métricas agregadas de la temporada (goles a favor, asistencias, tarjetas y partidos), un historial interactivo de partidos disputados con opción de eliminar/corregir, y calcula de forma automatizada al **"Jugador Estrella"** (mayor producción ofensiva de goles + asistencias) rindiéndole un homenaje visual.
2. **`plantilla.html` (Plantilla y Equipaciones)**:
   - **Administración**: Añade nuevos jugadores indicando su nombre, apodo para la camiseta, dorsal y posición principal. Soporta la **subida directa de fotos de perfil** convirtiendo la imagen a un formato Base64 ultra-liviano que se almacena en tu base de datos de navegador.
   - **Fichas Estadísticas**: Haz clic en cualquier jugador para abrir su ficha detallada, que muestra sus estadísticas exactas acumuladas y su historial de participaciones partido por partido (con minutos jugados y sucesos).
   - **Diseñador de Equipaciones**: Diseña y edita los colores oficiales de la equipación local, visitante y de portero de manera interactiva. Puedes elegir entre color liso, rayas verticales o bandas horizontales. ¡Los cambios se aplican al instante en todo el sitio web!
3. **`tactica.html` (Pizarra Táctica y Alineaciones)**:
   - **Alineación Inicial**: Visualiza el campo de juego y haz clic en los círculos/jugadores en cancha para cambiarlos o intercambiarlos fácilmente con los suplentes de la lista de convocatoria.
   - **Formaciones Estándar**: Carga alineaciones clásicas como el 4-4-2, 4-3-3, 3-5-2 y 4-2-3-1 en un clic, acomodando los dorsales sobre el césped de forma automática.
   - **🛠️ Creador "Nueva Formación" a tu gusto**: Pulsa el botón "Nueva Formación", introduce un nombre personalizado (ej. *3-4-3 Ultra Ofensiva Xeraco*) y arrastra y suelta (Drag & Drop) las 11 posiciones por todo el mapa del campo como lo desees. Al guardar, esta táctica estará disponible en tu menú desplegable permanentemente.
4. **`partido.html` (Control de Partido)**:
   - **Consola en Vivo**: Cronómetro interactivo que simula el partido a velocidad rápida (1 min de juego por segundo, con botones para ajustar el tiempo). Registra los sucesos al instante en caliente: goles (con anotador y asistente del menú), tarjetas amarillas/rojas y cambios de jugadores (sustituciones). Al hacer una sustitución, el sistema cambia al jugador en cancha por el de la banca en tiempo real y registra los minutos jugados de manera automática.
   - **Planilla Diferida (Post-Partido)**: Si no deseas registrar el partido minuto a minuto en vivo, cambia a esta pestaña al terminar tu encuentro. Solo debes ingresar los datos generales, resultado y rellenar la tabla manual de minutos y sucesos por jugador.
5. **`rankings.html` (Rankings de Líderes)**:
   - Tablas de clasificación premium de la temporada con visualización de medallas virtuales para las categorías de **Pichichi (Goles)**, **Líder de Asistencias**, **Maratonianos (Minutos jugados)** e indexador de **Disciplina (Tarjetas)**.

---

## 💾 Copias de Seguridad y Resguardo de Datos

Para que nunca pierdas el control de tu temporada ante un formateo accidental del dispositivo o limpieza de caché del navegador, la plataforma integra un sistema de importación y exportación de archivos en la barra lateral:

- **Exportar Copia**: Descarga un archivo en formato `.json` a tu computadora o teléfono con la base de datos completa de tu equipo (plantilla, fotos de perfil, partidos jugados, tácticas personalizadas e historial).
- **Importar Copia**: Selecciona un archivo `.json` de copia de seguridad previamente guardado para restaurar instantáneamente el sistema a ese punto.

---

## 💡 Consejos de Uso para el Delegado
- **Pre-inicialización**: La aplicación ya viene cargada de fábrica con **12 jugadores de ejemplo realistas del CD Xeraco** y **2 partidos simulados** para que puedas navegar por los rankings y ver cómo interactúa el sistema desde el primer segundo.
- **Dorsales Únicos**: La aplicación te advertirá si intentas añadir un jugador con un dorsal que ya esté en uso para evitar confusiones en las camisetas tácticas.
- **Cierre de Cambios**: Cuando finalizas un partido en vivo, el sistema calcula de forma exacta los minutos de los titulares y suplentes basándose en los minutos exactos de sus cambios registrados en la línea de tiempo.
