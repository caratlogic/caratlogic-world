## Resumen

Un portal de clientes suele encajar mejor cuando varios compradores consultan un stock que cambia. Una lista enviada por correo puede ser útil para una operación puntual o cuando el comprador necesita trabajar sin conexión, pero solo representa el estado aprobado en el momento de exportarla. En el caso ficticio SHR-056, una hoja de las 09:00 incluye D-056 y, a las 11:00, el diamante queda reservado. Si alguien abre el archivo reenviado a las 14:00, seguirá viendo la lista anterior. El canal no reemplaza el control comercial: confirma el estado en el sistema de inventario antes de comprometer una piedra y comprueba qué datos y precios se muestran a cada comprador.

## La pregunta no es solo cómo entregar una lista

Cuando el inventario cambia varias veces a lo largo del día, compartir un listado y confirmar una venta son tareas diferentes. Una hoja enviada por correo puede ser exacta a la hora de exportación y dejar de representar las existencias antes de que el destinatario la abra. Un portal puede ofrecer una consulta más actual, siempre que se haya publicado el estado revisado, se haya comprobado la actualización y el comprador esté viendo el registro y la cuenta correctos. No conviene dar por supuesta la frecuencia de actualización ni deducirla de la apariencia de la página.

También cambia el tipo de control que necesita el mayorista. En una exportación, puedes limitar las columnas y las referencias al preparar el envío. Una vez entregado el archivo, el destinatario puede conservar una copia. En un portal, puedes probar qué ve cada cuenta y ajustar el acceso según las opciones disponibles, pero esto no recupera archivos que ya se descargaron. La elección depende del ritmo de cambio, de la necesidad de trabajar sin conexión y de cuánta información específica recibe cada comprador.

Conviene distinguir visibilidad y capacidad de hacer un compromiso. Ver un diamante en una lista o un portal no significa que esté reservado. Una reserva tampoco equivale a un presupuesto aceptado, una factura emitida ni una venta. Deja claro qué puede hacer el comprador en cada canal y qué acción interna convierte una consulta en un compromiso. Así evitas que ventas y almacén interpreten de forma distinta el mismo mensaje.

| **Necesidad** | **Portal de clientes** | **Hoja enviada por correo** |
|---|---|---|
| Consultas repetidas | Permite volver a una vista autorizada | Cada archivo representa una exportación distinta |
| Cambios de disponibilidad | Requiere verificar que se publicó y se muestra el cambio | El archivo anterior no se actualiza |
| Uso sin conexión | Depende del flujo disponible | El archivo se puede conservar y consultar |
| Precios por comprador | Exige probar la configuración de cada cuenta | Exige preparar y revisar una exportación específica |
| Retirada de acceso | Comprueba qué efecto tiene sobre futuras consultas | No recupera copias ya entregadas |

## Cuándo elegir el portal

El portal resulta adecuado si el comprador necesita consultar repetidamente y la disponibilidad cambia por reservas, recepciones o ventas. Envías una referencia al canal de consulta en lugar de adjuntar otra hoja cada vez. Para que esa ventaja sea real, identifica cómo llega un cambio del sistema de inventario a la vista externa y qué hace una persona si las vistas no coinciden. El hecho de que un sitio describa inventario en directo no indica por sí solo cómo se comporta cualquier configuración, filtro, cuenta o sesión abierta.

Define qué campos, precios y referencias debe ver cada cuenta. Una vista para el comprador B puede mostrar su selección autorizada sin incluir la lista del comprador A. La comprobación requiere abrir la vista con los permisos externos de prueba, no desde el escritorio del administrador. Asegúrate de que la separación se mantiene al consultar una ficha, buscar por código, abrir un enlace directo o descargar un listado si esa opción existe. Quitar una columna de la tabla principal no sirve si el mismo dato aparece en la ficha o en el archivo descargable.

El [principio de mínimo privilegio del NIST](https://csrc.nist.gov/glossary/term/least_privilege) ofrece una referencia útil: concede solo el acceso que la tarea necesita. En este contexto, la cuenta del comprador no necesita conocer costes de adquisición, proveedores ni precios de otra empresa para evaluar el stock que se le ofrece. Aplica el mismo criterio a vendedores internos que preparan vistas de prueba y a cuentas que ya no deben acceder. La referencia ayuda a diseñar el flujo, pero no certifica su seguridad ni sustituye una comprobación propia.

## Cuándo conviene una exportación por correo

Una hoja puede ser práctica para una selección puntual, una revisión sin conexión o un comprador que incorpora una lista aprobada a su procedimiento interno. En ese caso, exporta únicamente las referencias, campos y precios que se han autorizado para ese destinatario. Indica fecha, hora, zona horaria y versión. Describe la lista como una instantánea del inventario y deja un modo claro de confirmar disponibilidad antes de que el comprador actúe con la lista. Un nombre de archivo con la fecha ayuda, pero no sustituye esa aclaración dentro del documento.

No uses columnas ocultas como método para retirar datos. Si un coste o un proveedor no debe salir, no incluyas esa información en el archivo y comprueba la copia final. Revisa todas las hojas, las columnas, los comentarios y las fórmulas que puedan arrastrar datos internos; no basta con mirar la primera pestaña. Es más fiable generar una exportación a partir de una selección de campos permitidos que copiar el libro interno y empezar a ocultar elementos. Si se incluye una instrucción de no reenviar, preséntala como condición de uso cuando proceda, no como un bloqueo técnico.

Incluso en un envío puntual, concilia la selección con el sistema antes de exportar y deja claro cómo se autorizó el precio. Un listado para revisar características no siempre necesita incluir precios; un listado destinado a preparar un pedido sí puede requerir el precio específico de la cuenta y sus condiciones. No uses el mismo archivo indistintamente para todos los contactos. Si se debe volver a emitir, genera una versión nueva y avisa cuál sustituye al listado previo, sin asumir que el anterior desaparece de todos los buzones.

## Caso SHR-056: qué ve el comprador a las 14:00

A las 09:00 se aprueba una lista XLSX para el comprador A. El archivo incluye el diamante suelto D-056 como parte de su selección. A las 11:00, D-056 queda reservado. A las 14:00, otro comprador podría abrir una copia reenviada de la hoja de las 09:00. El archivo sigue mostrando la instantánea original. No está dañado, pero tampoco es una consulta al estado actual. Si se trataba de una lista limitada al comprador A, el reenvío tampoco autoriza a otro comprador a usar sus precios o interpretar la selección como una oferta propia.

| **Hora** | **Hecho** | **Qué se puede comprobar** |
|---|---|---|
| 09:00 | Se aprueba el XLSX para el comprador A con D-056 | La lista refleja el alcance y estado al exportar |
| 11:00 | D-056 queda reservado | El cambio debe constar en el sistema de inventario |
| 14:00 | Otra persona podría abrir una copia reenviada | Sigue viendo la lista de las 09:00, no el estado revisado |

El portal autorizado, en cambio, mostraría D-056 como reservado o no disponible una vez publicado el cambio en el inventario compartido y comprobada la actualización de esa vista. Si la cuenta del comprador B no tiene D-056 en su selección, su vista no necesita mostrar la referencia para explicar la reserva. El comprador B entra en su propia cuenta y ve sus datos aprobados. La comprobación importante es que ninguna vista que deba reflejar el estado actualizado siga permitiendo interpretar D-056 como libre para otro compromiso.

Si llega una solicitud a partir de la hoja antigua, consulta el sistema de inventario antes de prometer la piedra. Comprueba la naturaleza de la reserva y quién puede cambiarla. No uses una respuesta ambigua como «hecho» si solo has confirmado que recibiste la consulta, ni emitas una factura que suponga una disponibilidad aún no verificada. Cuando corresponde ofrecer una alternativa, hazlo desde la selección autorizada del comprador que pregunta, no reenviando otra lista específica del comprador A.

## Cómo combinar los dos canales sin duplicar el problema

Una opción práctica es usar el correo para notificar que hay una selección y el portal como referencia para las consultas repetidas. El mensaje puede indicar qué se ha puesto a disposición del comprador y proporcionar el enlace autorizado. No necesita incluir otra copia de todos los precios si la finalidad es invitar a consultar la vista. Para compradores que necesitan revisar sin conexión, prepara una exportación aprobada y explica de qué momento es y por qué canal deben confirmar existencias.

Define qué fuente usará el equipo para confirmar el estado. Si un comprador recibe un correo, abre una hoja y visita el portal, puede encontrar tres textos distintos si cada canal se mantiene por separado. Evita presentar el correo y el archivo como alternativas igual de actuales. Usa un mensaje claro al emitir la exportación: «Instantánea generada a la hora indicada. Confirma disponibilidad antes de comprometer el pedido». Si la lista se remite en otra zona horaria, incluir la zona evita que alguien compare las horas como si fueran locales.

El criterio también sirve para los precios. Si la cuenta del comprador B tiene su propio precio autorizado, evita incluir en el correo un precio copiado de una vista general o de la hoja del comprador A. Un enlace no corrige una frase errónea en el cuerpo del mensaje ni un adjunto equivocado. Antes de activar un flujo híbrido, haz una prueba con dos cuentas que deban ver precios y selecciones distintos y comprueba el mensaje y la vista de cada destinatario.

## Pruebas de acceso, descarga y cambio de estado

Haz una prueba con una cuenta A, una cuenta B y una sesión sin acceso, según corresponda. Comprueba que cada una ve las referencias, los precios y los campos autorizados. Si existe descarga, abre el archivo y revisa todas sus hojas y campos con la misma regla de privacidad utilizada en el portal. Prueba también qué sucede si se abre un enlace desde una sesión distinta. El acceso correcto desde la cuenta esperada no demuestra qué ocurre cuando otra persona recibe el enlace.

Después, simula el cambio de estado del ejemplo en un entorno de prueba: D-056 aparece disponible en la vista A, se registra una reserva en inventario y se verifica el momento en que el cambio se refleja externamente. Comprueba el comportamiento de una pestaña abierta y de una consulta nueva. Documenta el paso que sigue el equipo si la vista no coincide con el registro interno. No prometas actualización automática, manual o inmediata hasta haberlo comprobado para ese flujo.

Si se retira un permiso, verifica qué deja de funcionar desde la cuenta externa y qué puede haber quedado fuera de tu control. Una descarga anterior sigue existiendo; una hoja adjunta puede haber sido reenviada. Que el acceso al portal se cierre no implica que el comprador haya perdido una copia local. Para contenido que no debe salir, la decisión más segura se toma antes de permitir que figure en una exportación o descarga, no después de revocar el acceso.

## Qué evidencia conservar sin acumular copias innecesarias

Anota quién aprobó la selección, la fecha y hora con zona horaria, el comprador autorizado y la versión de la vista o del archivo cuando corresponda. Conserva constancia del estado revisado antes de confirmar un compromiso y de quién procesó el cambio. Eso facilita resolver preguntas sobre una lista antigua sin tratar cada archivo como un registro de stock activo. También ayuda a distinguir si hubo un problema de publicación, un envío incorrecto o una solicitud posterior basada en una instantánea que ya había quedado desactualizada.

Define por separado el modo en que el equipo comunicará una incidencia. Si se envía una selección incorrecta, identifica el archivo y los datos afectados, conserva la evidencia pertinente y deriva la revisión a la persona responsable antes de distribuir más versiones. Si lo ocurrido es simplemente que una reserva posterior cambió la disponibilidad, confirma el estado actual y explica el carácter de instantánea del archivo. No atribuyas al destinatario un reenvío que no has comprobado ni presentes una sustitución como si borrara el envío anterior.

## Qué probar en Carat Logic

La [página principal de Carat Logic](/es) describe un portal de clientes con inventario en directo y opciones de visibilidad de precios. La [página de inventario](/es/inventory) describe enlaces de stock con marca que permiten compartir una selección sin mostrar internamente datos de proveedor o coste al comprador. Son funciones para evaluar en el marco de tus permisos, datos y flujo real. Antes de usarlas con clientes, comprueba cómo se publica un cambio, qué muestran las cuentas y qué se puede descargar o retirar en tu configuración.

En una [demostración de Carat Logic](/es/contact-us?tab=demo), lleva una selección ficticia para dos compradores y un listado fechado como el del caso SHR-056. Simula una reserva tras la exportación, abre ambas cuentas por separado y revisa las diferencias entre el estado externo y la copia descargada. Elige el canal que deja claro qué puede ver cada comprador y cómo se confirma la disponibilidad antes de comprometer D-056.

## Preguntas frecuentes

### ¿Es mejor un portal para compartir stock mayorista de diamantes?

Suele ser mejor para consultas reiteradas sobre un stock que cambia. Verifica primero el acceso por cuenta, la publicación de cambios y el estado que se muestra al comprador.

### ¿Cuándo tiene sentido enviar una hoja por correo?

Para una selección puntual o una revisión sin conexión, si puedes limitar el archivo a datos aprobados. Identifica destinatario, fecha, hora, zona horaria y versión, y aclara cómo confirmar el stock.

### ¿Por qué la hoja de las 09:00 sigue mostrando D-056?

Porque es una instantánea. La reserva de las 11:00 no modifica un archivo ya entregado. A las 14:00 ese archivo sigue mostrando el estado original de la exportación.

### ¿El portal muestra un cambio en cuanto registro una reserva?

No lo presupongas. Comprueba cuándo se publica el cambio en el inventario compartido y cuándo lo ve la cuenta autorizada. Usa el sistema de inventario para confirmar el estado.

### ¿Puedo ocultar costes o proveedores en columnas del XLSX?

Ocultarlas no es retirarlas. Genera el archivo sin los campos restringidos y comprueba el libro final antes de compartirlo.

### ¿Puedo usar la misma lista para compradores A y B?

Solo si ambas cuentas tienen autorizados todos los mismos datos y precios. En SHR-056 la hoja se aprueba para A; B debe consultar su propia selección.

### ¿Retirar un permiso elimina las copias descargadas?

No. Puedes comprobar el efecto sobre consultas futuras, pero una retirada de acceso no borra una copia que el comprador ya descargó o recibió.

### ¿Un diamante visible en el portal está reservado para mí?

No necesariamente. Una vista de stock no equivale a una reserva. Confirma el estado y qué acción crea el compromiso antes de darlo por hecho.

### ¿Qué ventaja tiene notificar por correo y compartir por portal?

El correo avisa de que hay una selección; el portal sirve para consultarla con la cuenta apropiada. Así puedes evitar otra copia con datos que podrían cambiar, siempre que el acceso se verifique.

### ¿Qué debo conservar para revisar una incidencia de disponibilidad?

La versión y hora de la exportación, el destinatario aprobado, el estado del inventario al hacer la comprobación y el registro del cambio. Distingue esa evidencia de una reserva o una venta.
