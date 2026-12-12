## Resumen

Prepara la ficha del comprador a partir de una lista de campos aprobados, no de una copia del inventario interno a la que después le ocultas columnas. En el caso ficticio PUB-057, el comprador A puede ver D-057, un diamante suelto de 1,08 ct, algunos detalles autorizados y una oferta de 4.250 €. El nombre del proveedor y el coste de adquisición quedan en el registro interno. El comprador B no recibe automáticamente ese precio. Antes de compartir, abre la ficha como destinatario de prueba y revisa también lo que se puede descargar, los nombres de los archivos, las previsualizaciones y los adjuntos.

## Qué debe contener la ficha del comprador

Empieza por la finalidad del envío. Para revisar una piedra, un comprador puede necesitar su referencia, peso, descripción y material autorizado. Para valorar una oferta, puede necesitar también el precio que se le ha aprobado para esa unidad. Esto no significa que necesite el coste al que el mayorista la adquirió ni la identidad de su proveedor. Distinguir esos datos desde el principio evita tomar como plantilla una hoja creada para compras o para administración, que responde a otra tarea.

Diseña la ficha externa con una lista cerrada de campos: solo se incorpora lo que está explícitamente permitido para el destinatario y el canal. Un campo añadido al inventario interno la semana siguiente no debería aparecer por defecto en la vista comercial. Si ventas necesita incorporar una característica nueva, decide primero qué debe ver el comprador y de qué fuente debe salir esa descripción. Conserva en el inventario los detalles necesarios para compras, conciliación o revisión, sin exponerlos para facilitar la exportación.

| **Dato** | **Dentro de la empresa** | **Vista aprobada para el comprador A** |
|---|---|---|
| Identificador de stock | D-057 | D-057 |
| Peso | 1,08 ct | 1,08 ct |
| Descripción y archivos | Datos y evidencias de trabajo | Solo los detalles y adjuntos autorizados |
| Importe | Coste y precio comercial separados | Oferta autorizada de 4.250 € |
| Proveedor | Ficha de compra y documentos internos | No se incluye |

El concepto de [mínimo privilegio del NIST](https://csrc.nist.gov/glossary/term/least_privilege) sirve como punto de partida: concede solo el acceso necesario para la tarea. Para el mayorista, esto significa que la ficha, el enlace, el archivo y el perfil de prueba deben adaptarse al uso concreto, no a todos los datos que el sistema sería capaz de mostrar. No es una certificación de seguridad; es un criterio para decidir qué se comparte y qué se queda en el registro interno.

## Caso PUB-057: mismo diamante, permisos distintos

D-057 es un diamante suelto de 1,08 ct. En el inventario interno se relaciona con el proveedor ficticio Vendor S y tiene un coste de adquisición de 3.350 €. Para el comprador A se ha autorizado una oferta de 4.250 €, junto con determinados detalles del diamante. Los dos importes cumplen funciones distintas. No uses como precio externo una columna nombrada «importe» sin comprobar de cuál se trata. Tampoco sustituyas el coste de la ficha interna por el precio aprobado para evitar que salga: perderías el dato de compra sin solucionar el diseño de la salida externa.

La ficha entregada para A puede decir: «D-057 · Diamante suelto · 1,08 ct · Oferta: 4.250 €». Si aparecen otras características o documentos, deben estar aprobados para esa ficha. El ejemplo de salida no contiene los campos de coste o proveedor, ni siquiera con valores vacíos. El comprador B no hereda el precio de A por consultar la misma piedra. Si B tiene otra selección aprobada, comprueba el valor de su propia cuenta o genera su propio archivo; si no tiene precio autorizado, no improvises uno.

El alcance de la autorización tampoco se extiende automáticamente de una vista a otra. El precio que A puede ver al abrir su ficha no tiene por qué aparecer en una galería general, un documento de muestra o una vista de prueba que utilicen otros compradores. Comprueba a qué referencia, destinatario y entrega corresponde la autorización. Para evitar errores al procesar varias solicitudes seguidas, usa identificadores de entrega distintos y valida el destinatario contra la selección final antes de compartir.

## Por dónde pueden salir datos que no se ven en pantalla

La primera fuente de problemas suele ser un archivo reutilizado. Un libro de inventario puede incluir hojas auxiliares para calcular márgenes, fórmulas con referencias internas, notas de compras o propiedades con información innecesaria. Ocultar una hoja o una columna no elimina sus datos. Exporta los campos aprobados a un archivo nuevo y revisa el resultado real. Si una fórmula ayudó a calcular un precio autorizado, normalmente basta con entregar ese valor aprobado, no el conjunto de datos internos que sirvió para obtenerlo.

Revisa los detalles que acompañan a fotos, vídeos y documentos. Un nombre de archivo puede incluir el nombre del proveedor aunque la foto no lo muestre. Una imagen puede revelar una etiqueta de la bolsa o una tarjeta de la sesión. Una previsualización puede usar una versión antigua de la foto, y un PDF adjunto puede incluir una página interna que nunca debía salir. Abre las copias autorizadas, comprueba que corresponden a la piedra y revisa cómo aparecen sus nombres y miniaturas al destinatario. Usa una copia externa solo si está autorizada y no modifica la presentación material de la gema.

La evidencia gemológica merece un control aparte. Si está permitido compartir un informe, envía el documento cotejado y conserva su alcance y hallazgos, sin alterarlos para adecuarlos a una selección comercial. Si un archivo contiene información que no se puede compartir, no lo incluyas por defecto. Revisa si procede ofrecer una descripción separada y aprobada. No conviertas una ficha comercial en un supuesto informe ni borres datos relevantes del documento original.

Por último, comprueba el valor que recibe cada canal, no solo el formato que muestra. Las reglas de presentación pueden esconder un campo en una pantalla sin que ese campo haya quedado excluido de la descarga u otra vista autorizada. Para preparar una salida segura, parte de los campos permitidos y verifica los archivos que el comprador recibe. Limitar los datos antes de generar la entrega reduce la dependencia de que cada plantilla muestre u oculte correctamente todos los campos.

## Cómo revisar una entrega antes de compartirla

Primero fija el alcance: quién es el destinatario, qué referencias se incluyen, qué precio se ha aprobado y qué archivos se pueden abrir. Después genera la vista o exportación desde esa selección aprobada y comprueba los materiales adjuntos. Si dos compradores reciben la misma referencia D-057, no des por sentado que ambas entregas son iguales: coteja el precio y los campos visibles para cada uno. Usa el registro de la entrega para guardar la referencia de la selección y la versión que se preparó.

Abre la vista con una cuenta de prueba que tenga el mismo alcance que el comprador, sin iniciar la revisión como administrador. Comprueba la lista, la ficha de D-057, las miniaturas, los documentos y cualquier descarga habilitada. Si la ficha no muestra un coste, pero el archivo de descarga sí lo incluye, la entrega aún no está lista. Comprueba también, con autorización y en el entorno de prueba, qué ocurre si el enlace se abre con la cuenta B o sin sesión. No uses compradores reales para ensayar una entrega con datos internos.

Después verifica los detalles del envío. Un portal correctamente configurado no corrige un archivo equivocado adjunto a un mensaje ni una previsualización que menciona información interna. Revisa el nombre de la entrega, el texto que acompaña y la lista de destinatarios. Un control adicional útil es pedir a otra persona autorizada que compare lo que ve el perfil de prueba con la lista de datos aprobados. Su tarea no consiste en descubrir sistemas ajenos, sino en confirmar que el archivo y la vista propios entregan solo lo previsto.

Usa una lista breve para no depender de que alguien recuerde todo:

- Identificadores de stock, datos y precios coinciden con la selección autorizada.
- No aparecen proveedores, costes de compra ni campos restringidos en texto, archivos y vistas previas.
- La ficha, el adjunto y la descarga se revisaron como destinatario de prueba.
- Se comprobó qué ocurre al abrir el enlace desde otra cuenta autorizada para las pruebas o sin sesión.
- Se guardaron la versión, el identificador de la entrega y la revisión.

Si el equipo trabaja por lotes, no pruebes únicamente la primera fila. Añade ejemplos con fotos antiguas, documentos opcionales y precios diferentes. A veces una plantilla funciona con fichas completas, pero toma un valor no autorizado cuando falta un dato. Define el comportamiento esperado para los campos ausentes: normalmente resulta más claro omitirlos o mostrar que el dato está pendiente, en lugar de rellenarlos con valores del registro de compras.

## Acceso, reenvío y límites de retirar un enlace

Si una selección se comparte mediante enlace, verifica quién puede abrirlo y bajo qué condiciones. Un enlace abierto y uno protegido por contraseña no son equivalentes. Tampoco toda protección vincula el acceso a una sola persona. Decide cuál encaja con los datos y las condiciones comerciales de la entrega. Si el contenido incorpora un precio específico del comprador A, comprueba que se aplique el alcance acordado incluso cuando el enlace se abre desde un contexto distinto al previsto.

Si el flujo permite desactivar un enlace o cambiar los permisos, comprueba lo que significa para una consulta posterior. No prometas que impide el reenvío, la copia o la consulta de una descarga anterior. Cuando se comparta una selección como archivo, trata el contenido entregado como una copia que puede permanecer fuera del control del mayorista. Reducir las columnas después de enviarla corrige las nuevas versiones, no las anteriores.

Esta diferencia ayuda a decidir qué material no debe salir en absoluto. Si un nombre de proveedor o un coste no puede aparecer para ese destinatario, no confíes en una advertencia que diga «interno» ni en una contraseña aplicada a un archivo que ya contiene esos datos. Genera una salida que no los transporte. Si un documento imprescindible no se puede separar de información restringida sin alterar su contenido, mantén el archivo fuera y consulta qué alternativa autorizada puede cubrir la necesidad del comprador.

## Cómo dejar constancia y corregir una salida incorrecta

Asigna un identificador a cada entrega y conserva la selección aprobada, el destinatario, la fecha, la versión y la persona responsable de la revisión. Guarda el resultado de la prueba externa y, cuando proceda, la identificación de los archivos revisados. No presupongas que el sistema lleva un historial con todos esos detalles; si no lo hace en tu configuración, acuerda cómo se registrarán. La trazabilidad de la entrega sirve para distinguir el archivo que se preparó del que realmente se autorizó a compartir.

Si detectas una salida incorrecta, identifica qué datos se mostraron, por qué canal y a quién se enviaron. Si puedes cerrar un enlace bajo el procedimiento de tu empresa, hazlo conforme a ese proceso y verifica el efecto. Retén la versión afectada para revisar qué pasó y genera una sustitución desde los campos permitidos, no desde la copia que causó el problema. Pasa al responsable la información que necesita para decidir cómo avisar o corregir, sin afirmar que una revocación ha recuperado copias descargadas.

Al cerrar la revisión, comprueba si el problema afecta también a otras entregas creadas con la misma plantilla o lote de archivos. Corregir la ficha de D-057 no resuelve una plantilla que vuelca los mismos campos restringidos en otras exportaciones. Registra qué cambió en la plantilla, repite la prueba con ambas cuentas y valida los formatos que usa el equipo. Un cambio pequeño y bien comprobado suele ser más útil que añadir una segunda capa de ocultación sobre la misma salida.

## Qué verificar en Carat Logic

La [página de inventario de Carat Logic](/es/inventory) describe enlaces de stock con marca para compartir selecciones sin mostrar costes internos ni datos del proveedor. La página de [gestión de inventario de gemas](/es/features/gem-inventory) describe opciones de enlaces abiertos o protegidos por contraseña. Estas funciones dan un punto de partida para revisar el flujo; no sustituyen la comprobación de los campos, precios, adjuntos, exportaciones ni el comportamiento de un enlace reenviado en tu configuración.

Para una [demostración de Carat Logic](/es/contact-us?tab=demo), prepara una piedra ficticia con coste y proveedor internos y dos cuentas con selecciones distintas. Pide ver la ficha de A, luego la de B y cualquier descarga que se permita. Comprueba que ambas salidas parten del mismo inventario sin convertirse en copias del registro interno. El criterio de aceptación es que cada comprador reciba solo lo que se autorizó para él y que el equipo pueda identificar la versión que aprobó.

## Preguntas frecuentes

### ¿Qué datos puedo mostrar al comprador de una gema?

Incluye la referencia de stock, el peso, los detalles y archivos aprobados y, si corresponde, el precio autorizado para ese comprador. No copies todos los campos del registro interno.

### ¿Puedo ocultar el proveedor y el coste en la hoja de cálculo?

Ocultar no equivale a eliminar. Crea una salida nueva solo con campos permitidos y revisa las hojas, notas, fórmulas y propiedades del archivo final.

### ¿Qué puede ver el comprador A en el ejemplo PUB-057?

D-057, diamante suelto de 1,08 ct, los detalles aprobados y su oferta de 4.250 €. No ve el nombre del proveedor ni el coste de adquisición.

### ¿Puede el comprador B usar el precio que aparece para A?

No automáticamente. Solo debe recibir valores autorizados para su propia cuenta, aunque consulte la misma referencia de stock.

### ¿Los nombres de archivos y las miniaturas también requieren revisión?

Sí. Pueden contener etiquetas o datos que no se ven en el texto de la ficha. Comprueba las previsualizaciones y la descarga como las recibe el destinatario.

### ¿Se puede cambiar un informe gemológico para retirar datos internos?

No alteres los hallazgos ni el alcance del documento. Comparte el archivo cotejado si está autorizado o retén el archivo y valida cualquier alternativa descriptiva por separado.

### ¿Una contraseña evita que alguien reenvíe el contenido?

No lo des por supuesto. Comprueba cómo se abre el enlace y qué se puede descargar, y no prometas control sobre copias que ya salieron.

### ¿Basta con revisar la ficha como administrador?

No. Abre una vista con los permisos del comprador y comprueba la ficha, los enlaces y los archivos que realmente puede consultar o descargar.

### ¿Qué sirve para investigar una entrega incorrecta?

Identificador de entrega, versión, destinatario aprobado, fecha, archivos y resultado de la revisión. Si hay una incidencia, verifica qué se compartió y qué controles siguen disponibles.

### ¿Desactivar un enlace elimina archivos ya descargados?

No. Puede limitar accesos posteriores en el flujo verificado, pero no recupera copias que ya se guardaron o se reenviaron.
