## Resumen

Antes de conectar tu inventario con Rapaport Trade, antes RapNet, confirma qué flujo está autorizado para la cuenta, qué campos acepta y cómo verás el resultado de una alta, una reserva o una retirada. Coteja la referencia de cada diamante y deja por escrito la unidad del precio. En el caso ficticio RAP-059, D-059 pesa 1,25 ct y el precio aprobado es de 4.000 USD por quilate: el importe de la piedra es 5.000 USD antes de extras, no 5.000 USD por quilate. Comprueba ese resultado en la vista receptora y verifica la disponibilidad en el inventario antes de comprometer la pieza.

## Identifica el flujo antes de adaptar el inventario

En un proyecto de integración se pueden mezclar objetivos diferentes. Un mayorista puede querer publicar sus diamantes, recibir stock para otros usos autorizados o mostrar opciones de búsqueda en una experiencia comercial. La documentación de [API y paquetes SDK de Rapaport](https://help.rapaport.com/en/articles/4465470-rapaport-apis-and-sdk-packages) es el punto de partida para confirmar qué vía corresponde al propósito y a la cuenta. Subir inventario y utilizar Instant Inventory para búsqueda o visualización no son la misma tarea. No supongas que los permisos, campos o efectos de una operación se trasladan entre ambas.

Anota quién administra la cuenta y acuerda qué acciones necesita realizar la integración. Si se necesita acceso mediante API, obtén las credenciales específicas por el procedimiento autorizado. No compartas la contraseña de un miembro para que el proveedor técnico pueda improvisar una conexión. Pide al administrador que confirme qué cuenta y permisos deben destinarse a la tarea, quién supervisará el acceso y cómo se retiraría si se cambia de integración. Esa organización es útil incluso cuando todavía se trabaja con datos ficticios.

Separa las reglas de un fichero de las del flujo mediante API. Una guía de carga puede describir cómo funciona una importación completa de archivo. Eso no prueba que un mecanismo de API acepte los mismos campos o que utilice las mismas reglas para añadir, modificar o retirar fichas. Confirma el alcance real antes de enviar stock. Si el procedimiento de archivo aplicable reemplaza una lista completa, una selección de prueba podría afectar a referencias que no aparecen en ella. No traslades esa consecuencia a otros mecanismos sin comprobar su documentación específica.

## Prepara la correspondencia entre tu código y la ficha publicada

Cada piedra necesita un identificador que permanezca estable dentro del inventario del proveedor. Cuando se publica en otro sistema, registra la correspondencia entre ese identificador y la referencia que se pueda consultar en la vista receptora. La correspondencia permite reconocer D-059 aunque se corrija el texto descriptivo o se actualice el precio. No uses como sustituto el número de un informe gemológico ni una descripción como «redondo G/VS1», que puede corresponder a varias piedras.

Consulta los [campos y valores reconocidos por Rapaport Trade](https://help.rapaport.com/en/articles/5469769-rapaport-trade-formerly-rapnet-diamond-fields-values). Con esa referencia y la documentación del flujo elegido, prepara una tabla de correspondencia que indique de dónde toma cada campo su valor, cuáles deben validarse y qué confirmación falta. No es necesario copiar todas las columnas del inventario. Deben salir únicamente los datos requeridos o autorizados para esa publicación. Los campos internos de coste, proveedor u observaciones no se incluyen en un catálogo por el hecho de estar junto a la descripción del diamante.

| **Área** | **Qué revisar en el origen** | **Qué verificar en la vista receptora** |
|---|---|---|
| Identidad | Referencia estable del proveedor y piedra exacta | La ficha esperada corresponde a esa referencia |
| Características | Forma, peso y descripciones normalizadas, según alcance | Las unidades y valores se interpretan correctamente |
| Documentos | Fuente de graduación y datos pertinentes | Se muestran solo los valores admitidos y aprobados |
| Precio | Divisa, base de cálculo y campo elegido | La cifra no se muestra bajo otra unidad |
| Disponibilidad | Estado autorizado y decisión sobre reservas o retirada | La piedra solo se ofrece cuando corresponde |

Revisa también los [requisitos de publicación de diamantes](https://help.rapaport.com/en/articles/4683191-diamond-listing-requirements-grading-source-location-gia), que tratan aspectos como fuente de graduación, ubicación y GIA. Comprueba cuáles aplican a la piedra, el perfil y el flujo concretos. Si falta una referencia necesaria o un dato no se puede verificar, no lo rellenes a partir de otra piedra. Retén ese registro hasta que se pueda documentar. Una prueba que solo incluye fichas completas no revela qué pasará cuando falte un campo importante.

## Caso RAP-059: no confundas el precio por quilate con el total

D-059 es un diamante natural blanco de talla redonda, de 1,25 ct, con grados G y VS1. El equipo autoriza un precio de 4.000 USD por quilate para la prueba. El importe de la piedra antes de extras es 1,25 × 4.000 USD, es decir, 5.000 USD. La cifra que corresponde a un campo de precio por quilate es 4.000 USD. Si alguien coloca 5.000 USD en ese campo, habrá cambiado la base del precio, aunque el número coincida con el total autorizado en otra columna.

La [guía de carga de diamantes en Rapaport Trade](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-on-rapaport-trade-formerly-rapnet) describe el precio por quilate y la opción de descuento como alternativas. Según esa guía, si se proporcionan ambos, prevalece el precio por quilate. No uses dos representaciones a la vez con la expectativa de que el sistema coteje o corrija automáticamente una discrepancia. Decide de antemano qué entrada se usará y confirma qué admite la vía concreta antes de automatizar la publicación.

Un buen control presenta en columnas distintas el peso, el precio unitario, la divisa y el total calculado para revisión. Pídele a otra persona del equipo que interprete la cifra desde la vista receptora. Si ve un precio de 5.000 USD, debe poder distinguir si se refiere a la piedra o a cada quilate, sin leer el archivo de origen. Comprueba también cómo se muestran los decimales y los separadores de miles. Un valor que se puede leer en una hoja local no necesariamente se importará o visualizará con el mismo formato.

Conserva la autorización del precio y la revisión en la que se usó. Si después cambia el precio y el peso no cambia, vuelve a comprobar qué se publicó. Si el resultado no se puede interpretar con claridad, no des por concluida la prueba simplemente porque la ficha se haya recibido. Si el importe aprobado excluye conceptos adicionales, conserva esa distinción en el proceso comercial. El cálculo de este ejemplo no afirma qué extras existen o cómo se gestionan en cada cuenta.

## Cómo probar disponibilidad, reserva y retirada

Prepara un piloto aprobado con fichas de ejemplo que representen tres situaciones: disponible, reservada y retirada. Para D-059 disponible, comprueba que el código y las características aparezcan en la vista que utilizará el destinatario correspondiente. Para el registro reservado, revisa si deja de ofrecerse como libre según el flujo configurado. Para el retirado, comprueba que ya no se pueda interpretar como una opción activa. No tomes la confirmación de envío ni una captura interna como prueba de lo que ve el destino.

Una reserva en el inventario no equivale a una venta ni debe deducirse del hecho de que alguien pueda buscar una piedra. Define quién confirma un compromiso y con qué estado de referencia se toma la decisión. Si D-059 queda apartado, verifica cómo cambia el canal antes de responder a solicitudes posteriores. Si la vista externa todavía no coincide con el registro interno, evita tratarla como autoridad para prometer la pieza y deriva la discrepancia al responsable.

Documenta qué pasos se comprobaron para retirar una referencia vendida o que deja de autorizarse, según la vía de publicación disponible. Asegúrate de que no permanece activa en una lista guardada, una ficha o una vista alternativa que siga permitiendo interpretarla como disponible. No confundas conservar la correspondencia de la ficha en el historial con mantenerla abierta a nuevas consultas comerciales. Una vez retirado el stock, la relación histórica puede seguir siendo necesaria para explicar qué se publicó y cuándo.

Las reservas y retiradas también afectan al alcance del piloto. Usa una selección acordada y no una carga en producción para descubrir qué hace el sistema. Confirma quién puede aprobar una eventual prueba activa y en qué destino se hará. Si no existe todavía un procedimiento autorizado para probar el conector, revisa los ejemplos y la correspondencia sin enviar inventario. Es preferible dejar una comprobación pendiente que afectar una lista que otros compradores están utilizando.

## Cómo revisar errores y evitar publicaciones incompletas

Un resultado válido no es solo que el proceso termine sin mensajes evidentes. Confirma cuántas fichas se esperaban, cuáles aparecen y qué valores quedaron rechazados o pendientes. En el piloto, prepara un caso en el que falte un dato en una copia de prueba y acuerda cómo se documentará la corrección, sin inventar datos de graduación. Si ves que una ficha funciona y otra no, comprueba si la diferencia se debe a campos, permisos o una regla aplicable a esa vía, antes de reenviar.

Guarda un registro sencillo con el identificador interno, la vista receptora comprobada, la fecha, el resultado y la persona responsable. Si se espera una retirada, registra lo que se verificó después del cambio. Si aparecen dos fichas parecidas, revisa su correspondencia antes de eliminar una o reasignar el identificador. Dos diamantes pueden compartir peso, forma y grados; esa coincidencia no reemplaza la referencia estable ni el cotejo de la pieza.

Evita cambios masivos como solución rutinaria a una sola discrepancia. En una ruta por archivo, revisa el alcance documentado antes de usar una importación que pueda sustituir un conjunto. En un flujo de API, confirma las operaciones y sus efectos con documentación específica en vez de reproducir lo que se hace con una hoja. El control que necesitas es el mismo en ambos casos: qué stock estaba autorizado, qué se pretendía cambiar, qué cambió en el destino y qué referencias deben permanecer como estaban.

## Qué responsabilidades conviene asignar

Compras e inventario deben confirmar el código, las características y el respaldo documental de la piedra. Ventas aprueba el precio, su unidad y el alcance para la publicación. La persona administradora confirma qué cuenta y permisos se usarán, y el responsable de integración valida el mecanismo con lo que admite ese flujo. Decide también quién resuelve contradicciones cuando el inventario dice reservado, pero la ficha todavía aparece como disponible. No hagas que cada responsable descubra por su cuenta qué proceso manda.

Antes de ampliar la integración, pon el piloto por escrito: ejemplos autorizados, campos y valores esperados, prueba del precio unitario y comprobaciones de disponibilidad. Asigna a alguien que no haya preparado la correspondencia para cotejar la vista receptora. Una ampliación es más fácil de revisar si ya se resolvieron discrepancias de unidad, divisa o interpretación de estado con pocas referencias. Si aparecen problemas nuevos al aumentar el alcance, reduce la selección a un tamaño que pueda comprobarse sin perder la pista de lo publicado.

También conviene revisar qué sucede cuando termina la relación con una cuenta, cambia el proveedor técnico o se deja de usar un flujo autorizado. Identifica quién debe confirmar la retirada del acceso y quién comprueba que las fichas ya no se ofrecen cuando no corresponde. Conserva la correspondencia histórica sin reutilizar credenciales ni asumir que desactivar una conexión borra de inmediato lo que ya se publicó. Esta revisión separa el cierre del acceso técnico del cierre comercial de las referencias.

## Qué verificar en una demostración de Carat Logic

La [página principal de Carat Logic](/es) anuncia envío y recepción de stock con Rapaport Trade. Su página de [inventario de diamantes](/es/features/diamond-inventory) muestra datos de fichas, especificaciones y referencias para precios. Estas páginas orientan sobre qué evaluar; no confirman todos los campos de una versión, los permisos de tu cuenta ni cómo se ejecuta cada publicación o retirada. Valida el mecanismo exacto con la documentación y con responsables autorizados antes de poner inventario real en circulación.

En una [demostración de Carat Logic](/es/contact-us?tab=demo), lleva el caso RAP-059 y pide la correspondencia entre la referencia interna y la ficha receptora. Comprueba cómo se conserva el precio de 4.000 USD por quilate, cómo se presenta el total de 5.000 USD antes de extras y qué resultado se puede verificar para una piedra disponible, reservada y retirada. La prueba debe permitir que inventario y ventas entiendan el resultado sin depender de suposiciones sobre la conexión.

## Preguntas frecuentes

### ¿RapNet y Rapaport Trade se refieren aquí a la misma plataforma?

La documentación actual citada utiliza Rapaport Trade y lo identifica como el nombre que sucede a RapNet. Usa el nombre vigente al solicitar documentación o soporte.

### ¿Es lo mismo cargar diamantes que usar Instant Inventory?

No. Publicar stock y consultar o mostrar inventario son tareas diferentes. Confirma qué vía y permisos necesitas para el objetivo concreto.

### ¿Qué precio por quilate se usa para D-059?

4.000 USD por quilate. Como pesa 1,25 ct, el total de la piedra es 5.000 USD antes de extras. No introduzcas ese total como precio por quilate.

### ¿Qué ocurre si se rellenan precio por quilate y descuento?

Según la guía de carga citada, prevalece el precio por quilate. Confirma el comportamiento y los campos de tu vía específica antes de publicar.

### ¿Debo usar el número de informe como referencia de stock?

No. Conserva el identificador estable del proveedor y la correspondencia con la ficha receptora. Los datos gemológicos cumplen una función distinta.

### ¿Puedo reutilizar todas las columnas del archivo en la API?

No lo des por supuesto. Verifica los campos y valores admitidos por la versión y vía elegidas. La documentación de archivo no prueba que exista la misma operación mediante API.

### ¿Quién debe autorizar las credenciales de la integración?

La persona administradora de la cuenta, por el procedimiento autorizado. No compartas una contraseña de miembro para suplir ese proceso.

### ¿Cómo sé que una reserva ha quedado reflejada?

Comprueba el registro interno y la vista receptora autorizada. Una confirmación de envío no demuestra que la piedra haya dejado de mostrarse como disponible.

### ¿Por qué revisar el alcance de una carga completa?

Según el procedimiento de archivo aplicable, una sustitución completa puede afectar fichas que no figuran en el archivo. Verifica el alcance antes de usarla y no extrapoles ese comportamiento a la API.

### ¿Cuándo conviene ampliar el piloto?

Cuando se hayan confirmado identidad, características, precio y estado en casos autorizados de disponibilidad, reserva y retirada, con un procedimiento claro para corregir discrepancias.
