## Resumen

Asigna permisos por tarea, no solo por cargo. Ventas suele necesitar disponibilidad y características de la piedra, pero no los costes ni las condiciones de los proveedores. El personal de la cámara acorazada puede iniciar un traslado autorizado dentro de su ámbito, mientras que recepción confirma lo que llega físicamente y una persona distinta revisa ajustes y bajas. Finanzas consulta los documentos necesarios para conciliar las operaciones. Administración gestiona las cuentas sin convertirse por ello en un aprobador comercial. Antes de dar el diseño por bueno, revisa el resultado real desde cuentas de prueba autorizadas: pantallas, ubicaciones, documentos y archivos descargados.

## Divide el acceso en tareas que se puedan comprobar

Decir que alguien «tiene acceso al inventario» no aclara si puede ver un coste, corregir una descripción, sacar una piedra de una ubicación o generar una lista para el cliente. Cada acción tiene consecuencias distintas. Consultar la disponibilidad de un diamante para contestar a un comprador es una cosa; cambiar su estado por una incidencia de custodia es otra. Haz una lista de las tareas que cada persona debe realizar en un turno habitual y otra de las decisiones que requieren autorización. Si una tarea no figura en ninguna de las dos, no hace falta concederla por comodidad.

El [glosario de NIST sobre privilegio mínimo](https://csrc.nist.gov/glossary/term/least_privilege) proporciona una referencia general: los accesos deben limitarse a lo necesario para las tareas asignadas. La [publicación NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) trata la separación de funciones y el privilegio mínimo entre sus controles de acceso. Aquí se usan como principios de diseño, no como certificación o garantía de cumplimiento. En una empresa de diamantes, traducir esos principios consiste en identificar a las personas que pueden actuar sobre el registro de una piedra y delimitar de antemano qué pueden hacer.

Distingue por lo menos tres dimensiones: campos, acciones y ámbito. Los campos indican qué datos se ven, como peso, graduación, ubicación o coste. Las acciones determinan si esos datos se pueden consultar, editar, exportar o aprobar. El ámbito especifica a qué almacén, oficina o conjunto de piedras se aplica el permiso. Una persona puede necesitar consultar la disponibilidad comercial en dos lugares sin poder modificar los registros de ninguno. Otra puede crear un traslado en su ubicación sin tener autoridad para finalizarlo o para aprobar una baja.

## Caso ACL-049: una piedra entre dos ubicaciones

Supongamos que el diamante suelto D-049 figura inicialmente en la ubicación A y debe trasladarse a la B. El objetivo no es diseñar toda la operativa de transporte, sino decidir quién puede realizar cada acción en el inventario y qué información necesita para hacerlo. Los roles del ejemplo describen una política deseada; no presuponen que todos los sistemas permitan configurar exactamente ese nivel de detalle.

| **Rol** | **Acceso previsto** | **Límite principal** |
|---|---|---|
| Ventas | Consulta disponibilidad y características; genera un archivo para comprador con formato aprobado | No ve ni exporta costes o condiciones de proveedores |
| Operación de cámara | Crea el traslado de D-049 desde su ubicación asignada | No autoriza su propia retirada ni aprueba una baja |
| Recepción en B | Registra la recepción física tras verificar la piedra | No confirma por adelantado ni da conformidad a una discrepancia no resuelta |
| Responsable autorizado | Revisa y aprueba ajustes o bajas con independencia | No aprueba su propia propuesta de ajuste |
| Finanzas | Consulta costes y justificantes de proveedores para conciliar | No necesita validar la custodia por defecto |
| Administración | Crea cuentas, asigna accesos aprobados y revoca permisos | No se autoaprueba operaciones comerciales por defecto |

En el ejemplo, la persona de ventas confirma si D-049 está disponible y consulta sus características desde una vista autorizada. Si debe entregar una ficha al comprador, utiliza una plantilla que excluye el coste y las condiciones pactadas con el proveedor. Al preparar el traslado, la persona de cámara de A crea el registro correspondiente, pero no se concede a sí misma la autorización para retirar la piedra ni decide que deba darse de baja. Quien está en B registra la recepción física una vez que verifica el artículo que ha llegado.

Si hay una diferencia, el responsable autorizado recibe la incidencia y puede revisar la documentación antes de aprobar un ajuste o una baja. El traslado que aún no reúne las confirmaciones exigidas queda pendiente según esta política. No se debe marcar una recepción por el mero hecho de que se haya iniciado el traslado. Finanzas conserva acceso a los justificantes de coste para la conciliación. La persona que da de alta cuentas interviene cuando hay que habilitar o retirar el acceso, no para aprobar el movimiento por haber configurado el sistema.

## Diseña permisos de lectura y de edición por separado

Empieza por especificar qué es necesario mostrar en la pantalla habitual. Ventas puede requerir peso, forma, graduación, referencia del informe y estado comercial. No necesita ver el coste exacto para informar sobre disponibilidad. El equipo de cámara puede necesitar la referencia de inventario, el identificador físico y el destino del movimiento. Finanzas puede necesitar el coste y los datos del proveedor para comprobar el valor respaldado, pero no por ello necesita modificar la ubicación de la piedra.

Después decide quién puede cambiar cada dato. Corregir un error tipográfico en una nota interna no tiene el mismo efecto que sustituir el identificador de la piedra, modificar un dato de graduación o cambiar la cantidad de un lote. Asegúrate de que haya una vía para proponer correcciones sin dar acceso de edición general a todo el catálogo. Define qué correcciones justifican una segunda revisión y quién puede aceptarlas. Para una modificación que afecte a la custodia o al valor, conserva la evidencia del cambio junto a la referencia de la operación.

También hay situaciones en las que una persona debe leer un dato sin poder extraerlo a un archivo. La lectura en una herramienta de trabajo y la distribución fuera de ella no tienen el mismo alcance. Si hace falta que un usuario colabore con otra ubicación, aclara si solo debe ver el estado de una piedra concreta o consultar todo el inventario de esa oficina. Otorgar acceso a todas las filas para resolver un caso aislado crea exposición que no forma parte de la tarea.

## Revisa el archivo que realmente recibe el comprador

Una exportación comercial debe pasar su propia revisión. Prepara una muestra con un artículo ficticio y compara el resultado con la lista de campos aprobados. Revisa si se incluyen datos internos en columnas que no se ven en la pantalla, hojas adicionales o textos de notas. Comprueba también que una exportación desde otra vista autorizada produzca un archivo con el mismo límite de información cuando vaya al mismo destinatario. La intención es probar de manera segura el resultado ordinario, no intentar eludir controles.

En el ejemplo, el comprador puede recibir las especificaciones de D-049 y el estado comercial pertinente, pero no tiene por qué recibir el nombre del proveedor, el coste de adquisición, ni una referencia interna a una negociación distinta. Una lista generada para finanzas podría incorporar esos datos, porque tiene otro propósito y otros destinatarios. Reutilizar el mismo archivo para ambos, incluso si alguien pretende eliminar columnas manualmente, añade un paso que puede fallar. Cuando exista la opción, elige una plantilla de exportación separada y documenta quién la mantiene.

Cuando se autorice una nueva plantilla, prueba con varios tipos de registros ficticios. Una piedra singular, un par y un lote pueden presentar campos distintos. Revisa si la información que aparece en el archivo está escrita como esperabas y si el alcance coincide con el permiso de la cuenta que lo generó. Una comprobación en una sola ficha no demuestra que todos los formatos de salida tengan el mismo comportamiento. Anota la fecha, el rol probado, el tipo de exportación y el resultado para poder repetir la comprobación tras un cambio del sistema.

## Separa el inicio de la aprobación cuando cambia la custodia

Un permiso para iniciar un traslado no equivale a un permiso para certificar que ocurrió. En un diseño prudente, la persona que prepara el movimiento identifica la piedra y el destino. Otra verifica aquello que puede observar de forma independiente, por ejemplo, lo que recibe físicamente en la ubicación B. Si el flujo requiere autorización antes de retirar una piedra, ese paso tiene un responsable definido. Si la piedra no llega, llega otra o hay una diferencia de cantidad, la respuesta no es confirmar el registro para despejar la lista de pendientes.

Los ajustes y bajas merecen una autorización distinta de la edición diaria. Un registro de baja afecta a la explicación posterior de dónde estaba la piedra y por qué dejó de aparecer en inventario. Pide una referencia de la incidencia, un motivo documentado y la revisión de una persona autorizada que no sea la misma que propuso el cambio, cuando la estructura lo permita. Esto no sustituye las reglas físicas de custodia, los recuentos o el análisis de incidentes. Delimita quién puede convertir una propuesta en un cambio de estado aceptado.

Si el negocio es pequeño, quizá la misma persona cubra varios puestos en un turno. Mantén cuentas nominativas y registra cuándo actúa en cada función. Cuando no se pueda separar todo el proceso en el sistema, puede servir una revisión secundaria documentada por un propietario habilitado y una rutina de comprobación de movimientos y ajustes. No es una razón para compartir credenciales. Si no hay nadie disponible para una autorización crítica, define qué operación se queda pendiente y quién revisará la excepción. Evita que lo excepcional se convierta en un privilegio permanente.

## Gestiona las altas, los cambios de puesto y las bajas

Da de alta una cuenta con un responsable que confirme el rol inicial y su ámbito. Guarda quién solicitó el acceso, quién lo aprobó y desde cuándo se necesita. Si una persona pasa de almacén a ventas, no te limites a añadir el perfil nuevo: comprueba si deben retirarse edición, exportación u otros derechos que ya no utiliza. Una cuenta con varios perfiles puede conservar facultades que no aparecen a primera vista cuando se mira solo el último cargo. Revisa el conjunto efectivo, no solo el nombre del permiso más reciente.

Cuando alguien deja la empresa, retira su acceso según el proceso autorizado y comprueba si quedan asignaciones pendientes que deban pasar a otra persona. Mantener el historial de un traslado no exige que la cuenta que lo creó siga activa. Si por una ausencia se concede acceso excepcional, indica su propósito y fecha de fin, designa a quien lo aprueba y comprueba que vuelva al nivel normal una vez concluida la cobertura. Un acceso temporal sin vencimiento comprobado puede durar mucho más que la necesidad que lo justificó.

Programa revisiones que puedan realizarse sin reconstruir toda la lista de usuarios. Prioriza las cuentas con alcance amplio, perfiles combinados, permisos administrativos y posibilidad de aprobar ajustes. Comprueba si siguen teniendo una tarea concreta que justifique sus facultades. Una revisión útil no se limita a marcar un perfil como correcto: también compara quién lo usa, para qué ubicación y con qué capacidad real de edición o exportación.

## Comprueba el diseño antes de confiar en él

Crea cuentas de prueba autorizadas y utiliza piedras y documentos ficticios. Prueba el resultado que debe permitirse y el límite que debe mantenerse. Para ventas, confirma que el archivo de comprador incluya las características necesarias y no contenga información de coste. Para cámara, confirma que se pueda crear la propuesta de traslado de D-049 dentro del alcance asignado y que la operación quede pendiente mientras falte la autorización correspondiente. Para recepción, verifica que la acción se registre en la ubicación correcta. Para finanzas, comprueba que el coste y su respaldo se puedan consultar por la vía autorizada.

Incluye las vistas de trabajo que el personal utiliza de verdad. Si en un turno se consulta un listado por ubicación y en otro se usa una búsqueda desde el catálogo, prueba ambos recorridos con las mismas reglas. Documenta si la granularidad que buscas está disponible, requiere una adaptación o necesita un control externo. Ante un fallo, ajusta la configuración y repite la prueba con los mismos datos ficticios antes de aplicar el cambio a producción. Conserva constancia de quién verificó el resultado y cuándo.

La [página de inventario de diamantes de Carat Logic](/es/features/diamond-inventory) describe la selección de columnas de exportación, la limitación de detalles sensibles mediante roles y el flujo de envío y recepción entre ubicaciones. En una [demo de Carat Logic](/es/contact-us?tab=demo), lleva el caso ACL-049 y pide comprobar cuáles de tus reglas se pueden aplicar y verificar. La información pública no demuestra por sí sola que la plataforma imponga la separación de aprobación, permisos granulares por ubicación o auditorías exhaustivas. Verifica estos requisitos con el flujo que la empresa pretende utilizar.

## Preguntas frecuentes

### ¿Qué permisos necesita normalmente el equipo de ventas?

Los necesarios para consultar disponibilidad y especificaciones, y para producir el documento comercial aprobado. No necesita acceso universal a costes o proveedores por el hecho de vender.

### ¿Se deben separar los permisos de lectura y edición?

Sí cuando las tareas son distintas. Una persona puede necesitar consultar el estado de una piedra sin poder cambiar su ubicación, su graduación o su valor.

### ¿Quién inicia el traslado de D-049?

En ACL-049, la persona de cámara asignada a la ubicación A inicia el traslado. No queda autorizada por ello para aprobar su propia retirada o una baja.

### ¿Quién registra la llegada de la piedra?

La persona receptora de B lo hace tras verificar lo que llega físicamente. Si falta una confirmación exigida, el traslado sigue pendiente según la política del caso.

### ¿Quién debería aprobar un ajuste o una baja?

Una persona autorizada e independiente de quien propuso el cambio cuando sea posible, con acceso a la incidencia y a la evidencia necesaria para decidir.

### ¿El administrador necesita aprobar operaciones de inventario?

No por defecto. Gestionar cuentas y accesos no es la misma tarea que autorizar una retirada, una baja o una decisión comercial.

### ¿Qué debe revisar el equipo antes de enviar una exportación?

El archivo real, no solo la pantalla. Comprueba campos, filas y notas para confirmar que contiene lo autorizado y no expone información de otros procesos o proveedores.

### ¿Qué puede hacer una empresa con poco personal?

Mantener cuentas nominativas, documentar la excepción y establecer una revisión secundaria con un propietario habilitado. No compartir credenciales ni convertir la excepción en permiso permanente.

### ¿Qué pasa cuando una persona cambia de puesto?

Revisa los permisos vigentes y elimina los que ya no necesita. No añadas el nuevo rol dejando automáticamente todas las facultades del anterior.

### ¿Cómo pruebo los permisos de forma segura?

Utiliza cuentas autorizadas y registros ficticios en un entorno aprobado. Comprueba los recorridos ordinarios, las acciones permitidas y los límites esperados.
