## Resumen

Una API de inventario de diamantes debe intercambiar solo los datos que el sistema autorizado necesita: un identificador estable, los atributos aprobados, el estado comercial, la revisión de origen y, si corresponde, el precio permitido para esa cuenta. En el caso ficticio API-058, el diamante D-058 está disponible en la revisión 17 y reservado en la 18. Si la revisión 17 llega tarde, no puede volver a ponerlo a la venta. Si se recibe la 18 dos veces, no se crea otra ficha ni otra reserva. Define por escrito quién decide el estado, qué significa la ausencia de un dato y cómo se comprueba que los dos sistemas coinciden.

## Empieza por decidir quién es responsable de cada dato

Antes de elegir los campos, identifica la tarea del sistema externo. Una herramienta que presenta un catálogo puede necesitar leer las referencias y sus estados. Un proceso que devuelve solicitudes de reserva necesita una autorización distinta y un procedimiento para saber si la solicitud se aceptó. No es lo mismo poder consultar una piedra que poder cambiar su disponibilidad. Empieza por un flujo de solo lectura y añade escrituras únicamente si hay una necesidad clara y se ha acordado quién puede realizarlas.

Designa un sistema de referencia para cada dato que influya en una operación. El inventario puede ser la fuente que determina el estado comercial y el identificador de una piedra; otro sistema puede aportar una solicitud que el inventario evalúa. Para cada precio o atributo, registra de dónde procede el valor aprobado y qué canales pueden utilizarlo. Si dos sistemas pueden modificar lo mismo sin un orden establecido, un cambio legítimo en uno puede deshacerse al recibir una copia antigua del otro.

La definición importa especialmente cuando el sistema externo parece tener una ficha más reciente. Que se haya abierto o editado después no significa que tenga autoridad para cambiar el estado. Distingue el momento en que el responsable produjo una revisión del momento en que el receptor la recibió. Marca qué información es una copia para consulta y quién puede corregir el origen. Así evitas que una fecha de recepción posterior se interprete como una revisión más reciente.

## Qué campos conviene intercambiar

Usa un identificador de stock estable y documenta cuándo una referencia deja de estar activa. Los atributos deben tener un nombre, unidad, formato y significado acordados. Por ejemplo, una piedra de 1,23 ct no debería transformarse en dos valores según use coma o punto decimal la interfaz. Conserva una representación normalizada en el intercambio y deja la presentación local para la vista final. Elige un vocabulario acordado para forma, tipo y estado; no supongas que dos descripciones comerciales parecidas tienen el mismo significado en ambos sistemas.

| **Campo** | **Uso en el intercambio** | **Criterio de revisión** |
|---|---|---|
| Identificador de stock | Reconocer la misma piedra en sucesivas revisiones | No sustituir por un número de informe |
| Atributos aprobados | Describir la pieza, por ejemplo forma y peso en ct | Unidades y valores claros, sin completar datos ausentes |
| Estado comercial | Indicar si se puede ofrecer, si está reservada o si se retira | Debe proceder del sistema designado |
| Revisión y fecha de origen | Aplicar cambios en orden y permitir conciliación | Separar revisión y hora UTC de la recepción |
| Oferta autorizada | Comunicar un importe y una divisa para una cuenta concreta | Excluirla si no está aprobada para ese destino |

No uses el número de informe como identidad de inventario. Si se comparten datos de un informe, distingue el emisor, la referencia y los detalles autorizados del identificador de stock. Deja claro si se trata de un dato registrado, cotejado o no facilitado. Un campo vacío no confirma que un informe no exista, y el hecho de enviar su número no demuestra que la piedra haya sido cotejada. El archivo o los detalles que acompañen al registro deben limitarse a lo aprobado para el receptor.

El precio tampoco es una propiedad que todos los sistemas tengan derecho a recibir. Si el flujo comparte una oferta, documenta importe, divisa y cuenta o selección autorizada. Evita introducir costes de adquisición, nombres de proveedores o datos sensibles de compradores en el intercambio de catálogo. Si un importador necesita comparar dos precios, verifica primero qué puede conocer y a qué objeto corresponde cada uno. La facilidad de añadir otra columna no justifica ampliar los datos transferidos.

## Define qué significa cada estado, incluido el dato que falta

Acuerda una lista manejable de estados y qué acciones permite cada uno. «Disponible» puede servir para informar o iniciar una consulta, pero no significa que ya exista un compromiso. «Reservado» debe impedir tratar la pieza como libre en los flujos autorizados que dependen de ese estado. Una retirada requiere una señal explícita para que el receptor deje de ofrecer la referencia. La cancelación de una reserva tampoco debe deducirse por silencio: el sistema responsable tiene que comunicar la nueva situación según el procedimiento acordado.

Un campo omitido, un campo que llega nulo y una instrucción de retirar una ficha no significan necesariamente lo mismo. En una actualización parcial, un atributo omitido puede indicar que no se envía en esa operación; en otro contrato, la ausencia puede ser un error de validación. Un nulo puede representar un valor desconocido o una solicitud de borrado si se ha definido así. Una retirada es una decisión sobre lo que el receptor puede ofrecer, no la ausencia accidental de una fila. Documenta la interpretación antes de probar datos.

Esta distinción evita errores con impacto comercial. Si el precio no llega, no mantengas uno anterior ni lo conviertas en cero salvo que el contrato especifique cómo proceder. Si falta un dato del informe, no lo conviertas en una afirmación sobre el estado gemológico de la piedra. Si un envío se interrumpe y algunas piedras dejan de figurar en una lista incompleta, no concluyas que todas se vendieron. Acuerda cuándo el receptor debe conservar el estado, marcar la ficha para revisión o retirarla tras recibir confirmación.

## Caso API-058: una revisión antigua llega después de una reserva

D-058 identifica un diamante natural redondo suelto de 1,23 ct. El catálogo externo recibe los atributos normalizados que tiene aprobados para esa referencia. Si la cuenta correspondiente está autorizada, también puede recibir una oferta de 5.200 €. Ese importe no aparece automáticamente en otras cuentas. Los datos del proveedor y el coste de adquisición no forman parte del intercambio de ficha, ni se añaden al registro de errores para explicar un problema de precio.

| **Revisión de origen** | **Estado comunicado** | **Resultado esperado** |
|---|---|---|
| 17 | Disponible | Aceptar si es la revisión válida más reciente |
| 18 | Reservado | Aceptar y dejar de mostrarlo como libre |
| 17 recibida tarde | Disponible en origen en ese momento anterior | Omitir por antigua y conservar el estado reservado |
| 18 repetida | Reservado | Reconocer la repetición sin crear otra ficha ni otra reserva |

En el ejemplo, la revisión 18 ya se aplicó cuando aparece otra copia de la 17. Comparar la hora de llegada llevaría a una conclusión equivocada. El receptor conserva la 18 porque el responsable del stock emitió esa revisión después de la 17. Guarda la hora de emisión en UTC y la hora de recepción como datos distintos, para analizar retrasos sin cambiar qué estado manda. La numeración debe pertenecer al sistema que decide el estado y tener un alcance conocido: un número emitido por otro catálogo no sustituye esa revisión.

Si la revisión 18 llega dos veces, el resultado comercial sigue siendo una sola ficha y una sola reserva ya reflejada. Si dos comunicaciones con el mismo número de revisión contienen valores incompatibles, no elijas el último solo por orden de llegada. Señala la discrepancia para revisión con el sistema de referencia. El equipo puede así distinguir un reintento normal, una actualización antigua y dos instrucciones que se contradicen.

## Cómo documentar reintentos y conciliación

El contrato debe distinguir cuándo una operación se acepta, se omite o se rechaza. Una actualización válida y nueva puede aceptarse. Una copia anterior o repetida puede omitirse sin que eso se trate como un error de stock. Un valor que no cumple el formato o no está autorizado puede rechazarse y enviarse a revisión. Documenta qué resultado se devuelve al otro sistema y adónde llega un problema que requiere intervención. Sin esos resultados, quien recibe un fallo no sabe si debe reenviar los mismos datos, corregir un campo o no hacer nada.

El apartado de [idempotencia del RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) explica la semántica de operaciones HTTP repetidas en ciertos métodos. Esa semántica no garantiza que toda una integración procese cada cambio exactamente una vez ni que una reserva no se duplique en los sistemas que la representan. Para el flujo de inventario, define cómo se reconocerá una revisión ya aplicada y qué efectos secundarios no deben repetirse. No confíes en el nombre del método como sustituto de la prueba con D-058.

Define también qué debe pasar si dejas de recibir actualizaciones o si una retirada no aparece en el catálogo externo. Un procedimiento de conciliación puede comparar referencias, últimas revisiones y estados entre los dos sistemas, con un proceso para decidir qué se restaura o se retira a partir del inventario autorizado. Evita que la conciliación convierta en activa una piedra que el responsable ya retiró. Si detecta varias copias de la misma referencia, deriva el caso al equipo que pueda corregirlas y comprueba luego el resultado en la vista externa.

Una conciliación útil no se limita al número total de fichas. Dos catálogos pueden indicar que hay 100 diamantes y aun así discrepar en cuáles están disponibles. Comprueba las referencias y estados que cambian una decisión de venta. Guarda constancia de qué revisión quedó activa después de corregir una diferencia y de cuándo se verificó. Si el sistema externo muestra disponibilidad pendiente de confirmar, no conviertas esa indicación en autorización para vender.

## Cómo preparar un contrato que compras, ventas y tecnología puedan revisar

No conviertas el contrato en un glosario aislado. Incluye para cada campo qué lo origina, qué receptor lo puede ver, si puede estar ausente, cuáles son sus unidades y qué efecto tiene un valor inválido. Aclara qué sistema permite una consulta y cuál tiene autoridad para aceptar un cambio. La [especificación OpenAPI](https://spec.openapis.org/oas/) proporciona un marco para describir contratos de interfaces; citarla no demuestra que una integración concreta ya esté implementada ni que el proveedor admita campos que todavía no ha confirmado.

Para una prueba, usa datos ficticios en un entorno autorizado. Revisa una ficha válida, una revisión antigua, una repetida, un precio no permitido, un campo que falta y una retirada confirmada. Pide a ventas que interprete el estado y a quien gestione el inventario que explique qué revisar cuando los datos no coincidan. La prueba no termina cuando se procesa un registro: la vista que usa el comprador debe reflejar el resultado esperado y no mostrar campos internos.

Mantén la evidencia de prueba separada de las credenciales y de datos reales de clientes. Para explicar un problema suele bastar con la referencia ficticia, la revisión, las horas pertinentes y el motivo de aceptación, omisión o rechazo. Al cambiar un campo del contrato, identifica qué receptores necesitan adaptar su lectura. Una denominación aparentemente menor puede afectar a cada integración que use ese estado para decidir si muestra la piedra o permite pedir una reserva.

## Qué confirmar en una evaluación de Carat Logic

La página de [inventario de diamantes de Carat Logic](/es/features/diamond-inventory) describe fichas de diamantes, especificaciones, detalles de certificados, estado de stock, campos personalizados y controles de exportación. Su [página principal](/es) anuncia conexiones con mercados e indica disponibilidad de clave API en los paquetes correspondientes. Esas páginas no establecen un contrato abierto para todos los campos ni confirman una política concreta de orden de revisiones. Verifica qué puede intercambiarse para tu cuenta, tu plan y el caso de uso autorizado.

En una [demostración de Carat Logic](/es/contact-us?tab=demo), utiliza D-058 como ejemplo. Pide confirmar qué atributos aparecen, qué estado ve el receptor, quién puede actualizarlo y cómo se reflejan una reserva y una retirada. Comprueba qué ocurre si se repiten las revisiones o si el precio no está permitido para una cuenta. El objetivo es que el equipo sepa qué datos viajan, quién decide su valor y cómo detectar si la vista externa dejó de coincidir con el inventario de referencia.

## Preguntas frecuentes

### ¿Qué campos mínimos debe enviar una API de inventario de diamantes?

Un identificador estable, los atributos aprobados necesarios, el estado y la revisión de origen. Añade el precio con su divisa y alcance solo si la cuenta está autorizada a recibirlo.

### ¿Debe poder escribir en el inventario cualquier sistema que lo consulte?

No. Empieza por solo lectura. Un cambio de estado o una solicitud de reserva requiere una necesidad acordada, permisos separados y una fuente de referencia.

### ¿Qué ocurre si la revisión 17 de D-058 llega después de la 18?

Se conserva la 18, que indica reservado. La entrega tardía de la 17 no vuelve a poner el diamante a la venta.

### ¿Un reintento puede crear otra reserva?

No en el flujo definido para API-058. La misma revisión no debe generar una ficha o reserva adicional. Comprueba el efecto práctico, no solo la respuesta del transporte.

### ¿Puedo sustituir el código de stock por el número de informe?

No. El código identifica la unidad interna. El emisor y la referencia del informe se mantienen aparte y se comparten solo cuando corresponda.

### ¿Qué significa un precio ausente en la actualización?

Depende del contrato. No significa por defecto un precio cero, ni autoriza a mantener otro precio o a usar el de una cuenta distinta.

### ¿Por qué guardar la hora de origen en UTC y la de recepción?

Para distinguir cuándo ocurrió el cambio de cuándo llegó la copia. Así puedes analizar retrasos sin interpretar una revisión antigua como un estado nuevo.

### ¿Una referencia que falta en una lista está retirada?

No necesariamente. La lista podría ser parcial o incompleta. Aplica la regla de retirada acordada y confirma casos dudosos con el sistema de referencia.

### ¿Hay que compartir costes de compra y proveedores con un catálogo?

No si solo necesita mostrar una oferta al comprador. Excluye esos datos del intercambio y revisa que tampoco aparezcan en los registros externos de prueba o error.

### ¿Qué compara una conciliación?

Las referencias, revisiones y estados que deben coincidir entre origen y receptor, no solo el número total de fichas. También confirma que las retiradas sigan fuera de la vista activa.
