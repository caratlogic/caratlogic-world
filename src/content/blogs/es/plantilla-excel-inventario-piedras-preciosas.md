## Resumen

Para controlar piedras preciosas sueltas en Excel, dedica una fila a cada unidad de stock vigente: una gema individual, un lote o una pareja que se ofrece junta. Anota por separado las piezas, el peso total en quilates, la propiedad, la ubicación física y el permiso para ofrecer la mercancía. Así, un zafiro prestado a un comprador sigue en el inventario propio, aunque no esté en la caja fuerte, y una pareja recibida solo para examen no pasa a estar disponible por el mero hecho de tenerla delante. Copia las tablas de ejemplo, enlázalas con el código de stock y verifica cuatro resultados antes de trabajar con mercancía real.

## Decide qué representa una fila antes de copiar la plantilla

El peso y el número de piezas suelen viajar juntos en un albarán, pero responden a preguntas distintas. Una pareja de 2,00 ct contiene dos piedras y se puede administrar como una sola unidad si siempre se ofrece junta. Reserva un código para el conjunto y, si necesitas conservar las medidas o el informe de cada miembro, guárdalos como datos vinculados. En el recuento, suma el conjunto o sus componentes activos, según cómo se gestione, pero no ambos. El mismo criterio sirve para un lote heterogéneo que sale de existencias por partidas.

En el almacén, el código de stock debe coincidir con la etiqueta que el equipo maneja. Si le asignas un código interno a una gema, no lo sustituyas por el del proveedor al recibir una factura corregida. Conserva la referencia externa en su propia columna. Es aconsejable configurar las columnas de códigos y números de informe como texto antes de pegar datos. Así puedes mantener, por ejemplo, una referencia que empieza por cero. Si Excel ya ha eliminado caracteres en un archivo de origen, cambiar el formato después no los recupera: vuelve a la fuente y coteja la referencia antes de usarla.

Si un lote se divide, da de alta los registros resultantes y deja el código original como retirado. Conserva tanto el origen del movimiento como la relación con los registros nuevos. La referencia del lote original sigue siendo útil para localizar una descripción, una compra o una discrepancia, pero deja de contribuir a las existencias vigentes. La comprobación es sencilla: las piezas y los quilates asignados al resto y a la extracción deben cuadrar con los de origen, o la diferencia debe figurar con su causa y aprobación.

## Tablas para copiar en Excel: cuatro registros de prueba

Estas tablas forman un único ejemplo. Puedes copiar los bloques a una sola hoja llamada Stock o mantenerlos en hojas vinculadas por ID. En una sola hoja, conserva una sola columna de ID y añade los demás campos a la derecha, después de comprobar que cada código corresponde a la misma fila. Si mantienes varias hojas, vincula por código, no por posición: ordenar un bloque no debe cambiar la propiedad de una piedra. Son datos ficticios de un comerciante de zafiros, no una especificación de importación.

### 1. Unidad de inventario: código, piezas y peso

| **ID de stock** | **Tipo de unidad** | **Piezas** | **Peso total (ct)** |
|---|---|---|---|
| P-120 | Lote de origen | 6 | 7,80 |
| P-121 | Resto del lote | 5 | 6,50 |
| S-122 | Piedra individual | 1 | 1,30 |
| PAIR-123 | Pareja intacta | 2 | 2,00 |

Pega la tabla con el separador decimal configurado en tu instalación. Comprueba que los quilates se pueden sumar; si se han pegado como texto, las cifras pueden parecer correctas en pantalla y faltar en el total. Deja la unidad «ct» en el encabezado, no dentro de las celdas numéricas. Si necesitas pesos individuales, usa campos separados o una hoja de componentes. La media de una pareja de 2,00 ct es de 1,00 ct por pieza, pero no permite declarar que ambas pesen 1,00 ct.

### 2. Vigencia, propiedad y custodia

| **ID de stock** | **Estado del registro** | **Propiedad** | **Custodia** |
|---|---|---|---|
| P-120 | Retirado | Propia | Sin custodia vigente |
| P-121 | Activo | Propia | Caja fuerte |
| S-122 | Activo | Propia | Comprador |
| PAIR-123 | Activo | Proveedor | Caja fuerte |

En el ejemplo, la caja fuerte está en el establecimiento. Si también trabajas con existencias en otra sede, distingue si ese punto cuenta para una vista concreta de «en el local». Usa una lista de ubicaciones reconocibles para evitar que «Caja 1», «caja fuerte» y «principal» se conviertan sin querer en tres destinos. Separa la ubicación de la contraparte: cuando una piedra sale al comprador, identifica a quién se entregó en el registro de movimientos, además de indicar que está fuera.

### 3. Enlace con el lote, permiso comercial y referencia

| **ID de stock** | **ID de origen** | **Permiso para ofrecer** | **Referencia de depósito** |
|---|---|---|---|
| P-120 | — | No | — |
| P-121 | P-120 | Sí | — |
| S-122 | P-120 | No | SAL-122 |
| PAIR-123 | — | No | ENT-123 |

Los guiones indican un dato que no aplica; en el fichero de trabajo puedes dejar esas celdas vacías. En este supuesto, SAL-122 documenta una salida al comprador y ENT-123 una entrada para examen. A la referencia añade el sentido, la contraparte, la fecha del movimiento y la de devolución o revisión que figure en las condiciones pactadas. No atribuyas a la pareja un permiso de venta que el proveedor no ha concedido. Fija por escrito qué persona puede cambiar el campo de disponibilidad y en qué circunstancias.

### 4. Añade los datos gemológicos y comerciales que faltan

| **Campo** | **Qué registrar** |
|---|---|
| Identificación | Especie o variedad, descripción, corte y dimensiones en mm si proceden. |
| Tratamiento | Estado de la información, descripción que se puede comunicar, evidencia y fecha. |
| Origen geográfico | Declaración atribuida al proveedor u opinión de laboratorio, cada una con su fuente. |
| Informe | Laboratorio, número tal como se emitió y enlace al documento, cuando exista. |
| Importes | Coste de inventario propio, precio y valor acordado en depósito, en campos separados con su divisa. |
| Revisión | Fecha, responsable y cuestión pendiente; añade fotos vinculadas al código cuando ayuden. |

La pareja PAIR-123 tiene pendiente la documentación sobre tratamientos. Anota ese hecho, en lugar de escribir «sin tratar» para poder cerrar la recepción. Una copia del informe o una declaración escrita permiten saber qué se ha dicho y por quién. Conserva el texto original y usa un campo distinto para la descripción aprobada que aparece en la oferta. Si dos fuentes discrepan, deja constancia de ambas y comprueba la documentación antes de cambiar el estado comercial.

En origen geográfico aplica la misma disciplina. Un informe de identificación puede no incluir una opinión sobre origen. Un servicio que sí contempla ese análisis puede emitir una opinión cuando es posible, según el laboratorio y el caso. Esa opinión no acredita la cadena de suministro. Deja que cada campo responda a su pregunta: quién suministró la mercancía, qué origen declaró y qué conclusión recoge el informe si existe.

## Los cuatro totales que debe devolver la plantilla

| **Vista** | **Criterio del ejemplo** | **Piezas** | **Peso (ct)** |
|---|---|---|---|
| Registros activos | P-121, S-122 y PAIR-123 | 8 | 9,80 |
| Inventario propio | Activos de propiedad propia | 6 | 7,80 |
| Existencias en el local | Activos en la caja fuerte | 7 | 8,50 |
| Disponible para ofrecer | Activos autorizados para oferta | 5 | 6,50 |

Una suma indiscriminada de las cuatro filas da 14 piezas y 17,60 ct. Si obtienes ese resultado para los registros activos, has contado dos veces el contenido de P-120. En cambio, si el inventario propio baja al salir S-122, tu fórmula está usando la ubicación para decidir la propiedad. Si en la oferta aparecen siete piezas, probablemente estás ofreciendo todo lo que está en la caja fuerte, incluida la pareja del proveedor.

Convierte el rango en una tabla de Excel e identifica los campos de criterio. Puedes usar SUMAR.SI.CONJUNTO para sumar el peso con un criterio de estado y otro de custodia, y repetir la operación sobre Piezas. Por ejemplo, para una tabla llamada Stock con encabezados Peso, Estado y Custodia, en una instalación que use punto y coma: =SUMAR.SI.CONJUNTO(Stock\[Peso\];Stock\[Estado\];"Activo";Stock\[Custodia\];"Caja fuerte"). Ajusta los encabezados para que coincidan con los que hayas copiado. En el total de propiedad cambia el criterio de custodia por Propiedad igual a Propia; para la oferta usa Permiso igual a Sí. Si tus condiciones autorizan ofrecer una consignación en tienda, regístralo de forma explícita: el ejemplo no presupone que todas las entradas de proveedor sean iguales.

### Prueba una devolución que no puede pasar a ventas

Imagina que vuelve S-122 y queda pendiente de revisión de estado. Registra la devolución, cambia su ubicación a la caja fuerte y deja en No el permiso para ofrecer. Con esa única devolución, la vista física sube a 8 piezas y 9,80 ct. Siguen figurando 6 piezas y 7,80 ct de propiedad propia y solo 5 piezas y 6,50 ct disponibles para ofrecer. Si el responsable libera S-122 después de revisarlo y no hay otra restricción, la disponibilidad pasa a 6 piezas y 7,80 ct. Conserva los dos momentos, aunque ocurran en el mismo día.

## Cómo pasar de un ejemplo a un registro que puedas usar

Crea una hoja de Movimientos con fecha y hora, ID, operación, ubicación anterior, ubicación posterior, persona responsable y justificante. La tabla Stock responde por la situación vigente; Movimientos conserva el recorrido. Si se devuelve una piedra de varias que salieron en el mismo depósito, registra qué código ha vuelto, no solo que se ha cerrado el expediente. En un inventario pequeño, revisa ambos registros al final de la jornada para comprobar que se actualizaron juntos.

Mantén un catálogo breve de valores permitidos para estados, titularidad y ubicaciones, y usa listas desplegables en los campos editables. Protege el área de fórmulas frente a cambios accidentales. Al recibir datos de terceros, usa una hoja intermedia y ejecuta controles antes de pasar filas a Stock. Una lista desplegable ayuda a quien escribe, pero no sustituye la revisión de valores copiados. Confirma que cada ID activo sea único, que todo lote de origen referenciado exista y que un depósito vigente tenga contraparte, referencia y su fecha de seguimiento. Investiga cantidades negativas, pesos que no son números y diferencias inesperadas al cerrar el día.

Si trabajas con varias divisas, no sumes directamente euros y dólares. Puedes totalizar el coste por divisa o, si necesitas una cifra en una moneda de referencia, conservar el importe original y registrar el tipo de cambio, su fecha y el criterio elegido. Un valor de depósito pactado no debe entrar en la misma suma que un coste de compra por ocupar la misma celda. Deja separados precio, coste y valor acordado para que cada informe sume únicamente lo que su título promete.

### Genera una vista de oferta separada

El comprador necesita la descripción aprobada de la gema, las piezas o el peso aplicable, los datos de tratamiento que correspondan y las referencias que se puedan compartir. La tarifa interna, el coste, los datos del proveedor y los términos de otro depósito no deberían viajar por defecto. Crea una copia nueva con una lista expresa de columnas autorizadas y valores estáticos. No envíes la hoja maestra con columnas ocultas: quien recibe una copia editable podría volver a mostrarlas. Si incluyes enlaces a informes o fotos, abre el archivo de salida con un perfil sin permisos internos y comprueba tanto qué se puede ver como qué enlaces siguen funcionando.

Antes de estrenar la plantilla, pide a otra persona que registre una entrada con tratamiento pendiente y una devolución, con los cuatro registros ficticios. Comprueba que pueda explicar qué total cambia en cada caso y qué dato habilita la oferta. La comparación descubre diferencias de criterio que una hoja visualmente ordenada puede ocultar. Si la revisión de depósitos, fichas gemológicas y ubicaciones ya exige conciliar varias copias, [solicita una demostración de Carat Logic](/es/contact-us?tab=demo) y lleva ese caso. Pide que se muestre cómo se registran las piedras individuales, los lotes y las parejas, y cómo se distinguen las entradas y salidas en depósito.

## Preguntas frecuentes

### ¿Qué columnas son imprescindibles en una plantilla Excel de inventario de piedras preciosas?

Empieza con código interno, tipo de unidad, descripción, piezas, peso total en ct, estado de la fila, propiedad, custodia y permiso para ofrecer. Añade el código de origen cuando haya divisiones, las referencias de depósito cuando procedan y los campos de tratamiento, evidencia e informe necesarios para las ofertas.

### ¿Hay que crear una fila por cada piedra de una pareja?

Si vendes y custodias la pareja junta, basta una fila activa para el conjunto con dos piezas. Puedes conservar los datos de cada miembro en otra hoja. Si empiezan a gestionarse por separado, da de baja la unidad conjunta en el recuento y activa los componentes que procedan.

### ¿Qué hago con el lote original después de dividirlo?

Consérvalo como retirado, vincula los nuevos códigos y verifica que las cantidades cuadren. Si todavía vendes el resto como lote, usa el nuevo registro del resto para responder a consultas, no la referencia histórica del lote completo.

### ¿Debo contar una piedra prestada al comprador como inventario propio?

En el ejemplo sí, porque sigue siendo propiedad del comerciante. No figura en existencias físicas del local ni está libre para ofrecer. Aplica tus acuerdos a cada salida y anota cualquier cambio de titularidad por separado.

### ¿Qué pongo si todavía no sé si una piedra recibió tratamiento?

Registra que la información está pendiente o no se ha determinado, junto con la fuente y el siguiente paso. Esa anotación no equivale a una conclusión de «sin indicios de» ni autoriza por sí sola una descripción de venta.

### ¿Puedo utilizar el número de informe como código de stock?

Mantén un código interno para la unidad. Guarda el número del informe como texto junto con el emisor y el documento. Así puedes gestionar cambios de documentación sin renombrar el sobre ni dar de alta otra unidad por error.

### ¿Cómo descubro si he pegado los quilates como texto?

Comprueba la suma de la columna con los datos de prueba y revisa una celda con valor decimal. Si la tabla no devuelve 9,80 ct en activos, comprueba el separador decimal, que los valores sean numéricos y que el filtro de vigencia sea correcto.

### ¿Qué fecha uso para controlar una mercancía en depósito?

Anota la fecha de entrada o salida y, en otra celda, la fecha acordada de devolución o revisión. Una tercera fecha puede registrar la devolución real. Que llegue el vencimiento no demuestra que la mercancía haya cambiado de ubicación.

### ¿Puedo compartir el archivo maestro con un comprador si oculto las columnas privadas?

Envía una copia independiente con los campos autorizados. Revisa también notas, hojas adicionales, fórmulas, enlaces y nombres que puedan revelar información del proveedor o de otra operación.

### ¿La plantilla de Excel está lista para importar a Carat Logic?

Es un ejemplo editorial para organizar el trabajo. La correspondencia de columnas y los requisitos de importación deben comprobarse con el producto antes de cargar datos reales. Usa los códigos ficticios para mostrar cómo quieres que funcionen tus vistas.
