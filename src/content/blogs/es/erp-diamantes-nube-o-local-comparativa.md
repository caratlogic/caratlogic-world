## Resumen

Si varias sedes, vendedores y equipos de almacén necesitan consultar la disponibilidad de una piedra, un ERP en la nube suele ser una opción razonable para evaluar primero. Si el trabajo se concentra en una sola oficina con periféricos específicos o cortes frecuentes de internet, conviene probar también un sistema local. Ninguna arquitectura es por sí sola más fiable, segura o económica. Lo decisivo es quién puede modificar el estado del diamante, desde dónde se puede consultar el resultado y cómo se trabaja cuando falla una conexión.

No confundas una aplicación instalada con una base de datos aislada, ni un programa alojado con uno que funciona sin conexión. Pide una prueba desde el almacén, desde un dispositivo comercial y durante un corte simulado. Compara el coste de licencias, dispositivos, soporte e interrupciones, y deja por escrito quién atiende cada problema antes de elegir.

## Qué significa realmente «en la nube» o «de escritorio»

Un ERP es un sistema que reúne procesos empresariales como inventario, ventas y movimientos de mercancía. En el negocio del diamante, una pregunta sencilla sirve para entender su arquitectura: cuando un empleado marca una piedra como colocada en memo, ¿qué registro consulta el siguiente vendedor? Si consulta la misma fuente y puede distinguir pendiente de confirmado, el equipo tiene una base para coordinarse. Si abre una lista guardada ayer, puede estar viendo una copia que ya no refleja el estado comercial.

La publicación [SP 800-145 del NIST](https://csrc.nist.gov/pubs/sp/800/145/final) define la nube en términos de acceso por red a recursos compartidos bajo demanda. Esta referencia aclara el lenguaje, pero no certifica a un proveedor ni describe cómo se comporta una aplicación durante un apagón. En un servicio SaaS, el proveedor aloja la aplicación y la empresa accede al servicio según lo contratado. Conviene comprobar con qué dispositivos, permisos y redes se puede trabajar realmente.

Un ERP de escritorio se ejecuta mediante un cliente instalado. Puede usar una base de datos en el propio ordenador, una base central en la red de la oficina o un servidor compartido en otra ubicación. También se puede abrir un programa tradicional desde un escritorio remoto alojado. Estas opciones no se comportan igual ante la pérdida de internet, un fallo de red interna o la avería de un equipo. Antes de comparar precios, pide que el proveedor dibuje dónde está la aplicación, dónde se guardan los datos y cómo se conecta cada usuario.

| **Arquitectura** | **Qué comprobar en un día normal** | **Qué podría impedir el trabajo** |
|---|---|---|
| Programa local sin servidor compartido | Quién usa el equipo principal y cómo publica los cambios | Fallo del ordenador o uso de copias desactualizadas |
| Cliente instalado con servidor interno | Qué sedes comparten el registro y cómo se conectan | Fallo del servidor, la red interna o el acceso remoto |
| Escritorio remoto alojado | Inicio de sesión y redirección de impresoras y lectores | Pérdida de sesión, conexión o compatibilidad del periférico |
| Aplicación SaaS | Acceso desde cada lugar, roles y actualización de estados | Incidencia del servicio, red local o credenciales |

## Una disponibilidad comercial que todos puedan interpretar

Una empresa puede tener un diamante en la oficina sin que esté disponible para la venta. Podría estar reservado, pendiente de confirmación, en tránsito o asignado a un cliente. Del mismo modo, que una piedra esté fuera no significa que se haya vendido. La arquitectura elegida debe ayudar a separar ubicación física, estado comercial y autorización, sin obligar a los equipos a deducirlos de una columna ambigua.

Pide a almacén que defina el significado de cada estado y el momento en que se permite cambiarlo. Ventas debería saber qué fuente tiene autoridad y cuándo el último cambio llegó a su vista. Si el escaparate, el portal profesional o una lista compartida reciben datos de otra forma, comprueba la frecuencia y el tratamiento de fallos. Que un usuario vea el dato actualizado dentro del ERP no demuestra que un catálogo de terceros ya lo muestre.

No se trata de que todos puedan editar. Puede ser suficiente que el comercial vea el estado y solicite un cambio, mientras otra persona tiene permiso para confirmar la asignación. Define también qué campos necesita cada función. Precios de adquisición, datos del proveedor y notas financieras pueden requerir accesos distintos de los datos de talla, peso y disponibilidad. La evaluación debe incluir una sesión con un usuario comercial, no solo con el administrador que demuestra el producto.

## Qué ocurre cuando una sede deja de tener acceso

Separa los fallos en lugar de probar únicamente «sin internet». Un equipo puede perder el wifi y seguir conectado por cable; una oficina puede quedarse sin salida a internet pero conservar su red local; una aplicación remota puede estar indisponible aunque el resto de las páginas cargue. Un sistema alojado no evita los cortes en el local ni una instalación local garantiza continuidad ante un problema eléctrico o del servidor.

Identifica las tareas que toleran una demora y las que dependen de una confirmación actual. Un vendedor puede recopilar la referencia de la piedra, el interés del comprador y un medio autorizado para responder, si la empresa permite registrar estas solicitudes de forma provisional. No por ello debería prometer una entrega. Toda operación que requiera verificar la disponibilidad se queda pendiente hasta que una persona autorizada consulte la fuente vigente.

Pregunta si existe modo sin conexión, qué puede hacerse en ese modo y qué pasa cuando dos usuarios cambian el mismo registro. No presupongas que la función existe. Una vista guardada para consulta no equivale a una base de datos editable y sincronizada. Si el fabricante dice que admite una operación concreta sin red, ensáyala con datos ficticios y compara la hora y el usuario de cada modificación al reconectar.

## Caso ERP-082: una feria, una oficina y un diamante de 1,02 ct

En este ejemplo ficticio, un comerciante tiene la oficina en Amberes y personal de ventas que se desplaza a ferias. Una vendedora muestra a un comprador una lista de diamantes preparada al comienzo de la jornada. Le piden reservar una piedra de 1,02 ct, pero en ese momento falla el wifi de la feria. Al mismo tiempo, en la oficina, el responsable de existencias asigna esa misma piedra en un memo de salida.

La vendedora registra la solicitud como pendiente por el procedimiento documentado. No utiliza la lista del inicio del día como confirmación ni modifica una copia para «reservar» la pieza. Cuando recupera el acceso, consulta el estado actual y envía la petición al responsable de stock designado. Este confirma la asignación anterior y decide si corresponde ofrecer una alternativa. El comprador recibe una respuesta definitiva solo tras esa comprobación.

Con un SaaS, comprueba que ambos usuarios pueden leer la fuente autorizada cuando tienen conexión y que el flujo provisional no confunde a compradores ni empleados. Con una instalación local conectada a un servidor de oficina, comprueba qué ocurre cuando la conexión remota falla y si existe un canal autorizado alternativo para verificar el estado. Si el ERP vive en un solo equipo, determina quién puede consultar ese equipo cuando los vendedores no están en el edificio. En los tres diseños, una lista vieja sigue siendo una lista vieja.

El resultado que se quiere observar no es «la pantalla se abre». Es que nadie confirma dos veces la misma piedra y que, al volver la conexión, la solicitud pendiente llega a la persona adecuada. Usa un responsable distinto para actuar como comprador simulado y tomar nota del mensaje recibido. Si ventas cree que tiene una reserva y almacén piensa que solo hay una consulta, el procedimiento necesita correcciones aunque las aplicaciones no hayan mostrado errores.

## Prueba impresoras, lectores e integraciones donde se usan

Enumera los dispositivos necesarios: una impresora de etiquetas junto al almacén, lectores de códigos, equipos que muestran informes y estaciones comerciales. Prueba cada elemento con los dispositivos, el navegador o la aplicación instalada y los derechos de usuario que usarás. Una etiqueta puede imprimirse pero cortar un código por el tamaño de página. Un lector puede introducir caracteres en el campo equivocado si el tipo de entrada no se configuró del mismo modo que en el piloto.

Una aplicación de navegador puede trabajar con un servicio de impresión local o con dispositivos admitidos, pero no todos los modelos ni todos los entornos funcionan de la misma forma. Un escritorio remoto también puede requerir redirigir una impresora o preparar el acceso a otro equipo. Solicita que se identifiquen los componentes, quién los mantiene y cómo se prueba una actualización sin interrumpir el puesto que recibe nuevos diamantes.

Para una integración contable o comercial, pregunta si se trata de una carga manual, una conexión gestionada o un desarrollo que deberá mantener el equipo. Identifica qué sistema origina el dato y quién atiende el error. Si el ERP dice «enviado» y la plataforma destinataria no recibió nada, lo útil es poder localizar el problema y evitar repetir el envío a ciegas. No confundas la presencia de un conector con la cobertura de todos tus procesos.

## Aclara quién mantiene qué

Con un sistema local puede corresponder a la empresa mantener equipos, resolver problemas de red y coordinar actualizaciones. Con un producto alojado, el proveedor suele operar parte de la infraestructura, pero el negocio sigue gestionando usuarios, permisos, equipos, conexión local y reglas de la operación. En ambos casos pregunta qué responsabilidades quedan de cada lado y qué recurso tiene el equipo si un componente no responde.

Define qué franja resulta aceptable para el mantenimiento. Un almacén que cierra a una hora fija puede reservar un momento distinto al de una mesa comercial que atiende a compradores de otras zonas. Pregunta cómo se avisa de los cambios y dónde comprobar qué componente se verá afectado. Antes de una feria, acuerda quién verifica la sesión y los periféricos y quién recibe una incidencia mientras la persona que administra el sistema está fuera.

Evita basar la decisión en «seguro» o «gestionado» sin detalles. Comprueba qué persona puede otorgar o retirar acceso, si los permisos de usuario afectan a las vistas y a las exportaciones que realmente se usan y cuál es el procedimiento de soporte. Para necesidades específicas como autenticación corporativa, residencia de datos o niveles de disponibilidad, obtén confirmación documental y aplica tus criterios internos. No traslades un compromiso de otro plan o proveedor a la propuesta que estás estudiando.

## Calcula el coste de trabajar, no solo el de instalar

Compara escenarios con el mismo alcance. Incluye usuarios, sedes, dispositivos, conectividad, soporte, integraciones, actualizaciones y tiempo de administración. Distingue los gastos iniciales de los costes recurrentes y de los que solo aparecen cuando incorporas otra sede o cambias una impresora. Un presupuesto con todos los gastos posibles y otro con solo la cuota mensual no se pueden comparar directamente.

Calcula el tiempo que requiere mantener copias, revisar estados y corregir errores, sin inventar un importe por cada operación que no se ha medido. Puedes pedir a dos personas que anoten cuánto tardan en localizar la misma piedra o reconciliar una reserva dudosa. Si siempre intervienen el almacén y dos vendedores, el problema ocupa más tiempo del que reflejan los minutos del programa. Introduce esa carga en el cálculo y contrástala con la prueba de cada alternativa.

Antes de decidir, comprueba también qué sucede cuando crece el equipo. ¿Hace falta más hardware? ¿Quién incorpora a un vendedor temporal y le retira el acceso al acabar? ¿Cuánto cuesta una integración al cambiar de programa contable? Haz una lista corta de dependencias que puedan modificar el presupuesto. Los costes de una interrupción o de una carga manual son estimaciones para comparar, no garantías de ahorro.

## Qué alternativa evaluaría primero

Para una empresa que negocia desde varias ubicaciones y necesita consultar el mismo estado de stock, evaluaría primero un ERP en la nube, siempre sujeto a una prueba de red, permisos e integraciones. Para un equipo que trabaja casi por completo en una oficina y necesita equipos locales específicos, incluiría un cliente instalado en la comparación. En ambos casos descartaría la opción que no permite mantener una fuente autorizada de disponibilidad o gestionar una consulta pendiente de forma clara.

[Carat Logic](/es) describe un servicio en la nube para gestionar inventario de diamantes y gemas, consultar estados de memo y configurar permisos. En una [demo de Carat Logic](/es/contact-us?tab=demo), lleva una situación similar a ERP-082 con datos inventados y pide que dos usuarios actúen desde los puestos que se usarían de verdad. Comprueba cómo se ve el estado, quién puede modificarlo y qué pasos quedarían fuera del software si falla la red. Para evaluar copias, recuperación y exportación, pide evidencias separadas: no son una consecuencia automática de la arquitectura elegida.

## Preguntas frecuentes

### ¿Cuál es la ventaja de un ERP en la nube para una mesa de diamantes?

Puede facilitar que almacén y vendedores consulten el mismo inventario desde diferentes lugares. Confirma el funcionamiento en los dispositivos, ubicaciones y perfiles que tendrá tu empresa.

### ¿De escritorio significa que solo puedo usarlo en un ordenador?

No. Un programa instalado puede conectarse a un servidor central. Pregunta dónde guarda los datos y cómo acceden otras sedes o los equipos comerciales.

### ¿Un ERP en la nube funciona siempre sin internet?

No. La disponibilidad de un modo sin conexión y sus límites dependen del producto. Prueba las operaciones concretas y qué ocurre al conectar de nuevo.

### ¿Qué hago si el wifi falla durante una feria?

Aplica el procedimiento aprobado de solicitudes pendientes. No prometas una piedra basándote en una copia antigua. Verifica el estado vigente o deriva la petición al responsable de stock.

### ¿Se pueden usar impresoras y lectores con un sistema en la nube?

Depende del producto, del equipo y de la configuración. Prueba la etiqueta, el lector y el puesto real antes de considerar resuelta la compatibilidad.

### ¿Un ERP local es más seguro que uno alojado?

No por defecto. Compara controles de acceso, mantenimiento, soporte y responsabilidades. El usuario se ocupa de parte de la operación en ambos modelos.

### ¿Qué diferencia hay entre alojar un escritorio remoto y usar SaaS?

Un escritorio remoto presenta una aplicación instalada en otro equipo. SaaS entrega un servicio operado por el proveedor. Comprueba sus efectos prácticos en permisos, sesiones y periféricos.

### ¿Cómo sé si la disponibilidad que veo está actualizada?

Identifica la fuente autorizada, cuándo se produjo el cambio y qué vista o exportación consultas. Verifica los canales externos por separado.

### ¿Qué costes conviene sumar a la licencia?

Considera equipos, red, integraciones, actualizaciones, soporte, formación y horas internas. Usa el mismo alcance y las mismas sedes para comparar propuestas.

### ¿Se pueden decidir nube y escritorio solo con una demo?

No con una presentación genérica. Pide ensayos en los puestos reales o equivalentes, con perfiles comerciales y de almacén, y documenta qué tareas fallan sin conexión.
