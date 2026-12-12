## Resumen

Para conciliar un traslado de diamantes, coteja las piedras que salieron con las que el destino identificó y aceptó. Hazlo por línea, no solo por número de paquetes o peso total. Registra la salida, la recepción y la resolución de incidencias como hechos distintos. Si una sucursal recibe una parte, contabiliza únicamente las piezas verificadas y deja abierto el saldo. Un paquete inesperado no sustituye a una piedra pendiente, aunque pese lo mismo. Y si el dispositivo vuelve a enviar una lectura ya contabilizada, conserva el rastro sin sumar otra entrada. En un traslado interno de un mismo propietario cambia la custodia, no el número de diamantes propiedad de la empresa.

## La pregunta de la sucursal no es cuántos paquetes llegaron

El transportista avisa de que ha entregado el envío. El responsable de la caja fuerte de origen da el traslado por terminado; en la sucursal, en cambio, nadie encuentra una de las piedras del manifiesto. El problema no se resuelve marcando «recibido» en la cabecera. El justificante del transportista acredita la entrega que describe, pero no determina qué diamantes se comprobaron dentro de cada paquete. El equipo de recepción necesita vincular cada pieza confirmada con la línea que realmente salió.

En esta guía, «traslado» significa un movimiento interno de piedras de la misma empresa, no una venta entre sociedades ni una entrega en consignación. El trabajo consiste en conciliar un movimiento concreto: reconstruir qué entregó el origen, qué aceptó el destino y qué queda por aclarar. Un recuento físico general responde a otra pregunta. Puede revelar una diferencia, pero no sustituye las pruebas de salida y recepción que explican su origen. Tampoco basta una vista de existencias disponibles: una piedra recibida puede quedar pendiente de inspección o de ubicación definitiva antes de ofrecerla.

La conciliación de transferencias de inventario requiere tres tipos de constancia. La orden indica lo que se espera mover. La confirmación de salida identifica lo que efectivamente se entregó para el traslado. La recepción identifica lo que ha comprobado y aceptado el destino. En [la documentación de Business Central sobre pedidos de transferencia](https://learn.microsoft.com/es-es/dynamics365/business-central/inventory-how-transfer-between-locations), Microsoft distingue entre modalidades de traslado y describe configuraciones en que se registran por separado envío y recepción, se utiliza una ubicación de tránsito y se admiten registros parciales. Esa separación es útil como referencia, pero no todas las configuraciones de un sistema de gestión se comportan igual.

## Qué datos necesita una línea de traslado

Asigna a cada movimiento una referencia compartida por el origen y el destino. Desglosa las piedras identificadas individualmente en líneas con su código interno y sus quilates registrados. Anota qué paquete lleva cada pieza, la caja fuerte de origen y la sucursal de destino. Si el traslado incluye varias cajas en un mismo bulto, puedes conservar ambas referencias. Así, el número de seguimiento sirve para localizar el envío y el código de la piedra para comprobar la línea. Son identificadores diferentes y no conviene reutilizarlos como si fueran equivalentes.

| **Qué registrar** | **Qué permite reconstruir** |
|---|---|
| Número de traslado, línea e identificador interno de la piedra | Qué unidad estaba prevista y con qué salida debe cotejarse su recepción |
| Peso registrado en ct, paquete y destino | Qué descripción acompaña a la pieza y qué puesto debe comprobarla |
| Origen, destino, responsable y prueba del traspaso | Quién confirmó el movimiento y cuál fue la última custodia documentada |
| Identificador del evento, hora del hecho y hora de registro | Si la lectura es nueva, si llegó con retraso y a qué momento pertenece |
| Estado de la línea, evidencia, motivo y próxima actuación | Si el destino la aceptó o si alguien debe resolver una diferencia |

El informe gemológico, cuando existe, puede formar parte de la ficha de identificación. No es el resguardo del traslado. Una etiqueta, un número de informe o una lectura de peso deben interpretarse junto con los demás datos. Si un paquete se reetiqueta por un motivo legítimo, registra el cambio con la referencia anterior, la nueva y la persona que lo verificó; de ese modo no se pierde la relación con lo que el origen declaró. Si la identidad no puede establecerse, conserva la lectura y abre una incidencia en vez de editar el manifiesto sobre la marcha.

Como referencia para diseñar el historial, [GS1 explica en sus directrices EPCIS](https://ref.gs1.org/guidelines/epcis-cbv/2.0.0/) cómo describir un evento mediante la unidad involucrada, el momento, el lugar y el contexto de negocio. Un comerciante no tiene que adoptar el estándar para aprovechar este criterio: cada apunte debe permitir entender qué ocurrió y en qué paso del traslado. Distinguir la hora real de la hora en que el dato entró en el sistema ayuda, por ejemplo, cuando una sucursal recupera la conexión después de una recepción.

## T-017: tres piedras salen, pero el peso no resuelve la diferencia

Supongamos que una misma empresa traslada tres diamantes de su caja fuerte A a la sucursal B. No hay cambios de propietario ni devoluciones en este ejemplo. A las 09:00 UTC se confirma el traspaso de D-171, de 1,20 ct; D-172, de 0,90 ct; y D-173, también de 0,90 ct. Salen tres piezas y 3,00 ct de la custodia de origen, pendientes de recepción en el registro de tránsito. Hasta esa confirmación, preparar el pedido o cerrar el embalaje no demostraba que hubieran salido.

| **Hora (UTC) y hecho** | **Aceptado en T-017** | **Saldo de T-017** | **Control** |
|---|---|---|---|
| 09:00. Salida de D-171, D-172 y D-173 | 0 piezas / 0,00 ct | 3 piezas / 3,00 ct | Vincular las líneas con la prueba de salida |
| 10:00. Se acepta D-171; aparece X-174 | 1 pieza / 1,20 ct | 2 piezas / 1,80 ct | Inmovilizar X-174 por separado |
| 10:20. Se acepta D-173; se reenvía la lectura de D-171 | 2 piezas / 2,10 ct | 1 pieza / 0,90 ct | El reenvío suma cero; D-172 sigue pendiente |
| 11:30. Se comprueba y acepta D-172 | 3 piezas / 3,00 ct | 0 piezas / 0,00 ct | Cerrar T-017; vincular X-174 a su propio movimiento |

A las 10:00 la sucursal tiene el justificante del envío y reconoce D-171. Está autorizada a registrar esa única entrada. También encuentra el paquete X-174, marcado como 0,90 ct. No figura en T-017: se anota como observado en la zona de recepción, se aparta de lo vendible y se comprueba su procedencia. No se supone que es D-172 ni D-173. Todavía faltan por confirmar dos líneas y el saldo sigue siendo 1,80 ct, aunque el peso escrito en X-174 coincida con el de cada una.

A las 10:20 llega a la mesa de verificación D-173 y el receptor confirma su entrada. Cuando el dispositivo vuelve a conectarse, envía de nuevo el mismo evento de recepción de D-171. Conservar el mensaje original y su reenvío permite explicar por qué hay dos notificaciones, pero el balance solo cambia por D-173. La recepción acumulada es de dos piedras y 2,10 ct. D-172, de 0,90 ct, permanece abierto. Que aún aparezca como pendiente en el registro no permite asegurar dónde está físicamente. Para informar de la situación, utiliza el último traspaso acreditado y especifica qué falta confirmar.

A las 11:30 el equipo coteja manifiestos, identificadores de paquetes y constancias de custodia. Obtiene evidencia separada de que X-174 corresponde a otro movimiento documentado. No lo añade retroactivamente a T-017. Cuando la sucursal verifica D-172 y anota su recepción, las tres líneas suman 3,00 ct aceptados y el saldo es cero. Si D-172 no se hubiera recibido, el camino correcto habría sido mantener la incidencia asignada y aplicar, cuando procediera, una resolución o ajuste autorizado y trazable. Marcar la piedra como recibida para dejar limpia la lista habría falseado la custodia.

El control aritmético para las líneas expedidas en este ejemplo, sin devoluciones, es sencillo: expedido = aceptado + pendiente. Compruébalo en piezas y en quilates, siempre después de cotejar las identidades. A las 10:20 son 3 = 2 + 1 y 3,00 = 2,10 + 0,90. Si se hubiera aceptado X-174 como D-172, los números podrían haber cuadrado con una piedra equivocada. Por eso conviene mostrar el paquete observado en la lista de incidencias de recepción, pero fuera del saldo aceptado de T-017.

## Cómo trabajar la diferencia sin duplicar inventario

Ante una discrepancia, empieza por separar lo observado de lo contabilizado. Un receptor puede acreditar que tiene un paquete etiquetado X-174 sin certificar qué contiene ni autorizar su uso. Registra en qué mesa o área controlada está, quién lo custodia y cuál es el siguiente paso. Si la piedra esperada falta, no la reasignes a una ubicación hipotética. Verifica con el origen los códigos que salieron y contrasta los documentos del traspaso. Puede tratarse de un paquete ajeno, una etiqueta cambiada o una fase de recepción aún no registrada. Cada explicación necesita su propia prueba.

Un evento repetido plantea una pregunta distinta: ¿estamos viendo dos hechos o dos mensajes del mismo hecho? Si un lector o una aplicación admite trabajo sin conexión, conviene que cada confirmación lleve una referencia persistente. Cuando vuelve el mismo evento, el equipo debe poder reconocerlo y evitar otra entrada. Si llegan dos referencias distintas para la misma línea serializada, tampoco deberían aumentar automáticamente la cantidad: en ese caso comprueba si hubo una corrección, una lectura accidental o una segunda operación que deba registrarse con otro tipo de evento. El peso y una marca de tiempo parecida no son un criterio suficiente para borrar un registro.

Si una entrada errónea ya se ha contabilizado, evita sobrescribir la fila original. Registra la corrección vinculada con el apunte que modifica, indica quién la autorizó y deja visible su efecto en piezas y quilates. La persona que consulte el historial mañana debe poder reconstruir el saldo que vio el equipo antes y después del ajuste. Si el operador detecta un problema y también puede aprobar el ajuste por sí solo, define en qué supuestos debe intervenir un segundo responsable. El objetivo no es duplicar la burocracia, sino que los cierres con impacto en la custodia no dependan de una afirmación imposible de contrastar.

## Qué revisar antes de cerrar el traslado

El responsable de origen y el de destino deben consultar el mismo listado de líneas. El primero valida qué se entregó realmente; el segundo confirma lo que ha cotejado. Si una lectura física ocurrió antes del corte pero se contabilizó después, conserva las dos horas. Antes de atribuir una diferencia a una pérdida, revisa el orden de los eventos y el momento de referencia del informe. En las comunicaciones internas, distingue «queda una recepción por confirmar» de «falta una piedra tras revisar el traslado». No describen el mismo grado de certeza.

Un cierre ordinario necesita evidencia de recepción para cada línea expedida y aceptada. Si quedan excepciones, muestra su estado, su responsable y la próxima revisión. Según cómo opere tu empresa, el cierre de una línea puede requerir controles de identidad y estado, aprobación posterior o almacenamiento en una caja fuerte. Si el registro de recepción precede a la puesta en su ubicación definitiva, aclara cuál de los dos hechos permite que ventas ofrezca la piedra. Y si el origen tenía una reserva comercial previa, verifica con el responsable que no se libera ni se duplica la promesa solo porque cambió la ubicación.

No hace falta esperar al cierre mensual para probar estas reglas. Toma un traslado pequeño y pide a otra persona que reconstruya el recorrido sin ayuda del operador original. Debe poder indicar qué piezas salieron, dónde se vieron por última vez, qué comprobó la sucursal y qué evento cerró cada línea. Prueba también el caso contrario: un pedido preparado que nunca se despachó. Si el sistema ya lo resta del inventario físico de origen o lo incluye como recibido en destino, los estados del proceso no están bien separados para este uso.

[Carat Logic presenta su inventario de diamantes](/es/features/diamond-inventory) con asignación a almacenes y sucursales, ubicaciones específicas como cajas fuertes y confirmación de salidas y recepciones. Para valorar el proceso en tu operativa, reproduce T-017 en una [demostración de Carat Logic](/es/contact-us?tab=demo). Pide ver cómo se trabaja una recepción parcial por pieza, cómo se atiende una lectura repetida, qué constancia deja un paquete no reconocido y quién autoriza el cierre con diferencia. Comprueba también si el tránsito se muestra con el detalle que necesita tu equipo. Trátalos como casos de prueba, no como funciones garantizadas por la descripción pública.

## Preguntas frecuentes

### ¿Por dónde empiezo a conciliar un traslado de diamantes?

Abre la relación de piezas con salida confirmada y compárala con las recepciones aceptadas para ese mismo movimiento. Empareja los identificadores antes de comprobar total de piezas y quilates. Revisa las diferencias con la evidencia de custodia de ambas ubicaciones.

### ¿Un traslado interno cambia el inventario total?

En el supuesto de esta guía, las piedras siguen perteneciendo a la misma empresa. El traslado cambia su custodia y ubicación registrada. No compra ni vende inventario. Si intervienen sociedades distintas u otros propietarios, revisa esas operaciones por separado.

### ¿Se puede cerrar una recepción parcial sin cerrar el traslado completo?

Puedes confirmar las líneas que ya has verificado y dejar abiertas las demás. Por ejemplo, T-017 queda en dos piezas y 2,10 ct aceptados a las 10:20; la tercera línea y 0,90 ct siguen pendientes.

### ¿El justificante del transportista equivale a una recepción por pieza?

No necesariamente. Puede documentar la entrega de un bulto sin identificar todas las piedras que contiene. Anótalo como evidencia del envío y comprueba las líneas antes de incorporarlas al saldo recibido.

### ¿Qué hago si aparece una piedra con los mismos quilates que la esperada?

Comprueba el identificador y la documentación. Si no corresponden, registra un paquete inesperado por separado y no lo ofrezcas mientras se revisa. El mismo peso no convierte una piedra en otra.

### ¿Qué ocurre si el escáner vuelve a enviar la misma lectura?

Conserva el evento sin generar un segundo abono de inventario. Compara la referencia persistente de la lectura y la línea aceptada. Si no puedes determinar si es un reenvío, revisa la excepción antes de modificar el saldo.

### ¿Qué diferencia hay entre la hora de recepción y la hora de contabilización?

La primera indica cuándo se produjo la comprobación física. La segunda corresponde al momento en que se guardó o contabilizó el apunte. Pueden diferir por conectividad, revisión o carga posterior. Conserva ambas cuando sean relevantes para el corte.

### ¿Cuándo queda disponible para vender un diamante que ha llegado?

Depende de las reglas de inspección, almacenamiento y reservas de la empresa. La constancia de recepción no elimina esas condiciones. Define qué paso permite ofrecer la piedra en la sucursal y quién puede confirmarlo.

### ¿Cómo se resuelve un traslado si una de las piedras nunca aparece?

Deja la línea abierta como incidencia con responsable y plazo de revisión. Contrasta pruebas de origen, transporte y destino. Si la investigación termina en un ajuste u otra resolución, documenta la autorización, el motivo y su efecto, sin inventar una recepción.

### ¿Necesito un número de traslado distinto para cada diamante?

No. Un mismo traslado puede reunir varias piedras, siempre que cada una se pueda conciliar en su propia línea. Vincula las recepciones y las incidencias con la referencia general y con el identificador de cada piedra.
