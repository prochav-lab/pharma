# pharma
construir una pagina web de ingreso de ordenes de trabajo basándose en el archivo adjunto
Trabajó durante 5min 3s
Creé la página de ingreso de órdenes basada en la planilla: incluye identificación, tipo y tiempos de mantenimiento, datos del equipo, causa raíz, afectación a producción, lista de seguridad e informe técnico.

[Descargar o abrir la página HTML](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html)

El formulario guarda el borrador en el navegador y permite imprimir o guardar como PDF. La previsualización integrada bloqueó la apertura del archivo local.
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
cambiar la causa raiz por un combo menu
Trabajó durante 24s
Cambié Causa raíz a un menú desplegable de selección única con las siete opciones de la planilla.

[Orden de trabajo actualizada](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html)
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
las ordenes ingresadas queden almacenadas en un archivo excel
Trabajó durante 3min 13s
Actualicé la página para guardar las órdenes en un archivo Excel .xlsx. En el primer guardado, el navegador pedirá elegir dónde crear el archivo; después, cada guardado actualizará ese mismo libro. También agregué una opción para descargar una copia con todas las órdenes.

[Descargar la página actualizada](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html)
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
generar este sitio web con una base de datos
Trabajó durante 2min 41s
La página ahora guarda las órdenes en una base SQLite. El número de OT identifica cada registro: guardar otra orden con el mismo número la actualiza. También conserva la opción de descargar las órdenes registradas como .xlsx.

Para iniciar el sitio, ejecuta [Iniciar-ordenes.bat](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/Iniciar-ordenes.bat) y abre http://127.0.0.1:3030. La base se creará en data\ordenes-trabajo.sqlite al iniciar el servidor por primera vez. Requiere Node.js 24; [LEEME.txt](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/LEEME.txt) incluye los pasos.

Archivos: [sitio web](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html) · [servidor y base de datos](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/server.js)
Vista previa webSitio webAbrirAbrir
convertir a linux server con base de datos
Trabajó durante 2min 6s
Preparé la aplicación para Linux con SQLite, un instalador y un servicio systemd. El instalador requiere Node.js 24 y acceso sudo; al ejecutarlo, configura el sitio para que arranque con el servidor y se reinicie si falla.

Los archivos están en [la carpeta de la aplicación](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs). Para instalarla, copia esa carpeta al servidor y sigue los pasos de [LEEME.txt](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/LEEME.txt). El instalador es [instalar-linux.sh](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/instalar-linux.sh); la base de datos se creará en /var/lib/ordenes-trabajo/ordenes-trabajo.sqlite.

El servicio queda limitado a localhost por defecto. Para que otros equipos accedan al sitio, habrá que configurarlo detrás de un proxy inverso con HTTPS.
en la página web
El campo Número de OT debe ser autonumerado
antes del ítem 04 Informe técnico colocar un ítem Descripción de problema con un campo de texto largo
en el campo Técnico responsable hacer un combo menú con las siguientes opciones:
Sebastián Saavedra
Eduardo Silva
Omar Ramírez
Ignacio Toro
Pablo Rocha
Herman Peña
Trabajó durante 3min 31s
Actualicé la página para que el número de OT se asigne automáticamente al guardar. También agregué Descripción del problema antes del informe técnico y el menú Técnico responsable con los seis nombres indicados. La descripción nueva se incluye en la base de datos y en la exportación Excel.

Archivos actualizados: [página web](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html) y [servidor](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/server.js). Para aplicar los cambios en el servidor Linux, copia ambos archivos y vuelve a ejecutar [instalar-linux.sh](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/instalar-linux.sh).
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
en el item 05 informe técnico despues del detalle de la intervencion agregar una grilla para materiales que tenga los siguientes datos:
Codigo
Descripción
Cantidad
Valor Unitario
Total (multiplicar Cantidad por Valor Unitario)
y al final de la grilla un total de materiales (suma de totales)
Trabajó durante 2min 31s
Agregué la grilla de materiales al ítem 05, debajo del detalle de la intervención. Incluye Código, Descripción, Cantidad, Valor Unitario y Total; cada subtotal se calcula como cantidad × valor unitario y al final se suma el total de materiales. Las líneas y el total también se guardan con la orden y se incluyen en el Excel exportado.

Actualicé [la página web](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html). Para aplicarlo en Linux, copia el archivo al servidor y vuelve a ejecutar [el instalador](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/instalar-linux.sh).
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
los campos "Tiempo de detención" y "Tiempo empleado" convertir formato a Hora
El campo "Tiempo empleado" debe ser calculado entre la diferencia de "Hora de término" y "Hora de inicio"

para el campo "Técnico responsable" Crear una tabla con los campos Técnicos y Valor Hora

Técnicos		Valor hora
Sebastián Saavedra	5000
Eduardo Silva		4500
Omar Ramírez		4000
Ignacio Toro		3000
Pablo Rocha		4000
Herman Peña 		6000


agregar el campo Total por horas que es la multiplicación entre el valor hora del técnico seleccionado y "Tiempo empleado"

después del campo técnico responsable agregar un campo para Técnico asistente con un campo de Total por horas que es la multiplicación entre el valor hora del técnico seleccionado y "Tiempo empleado"

Sumar loe tres totales y dejarlo como Total de orden de trabajo
Trabajó durante 2min 36s
Actualicé el formulario:
- Tiempo de detención usa formato HH:MM.
- Tiempo empleado se calcula con la diferencia entre hora de inicio y término.
- La tabla de tarifas muestra los seis técnicos y sus valores por hora.
- Técnico responsable y Técnico asistente tienen su propio selector, valor hora y total por horas.
- Total de orden de trabajo suma materiales y ambos totales por horas.
- Los nuevos datos también se guardan en la base y se incluyen en el Excel.
[página web actualizada](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html)
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
quitar tabla Tarifa por técnico
quitar campo Valor hora técnico responsable de página web, mantener en exportación a excel
quitar campo Valor hora técnico asistente  de página web, mantener en exportación a excel 
Trabajó durante 39s
Quité la tabla Tarifa por técnico y los campos Valor hora técnico responsable y Valor hora técnico asistente de la página. Las tarifas siguen usándose en los cálculos y permanecen en la exportación Excel.

[página web actualizada](C:/Users/Pablo_Rocha/Documents/Codex/2026-12-14/co/outputs/ordenes-trabajo.html)
Ingreso de órdenes de trabajo · PharmaCorpSitio webAbrirAbrir
Se editó ordenes-trabajo.html+3-4Ver cambiosDeshacerVer cambios
