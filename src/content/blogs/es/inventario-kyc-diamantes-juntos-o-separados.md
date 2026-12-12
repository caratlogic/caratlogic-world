## Resumen

Mantén separadas las responsabilidades de inventario y de revisión del cliente, aunque las herramientas estén en una misma plataforma. Ventas suele necesitar el estado comercial autorizado y la referencia del caso, no copias de documentos de identidad. Estructura permisos e identificadores para que cada usuario vea solo lo que necesita y no pueda cambiar la decisión de otra función sin autorización.

Un sistema integrado puede reducir búsquedas y duplicación de datos si conserva esos límites. Dos sistemas pueden encajar mejor si el mayorista ya usa un servicio especializado para la revisión o necesita mantener las evidencias en un entorno distinto. En ambos modelos, comprueba cómo se vincula al cliente correcto, dónde se toma la decisión, cuándo caduca la información compartida y qué ocurre si los registros no coinciden.

## Antes de comparar productos, distingue los registros

Un sistema de inventario responde preguntas sobre las piedras: identificación, peso, ubicación, propietario, disponibilidad y situación de memo. Una herramienta de KYC, abreviatura de conocimiento del cliente, puede reunir información y evidencias, asignar revisiones y conservar decisiones. Que el mismo cliente aparezca en ambos contextos no significa que todas las personas que preparan una cotización puedan ver los documentos de revisión ni que todo dato deba existir dos veces.

Identifica qué preguntas corresponde hacer a cada equipo. Inventario puede confirmar si una piedra está disponible. Ventas puede comprobar si está habilitada para tramitar un presupuesto u otra acción bajo el procedimiento de la empresa. La función de revisión determina qué significa el estado del cliente y deja constancia de excepciones. Finanzas valida sus propias condiciones. Una piedra disponible no supone que cualquier solicitud de venta esté autorizada; un cliente revisado tampoco implica que cualquier piedra se pueda ofrecer.

Empieza por un mapa simple de datos: dónde se crean, quién puede modificarlos y qué se comparte. Identifica también dónde se actúa si hay una discrepancia. Si los vendedores y el personal de revisión pueden editar dos versiones del estado del cliente, no basta con conectarlas. Hace falta una regla sobre cuál es la fuente autorizada y quién puede cambiarla. Dedica ese análisis a los casos que el negocio realiza de verdad, no a todos los campos que podría guardar.

## Define un estado que se pueda usar sin ver el expediente

Decide qué información mínima necesita el equipo comercial. Puede bastar con un identificador de cliente, una referencia de caso, un estado vigente, la fecha de la decisión y una indicación de si el siguiente paso está permitido por la política interna. No incluyas automáticamente los motivos, documentos o notas. Un estado «pendiente» puede indicar que hay que remitir el caso al responsable sin mostrar por qué quedó pendiente a un vendedor que no debe acceder al expediente.

Define también lo que no debe inferirse. «Revisión completada» puede no significar «cualquier operación aprobada». Si distintas actividades requieren permisos diferentes, acuérdalos con el responsable. Una persona que consulta una ficha no debería interpretar un icono verde como autorización general para cambiar destinatario, aceptar un plazo especial o confirmar un envío. Una frase breve que explique la acción permitida puede evitar que cada vendedor interprete el mismo estado a su manera.

Incluye una forma de detectar un estado antiguo. Si la aplicación comercial muestra «aprobado» pero no sabe cuándo se emitió la decisión, el usuario no puede distinguir una revisión vigente de una copia anterior. Acordad fecha de actualización, tratamiento de estados caducados y a quién se consulta. Si se pierde el vínculo o el servicio de revisión no responde, aplica la regla interna de espera y escalado; no rellenes el valor con una aprobación por defecto.

## Cuándo puede convenir una misma plataforma

Una plataforma común puede reducir el número de accesos y facilitar que el usuario llegue desde la ficha comercial al estado pertinente. Resulta especialmente atractiva cuando los equipos comparten una entidad de cliente bien definida y necesitan comprobar su avance durante tareas frecuentes. Si se configuran los permisos correctamente, el usuario comercial podría ver el resultado que necesita sin recibir copias en correo o en carpetas de inventario.

Pero utilizar un mismo proveedor no demuestra que la separación exista. Comprueba los perfiles reales, las vistas, el historial, las exportaciones y los permisos de administrador. Un archivo comercial que admite todas las columnas no se vuelve seguro porque la pantalla principal oculte algunas. Pregunta cómo se registra la decisión que afecta al cliente y si la persona que crea un presupuesto puede también cambiar esa decisión. Pide evidencia del entorno y del plan que se ofrece.

Ten en cuenta qué sucede al modificar el proceso. Una empresa puede añadir otra sede, otra entidad comercial o un responsable externo que no deba ver las operaciones de inventario. Comprueba si se pueden aplicar límites apropiados sin crear copias completas. Si el producto no separa las funciones como requiere el negocio, unificar aplicaciones puede aumentar el riesgo de acceso o de cambios improcedentes aunque se reduzca el trabajo de introducción de datos.

## Cuándo puede convenir mantener dos sistemas

Separar las herramientas puede tener sentido si el mayorista ya cuenta con un proceso especializado, otro equipo es responsable de las decisiones o las evidencias deben conservarse fuera de la aplicación comercial. El inventario puede concentrarse en stock, memo y ventas mientras el sistema de revisión conserva el expediente. Ese diseño evita compartir documentos completos, siempre que el dato mínimo se transfiera o consulte mediante un proceso aprobado y se mantenga coherente.

El coste de este modelo suele estar en los límites: coincidencia de clientes, actualizaciones, incidencias y cambios de proveedor. Busca integraciones o procedimientos que se puedan verificar con los datos realmente disponibles, sin suponer que existe una API o un conector concreto. Puede bastar un procedimiento manual para pocos casos si es consistente, queda registrado y se revisa a tiempo. Con más actividad, mide cuánto tarda el equipo en comprobar el estado y quién detecta una diferencia. La automatización no arregla un identificador ambiguo.

Si hay una integración, asigna quién atiende cada fallo. Cuando llega un estado sin referencia conocida, no lo apliques a un cliente por coincidencia de nombre. Si llega una revisión fuera de orden, verifica cuál prevalece con su fuente y fecha. Si se interrumpe la transmisión, deja visible la última confirmación o la falta de una confirmación actual. Decide de antemano qué acciones puede seguir haciendo ventas y cuáles deben esperar a que se resuelva la incidencia.

| **Criterio** | **Plataforma común** | **Sistemas separados** |
|---|---|---|
| Referencia del cliente | Comprueba que las funciones usan el registro adecuado | Exige correspondencia aprobada entre identificadores |
| Acceso a documentos | Prueba perfiles, búsquedas y archivos descargados | Mantén evidencias en el entorno de revisión y comparte lo mínimo |
| Cambios de estado | Verifica quién decide y quién puede leer | Verifica vigencia, recepción y gestión de discrepancias |
| Continuidad | Prueba qué ocurre si un módulo no responde | Define contingencia si falla el enlace entre sistemas |

## Caso KYC-088: un presupuesto, dos referencias y una decisión pendiente

KYC-088 es un caso ficticio de un mayorista que conserva inventario y solicitudes en su sistema comercial y utiliza un servicio externo para registrar decisiones de revisión. Ventas recibe una petición de presupuesto para un diamante disponible. La vendedora necesita conocer el estado vigente del cliente y la referencia del caso, no copias de documentos de identidad. El servicio de revisión sigue siendo la fuente autorizada de la decisión, aunque el equipo comercial vea el estado mínimo conforme al procedimiento.

Al abrir la solicitud, el nombre comercial coincide, pero el identificador devuelto por el servicio de revisión no corresponde al identificador autorizado de la ficha. En lugar de aplicar el estado por similitud de nombres, la vendedora marca la solicitud como pendiente y registra la discrepancia. Puede continuar con las tareas preliminares permitidas, pero no sustituye el estado ni confirma el paso que requiere revisión. La persona a cargo resuelve la correspondencia con la evidencia aprobada y confirma el registro correcto.

Después del examen, el servicio externo registra la decisión asociada al cliente correcto. El equipo comercial recibe o comprueba únicamente el estado, su fecha y la referencia del caso que se le permite consultar. La ficha no contiene los documentos que se usaron en la revisión. El responsable deja constancia de qué identificador causó la discrepancia y cómo se corrigió para que el mismo error no pase inadvertido más adelante.

La prueba puede repetirse en una plataforma común: simula una ficha duplicada o una referencia equivocada y verifica que un perfil comercial no puede asociar libremente una decisión de otro cliente. El diseño con menos herramientas no reduce por sí mismo la necesidad de ese control. La evidencia útil muestra qué vio la vendedora, qué quedó pendiente y cuál fue el usuario autorizado que resolvió la coincidencia.

## Diseña la correspondencia y la gestión de excepciones

Mantén un identificador comercial estable por entidad y una referencia distinta de caso. Una misma empresa puede tener varias revisiones a lo largo del tiempo, por lo que el identificador del cliente no sustituye la referencia de decisión. No derives la relación de un nombre abreviado, un correo compartido o la ubicación del negocio. Al combinar o corregir duplicados, conserva los vínculos históricos y verifica qué estado sigue aplicando. Si cambia la entidad, no arrastres automáticamente el resultado anterior.

Define cómo se corrigen errores y quién puede corregirlos. Documenta el dato que llegó, su fuente, la actualización que se autorizó y la fecha. Una captura puede ayudar a mostrar lo visto, pero no sustituye un registro autorizado si el estado cambia continuamente. Si hay que resolver una incidencia fuera de la aplicación, guarda la referencia y el resultado en el expediente que corresponda sin copiar información sensible a herramientas de soporte.

Añade un paso para comprobar la situación tras una corrección. Si la ficha comercial ya muestra el estado correcto, verifica también que la referencia nueva se aplica a solicitudes abiertas y que la anterior no se sigue usando en filtros, plantillas o exportaciones. No borres la historia de una solicitud solo porque se corrigió el maestro. Mantén separados los datos que se consultaron cuando se tomó la decisión y los datos vigentes para futuras solicitudes.

## Mide la exposición, la carga de trabajo y la continuidad

Cuenta cuántas veces debe pasar un usuario de un contexto al otro, quién crea duplicados y cuánto tarda el equipo en resolver un estado dudoso. El volumen de accesos no es la única medida: cinco consultas rápidas pueden ser menos costosas que una incidencia en que nadie sabe qué decisión está vigente. Revisa también la cantidad de lugares que contienen documentos sensibles y cómo se retira el acceso cuando cambia un rol. Evalúa los costes de configuración y de mantenimiento, no solo las licencias.

Una prueba controlada debe incluir un usuario comercial, alguien autorizado a revisar y un registro ficticio. Comprueba si el comercial puede localizar la ficha, ver el estado mínimo y remitir un caso sin abrir los anexos. Después intenta una descarga de datos con ese mismo perfil y confirma qué campos salen. Repite con la referencia de otro cliente y con una actualización pendiente. Si se abre un documento no previsto, registra la exposición como un fallo, no como una ventaja de acceso.

Para continuidad, ensaya una caída del enlace o una decisión que pasa de vigente a pendiente justo antes de una operación. Registra quién recibe el aviso, qué información se puede usar todavía y quién vuelve a abrir la solicitud cuando se restablece la fuente. Una hoja descargada puede servir de referencia temporal, pero no debe confundirse con estado vigente. Asegúrate de que una persona pueda explicar la diferencia sin recurrir a un administrador.

## Qué revisar en una demostración de Carat Logic

Carat Logic presenta [Inventory](/es/inventory) para organizar existencias y operaciones y [KYC](/es/kyc) para gestionar solicitudes, documentos y revisiones. La sección 10 de sus [términos](/es/terms) excluye la verificación de identidad y la comprobación contra listas de sanciones. No confundas la gestión de un expediente con la ejecución de esas tareas ni des por hecho un intercambio automático con otra herramienta.

En una [demo de Carat Logic](/es/contact-us?tab=demo), lleva KYC-088 con identificadores ficticios y pide que se muestre qué ve cada perfil, quién mantiene la referencia y qué ocurre si no coincide. Si ya usas una herramienta externa, pregunta qué configuración se ha comprobado y qué se resolvería mediante un procedimiento operativo. Escoge la arquitectura que te permite llegar a una decisión fiable sin ampliar el acceso a información innecesaria.

## Preguntas frecuentes

### ¿Tiene que estar el KYC separado del inventario de diamantes?

No necesariamente. Lo importante es definir responsabilidades, acceso y fuente autorizada del estado. Pueden lograrse con una plataforma o con herramientas distintas si sus controles funcionan en la práctica.

### ¿Qué necesita consultar un vendedor antes de tramitar una solicitud?

El estado o la autorización que corresponda, una referencia y, cuando proceda, su vigencia. No necesita por defecto documentos o notas de revisión.

### ¿Quién debe poder cambiar el estado del cliente?

La persona autorizada por la política de revisión. Un usuario comercial puede advertir una discrepancia o remitir una solicitud, pero no debería cambiar el resultado sin autorización.

### ¿Qué pasa si dos clientes tienen el mismo nombre?

Confirma la entidad con identificadores y evidencias aprobadas. No traslades una decisión de un cliente a otro por coincidencia de nombre.

### ¿Cómo se detecta una decisión caducada?

Indica fecha de decisión o actualización, criterio de vigencia y responsable para volver a comprobarla. No conviertas el último estado conocido en una aprobación indefinida.

### ¿Se puede compartir el expediente completo con ventas?

No es el punto de partida. Define qué información necesita la función y verifica los permisos antes de compartir cualquier dato adicional.

### ¿Qué hago si falla el enlace entre dos herramientas?

Aplica la contingencia autorizada, que puede incluir dejar pendientes las acciones que necesitan confirmación. Registra la incidencia y repite la comprobación al volver el servicio.

### ¿Una aplicación común garantiza que no haya duplicados?

No. Prueba la creación y corrección de duplicados, el vínculo de casos y las exportaciones con perfiles reales.

### ¿Gestionar un expediente sustituye verificar identidades o listas de sanciones?

No. Son funciones distintas que requieren comprobar quién las ejecuta y con qué alcance. Los términos de Carat Logic excluyen esas comprobaciones.

### ¿Qué criterio usar para decidir?

Escoge el modelo que mantiene un estado fiable por cliente, limita el acceso a evidencias para cada función autorizada y permite resolver diferencias con responsables y plazos claros.
