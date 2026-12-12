## Resumen

Para conciliar un inventario de diamantes tras migrarlo desde una hoja de cálculo, compara una copia fija del origen con una exportación del sistema de destino. Verifica que cada piedra o lote mantenga su identidad, peso, disponibilidad, titularidad y custodia; después contrasta recuentos y quilates por categoría. Los totales generales pueden coincidir aunque haya dos piedras intercambiadas o una pieza en consignación aparezca por error a la venta. Resuelve las diferencias con pruebas operativas y no reactives las publicaciones de inventario hasta que dos personas autorizadas aprueben el resultado.

La importación traslada datos. La conciliación comprueba que esos datos conservan su significado. Por ejemplo, un identificador con cero inicial no debe convertirse en un número, y una piedra que está fuera bajo un acuerdo de memo no se vuelve disponible por el hecho de que su ficha se haya creado correctamente. La prueba se hace sobre el inventario resultante, no solo sobre las columnas del archivo que se intentó cargar.

## Antes de comparar, fija qué cuenta como registro de stock

Una piedra suelta con referencia propia y un lote comercializado como unidad pueden ocupar ambos una fila, pero no son la misma unidad física. Si el lote tiene una ficha principal y varias filas de detalle, sumar el peso del padre y el de sus componentes duplica el peso. Si se contabilizan únicamente las filas visibles de una pestaña, un filtro podría ocultar existencias válidas. Escribe con qué unidad vas a conciliar: piedra individual, lote o ambos en grupos separados. Anota de dónde saldrá el peso de un lote y qué filas sirven solo de referencia.

A continuación, deja una copia de origen de solo lectura con fecha y hora de corte, nombre de archivo, pestañas incluidas y responsable. Si el negocio no puede dejar de operar durante la comprobación, designa dónde registrar los movimientos posteriores. Una venta, una devolución o una salida en memo entre la copia y la aprobación no es una discrepancia si consta como movimiento posterior al corte. Sí es un problema si alguien modifica la copia de referencia o introduce el mismo movimiento dos veces para que coincidan los saldos.

Mira también si hay fórmulas, filas ocultas o celdas combinadas. Una columna de precio puede contener una fórmula que se ha copiado hasta cierta fila y valores manuales por debajo; una columna de peso puede mostrar dos decimales aunque algunos valores guarden más precisión. Antes de exportar, decide qué precisión y valores comparará el equipo. No cambies pesos para cuadrar un total: si es necesario aplicar una regla de redondeo, declárala y verifica las diferencias que queden fuera de ese criterio.

## Comprueba la identidad antes de sumar pesos

Guarda la referencia original como texto, incluidos ceros iniciales y caracteres separadores, y vincúlala a una clave única en el sistema de destino. Preserva el valor original aunque se necesite otra forma para buscar o comparar. Una hoja de cálculo puede sustituir una referencia larga por notación científica, recortar dígitos o eliminar un cero inicial. Cuando el dato ya ha sido alterado, convertir la columna al formato texto no lo recupera: hay que volver a una fuente anterior fiable.

Una referencia interna, un laboratorio y un número de informe son campos diferentes. Para las piedras con informe, contrasta la combinación de referencia de stock, laboratorio y número, si procede. No asumas que el número por sí solo es único entre laboratorios ni lo hagas obligatorio para todos los lotes. Si el sistema antiguo reutilizaba un identificador después de una devolución, conserva la referencia y documenta cómo se distingue la nueva ficha sin sobreescribir el registro histórico.

El servicio [GIA Report Check](https://www.gia.edu/report-check-landing) permite contrastar la información de un informe con el archivo del laboratorio. Es útil si quieres comprobar que los datos de la ficha reflejan un informe de GIA. No demuestra que una piedra física sea la que corresponde a ese informe, que un lote incluya esa piedra o que la empresa tenga la titularidad. Si la discrepancia afecta a la identidad física o a la pertenencia al lote, utiliza el procedimiento de verificación del comerciante y mantenla abierta hasta aclararla.

Haz primero una lista de claves presentes solo en origen y otra de claves que solo aparecen en destino. Después, compara valores entre las coincidencias. Dos listas con el mismo número de filas no significan que contengan las mismas claves. En una prueba en la que un registro falta y otro se ha duplicado, el recuento puede seguir siendo correcto. Detectar duplicados y registros huérfanos por separado reduce el riesgo de dar por válida una importación incompleta.

## Evita que una equivalencia de columnas se convierta en una decisión de negocio

«Disponible», «reservado» y «consignado» no son necesariamente opciones del mismo campo. Una piedra puede ser propiedad del comerciante, estar físicamente con otra empresa bajo un contrato de memo y no estar disponible para una nueva venta. A la inversa, una piedra recibida en consignación puede estar en la caja fuerte del comerciante sin pasar a ser de su propiedad. Si la hoja de cálculo mezcla titularidad, custodia y disponibilidad en una sola columna, no deduzcas tres respuestas de una etiqueta ambigua.

Valida cada equivalencia con el equipo que usa el inventario. Pregunta cómo se distinguía antes el memo de salida del de entrada. Localiza el documento o registro operativo que permite resolver los casos dudosos. Si la exportación no incluye la custodia o el sistema usa valores diferentes, define en qué lugar autorizado quedará la referencia. Un campo vacío no equivale a «en almacén», del mismo modo que una casilla sin marcar no implica que la piedra se pueda publicar.

Comprueba que diamantes naturales y de laboratorio siguen diferenciados después del traspaso. Esto importa incluso si ambos tienen referencias parecidas, las mismas unidades de peso y la misma lista de formas o tallas. Si el origen no permite clasificar una piedra, levanta una excepción en lugar de asignarle la categoría de la fila anterior. Revisa además que forma, color, pureza y medida tengan las unidades y nombres esperados. Una equivalencia válida para un campo no vuelve válidos los de al lado.

Con los precios, comprueba divisa, base y tipo de importe. Una celda que contiene 1.500 puede representar un precio total o un precio por quilate; en un CSV, un separador interpretado de forma incorrecta puede cambiar el valor. Si se calculan subtotales, hazlos dentro de la misma divisa y sobre cifras comparables. No sumes precios unitarios por quilate como si representaran el valor total del stock. Si se calcula ese valor, documenta la fórmula y el criterio de redondeo.

| **Revisión** | **Qué comparar entre origen y destino** | **Qué hacer si no coincide** |
|---|---|---|
| Identidad | Referencias únicas, laboratorio y número cuando proceda | Revisar el valor bruto antes de crear o eliminar una ficha |
| Cantidad física | Registros y quilates por piedra individual o lote | Confirmar la unidad de stock y evitar sumar dos veces un lote |
| Estado y custodia | Disponibilidad, ubicación, memo y titularidad | Contrastar la prueba operativa y restringir la publicación afectada |
| Información económica | Divisa, precio total o por quilate y precisión | Aclarar la base antes de validar o publicar el precio |

## Caso ficticio MIG-080: faltaba una piedra y otra no debía estar disponible

El equipo congeló una hoja con 120 registros lógicos: 112 piedras sueltas y ocho lotes. Sumaban 108,46 ct sin volver a sumar los componentes de los lotes. La exportación candidata del sistema de destino solo mostraba 119 registros y 107,21 ct. La diferencia de 1,25 ct permitía orientar la revisión, pero no demostraba por sí sola cuál era la causa. El equipo comparó las claves de los dos archivos y revisó el dato bruto de cada ficha que faltaba.

Una piedra suelta de 1,25 ct tenía un identificador antiguo que empezaba por cero. En la preparación del archivo, esa referencia se había tratado como número y había perdido el cero inicial. El resultado coincidía con un identificador ya existente. El equipo no intentó arreglarlo importando todo de nuevo. Primero protegió la copia original, confirmó qué dos registros debían distinguirse y corrigió la columna de referencia como texto. Después acordó una clave única por ficha y comprobó qué había ocurrido con la ficha ya existente antes de aplicar correcciones.

Al revisar por estado, detectó otro problema diferente: una piedra de 0,74 ct figuraba como disponible pese a estar fuera en memo. Su peso estaba incluido en ambos totales, de modo que era invisible para la comprobación global de quilates. El documento operativo confirmó la salida y el equipo corrigió el flujo del estado. No descontó 0,74 ct del inventario total por cambiar su disponibilidad: el propósito era que siguiera representada en el grupo correcto.

La nueva exportación devolvió 120 registros y 108,46 ct. El equipo volvió a verificar que las 112 piedras y los ocho lotes estaban donde correspondía y comparó los subtotales por estado, custodia y categoría de diamante. Una segunda persona pudo repetir la comparación a partir de las dos copias guardadas y comprobar los elementos corregidos. Solo tras la aprobación de ambas se reactivaron las publicaciones de stock. Las cantidades del ejemplo son ficticias y no pretenden fijar un tamaño de muestra ni una tolerancia industrial.

## Diseña un registro de excepciones que permita tomar decisiones

No todos los problemas se resuelven con editar una celda. Un identificador dañado puede exigir recuperar una copia anterior. Un precio sin divisa puede requerir una prueba contable. Una piedra con estado desconocido puede necesitar que el personal confirme físicamente su ubicación. Anota para cada caso la clave original, la clave de destino si existe, el campo, el valor observado, el motivo de la discrepancia, el posible efecto comercial, el responsable y la comprobación esperada.

Diferencia una excepción pendiente de un cambio aceptado. Si el equipo decide renombrar un estado conservando su significado, esa diferencia debe llevar a una equivalencia aprobada, no a una alerta abierta indefinidamente. Si la ubicación o el derecho a vender se desconocen, no los declares correctos por motivos operativos. Deja el registro bloqueado para los usos que correspondan conforme al procedimiento del negocio y conserva una referencia a la decisión.

La conciliación puede empezar con un piloto que incluya casos difíciles: una referencia con cero inicial, un lote con detalle, una piedra en memo de salida, otra recibida de terceros y precios en más de una divisa. No elijas solo las fichas más limpias. Exporta el piloto desde el sistema de destino y verifica qué campos aparecen y con qué formato. Si algún campo no se puede exportar o la comprobación exige abrir la ficha, inclúyelo en el procedimiento en vez de dar por supuesto que se conserva porque se veía en la hoja de entrada.

## Qué verificar antes de reactivar la publicación

La primera persona responsable debería poder mostrar cómo se preparó la copia, qué equivalencias se usaron y qué se corrigió. La segunda debería poder repetir las comprobaciones esenciales sin depender de la memoria de quien hizo la carga. Por ejemplo, puede confirmar que la lista de claves es completa, que los subtotales por ubicación o disponibilidad encajan y que cada excepción que afectaba a la publicación se ha resuelto o está controlada. La aprobación no consiste únicamente en aceptar un total al final de una hoja.

Deja documentados los movimientos entre el corte y la reapertura. Si hubo una venta después de la copia original, asegúrate de que se aplica una vez y solo al registro correspondiente. Comprueba después que los canales presentan la disponibilidad que esperas. Si tu sistema de publicación utiliza un archivo distinto de la exportación de conciliación, revisa también ese archivo. Una exportación impecable no evita que un canal siga mostrando un archivo antiguo.

Conserva las copias y el registro acorde a la política de tu empresa. Apunta tanto la hora del archivo de destino como los criterios usados para extraerlo. Una diferencia de última hora no debe corregirse con ajustes sin respaldo. Si la información no basta, mantén en pausa lo afectado y repite la verificación cuando aparezca la evidencia.

## Qué papel puede tener Carat Logic

El [inventario de diamantes de Carat Logic](/es/features/diamond-inventory) admite la importación de listas mediante CSV con correspondencia de columnas. Permite gestionar especificaciones y disponibilidad y exportar con una selección de columnas. Antes de pasar un inventario real, prueba con un conjunto que represente los formatos y estados que maneja tu empresa. Compara después los campos seleccionados de la exportación con la copia del origen. Incluye en tu prueba el modo en que se conserva el identificador de partida, incluso si usas otra clave en destino.

No presupongas que un proceso de importación lee directamente un libro XLSX con varias hojas, incorpora archivos históricos de memo, migra imágenes arbitrarias o detecta y concilia automáticamente cada duplicado. Si quieres evaluar la carga y la revisión, [solicita una demo](/es/contact-us?tab=demo) con un CSV ficticio y una lista de comprobaciones. Un buen ejemplo incluye un número con cero inicial y estados que obliguen a distinguir la custodia de la disponibilidad.

## Preguntas frecuentes

### ¿Qué significa conciliar el inventario tras una migración?

Significa comparar una copia fija del origen con los registros que realmente quedaron en el sistema de destino. Incluye verificar claves, unidades físicas, quilates y campos operativos, investigar diferencias y dejar constancia del resultado antes de usar la información comercialmente.

### ¿Basta con comprobar que coinciden los quilates?

No. Si se intercambian dos identificadores o una piedra que está fuera pasa a aparecer como disponible, el peso total puede quedar intacto. Contrasta cada clave y compara por estado, custodia y tipo de mercancía.

### ¿Cómo protejo los ceros iniciales y las referencias largas?

Conserva las referencias como texto desde el valor bruto y comprueba una exportación de prueba. Si la hoja ya las redondeó o eliminó el cero, recupera una fuente original fiable. Cambiar el formato de una celda no restaura dígitos perdidos.

### ¿Un número de informe sirve como referencia única de stock?

No conviene usarlo por sí solo. Mantén la referencia de stock, el laboratorio y el número de informe como campos separados. Hay registros que no tienen informe, y un mismo formato de numeración no garantiza unicidad entre laboratorios.

### ¿Qué acredita GIA Report Check?

Permite contrastar los datos del informe con el archivo de GIA. No demuestra que tienes delante la piedra correspondiente, que forma parte de cierto lote o que pertenece a quien la vende.

### ¿Cómo debo contar un lote y sus componentes?

Define si el lote constituye una unidad de stock y de dónde sale su peso conciliable. Si el peso de la ficha principal incluye los componentes, no los sumes otra vez. Mantén separados los conteos de piedras sueltas y lotes.

### ¿Un diamante en memo de salida debe desaparecer del total?

No necesariamente. Titularidad, custodia y disponibilidad son distintas. Una pieza que sigue siendo de la empresa puede formar parte del total, aunque no esté disponible para una nueva venta. La documentación del memo debe respaldar el estado.

### ¿Qué se hace con una excepción aún pendiente a la hora del corte?

Registra su impacto y el papel responsable de resolverla. Cuando afecta a una identidad, disponibilidad o precio que podría publicarse mal, mantén en pausa el uso afectado conforme al procedimiento interno; no la declares resuelta solo para avanzar.

### ¿Debo volver a importar si falta una ficha?

No sin investigar la causa. Comprueba si el identificador se transformó, si existe una colisión o si se excluyó por una regla de formato. Corrige el caso, vuelve a exportar y compara; una recarga indiscriminada puede crear duplicados.

### ¿Cuándo se pueden reactivar las publicaciones de stock?

Cuando los controles acordados pasen, las excepciones que afectan a la publicación estén tratadas, el equipo haya aplicado los movimientos posteriores al corte y dos personas autorizadas hayan dejado constancia de su aprobación.
