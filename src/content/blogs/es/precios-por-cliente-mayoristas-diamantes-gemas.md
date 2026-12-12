## Resumen

Una tarifa por cliente debe indicar quién tiene derecho a ella, qué artículos cubre, en qué moneda y unidad se expresa, qué cantidad exige y durante cuánto tiempo se puede aplicar. Define también qué regla prevalece si coinciden una tarifa general, una de grupo y un acuerdo individual. En el caso CP-048, el mismo comprador paga 185 EUR por piedra al pedir 12 zafiros elegibles y 175 EUR por piedra al pedir 20 durante la vigencia de su acuerdo. Al vencer ese acuerdo, el pedido de 20 vuelve a 185 EUR si la tarifa de grupo sigue activa. La diferencia procede de las condiciones del pedido, no de combinar descuentos.

## Separa el catálogo de las condiciones negociadas

El catálogo mayorista responde a una pregunta: qué precio de referencia se utiliza cuando no hay una condición específica aplicable. En cambio, un acuerdo por cliente responde a otra: qué puede ofrecer la empresa a una entidad compradora en una operación que cumple unos requisitos documentados. Si alguien sobrescribe el catálogo después de una negociación, el siguiente comprador puede acabar recibiendo ese precio por error. Si todos los acuerdos quedan en mensajes privados, sucede lo contrario: el equipo comercial no encuentra la versión vigente cuando la necesita.

Mantén un precio estándar para las operaciones que encajan en su alcance y conserva por separado las reglas de grupo y las condiciones individuales. Un grupo puede representar, por ejemplo, a los compradores profesionales que han sido admitidos en una tarifa comercial. El acuerdo individual debe referirse a la entidad jurídica identificada y no solo a un nombre comercial que varias sociedades usan conjuntamente. Asocia la condición a un identificador de cliente, de grupo o de ambas entidades cuando esté autorizado expresamente. Un vendedor no debería tener que interpretar si una nueva sede hereda un acuerdo a partir del parecido entre dos nombres.

La documentación de [Microsoft Learn sobre grupos de precios de clientes](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-set-up-customer-price-groups) muestra cómo un sistema comercial puede vincular precios de artículos a grupos y registrar una cantidad mínima. Sirve como referencia para diseñar los datos que necesita un acuerdo, no como prueba de que todas las herramientas aplican la misma jerarquía. La empresa debe definir el criterio comercial y comprobar después cómo se aplica en su flujo de trabajo.

## Define exactamente qué producto reúne los requisitos

En gemas calibradas, una tarifa por volumen puede funcionar si las piedras están dentro de una clasificación que el comprador y el proveedor entienden de la misma forma. Para ello, conserva la referencia del artículo o del grado autorizado. Si están contemplados el tamaño, el tratamiento, la calidad u otras características, regístralos con suficiente detalle para distinguir las unidades elegibles. No apliques por defecto una tarifa para un grado a piedras de otro grado simplemente porque ambas se venden como zafiros. En una venta de gemas, la similitud del nombre no acredita que dos lotes sean comercialmente equivalentes.

En diamantes singulares conviene ser especialmente preciso. Un precio acordado para una piedra concreta puede pertenecer al identificador de inventario y al presupuesto correspondiente, no a una categoría genérica que incluya piedras con atributos distintos. Un acuerdo puede servir para un conjunto definido de mercancía, pero no convierte automáticamente en intercambiables los diamantes con el mismo peso nominal. Si el comprador propone una piedra alternativa, comprueba el alcance del acuerdo antes de trasladar el precio de una a otra.

La unidad es tan importante como el artículo. Indica si la cifra se refiere a una piedra, un quilate, un par o un lote. La cantidad que activa un tramo debe usar la unidad definida en el acuerdo o una equivalencia que el acuerdo permita. En un pedido mixto, verifica si las unidades se computan por línea, por artículo elegible o en un conjunto de referencias autorizadas. No sumes diez unidades de una calidad y diez de otra para aplicar una tarifa de veinte unidades si el texto solo permite contar un grado. Cuando un lote es indivisible o tiene un precio único, no deduzcas un descuento por piedra sin comprobar que la venta admite ese reparto.

## Establece la prioridad entre acuerdos antes de cotizar

Es más fácil explicar una jerarquía si se expresa como una secuencia de comprobaciones. En la política del ejemplo, se aplica primero el acuerdo individual aprobado cuando coinciden todos sus requisitos. Si no existe un acuerdo individual elegible, se comprueba el grupo del comprador. Si tampoco se cumplen los requisitos del grupo, se usa el precio estándar aplicable. No se suman rebajas. Esta es una política ilustrativa; otra empresa puede elegir un orden distinto. Lo importante es que el equipo pueda justificar la regla usada y que el resultado no dependa de quién abrió el presupuesto.

Antes de elegir, filtra por entidad compradora, artículo, unidad, moneda, cantidad y vigencia. Una condición económicamente atractiva, pero fuera de fecha o para otra referencia, no debería aparecer como opción aprobada. Cuando dos acuerdos de la misma prioridad se solapan y no hay un criterio documentado, detén la salida del presupuesto y pide una revisión. No elijas el más reciente, el más barato o el primero de la lista como regla improvisada. Puede tratarse de una versión sustituida, de un ámbito que se registró mal o de dos condiciones incompatibles.

Deja claro si los cambios de cantidad obligan a reevaluar toda la línea o solo las unidades adicionales. En CP-048 los importes de ejemplo son precios unitarios aplicados a todas las piedras elegibles de la operación cuando se alcanza el mínimo. Un acuerdo por tramos marginales funcionaría de otra manera y daría otro total. Define también si el mínimo se exige en cada pedido, si se agrupa por expedición o si existe un compromiso de volumen en un periodo. Ninguna de esas interpretaciones debe introducirse a mano después de que el cliente haya recibido el presupuesto.

## Caso CP-048: una tarifa para zafiros calibrados

Imagina un mayorista que vende un grado homogéneo aprobado de zafiro calibrado. Todas las cifras se expresan en EUR por piedra elegible, sin impuestos, con las mismas condiciones de partida. La tarifa mayorista estándar es de 200 EUR. La tarifa del grupo comercial es de 185 EUR si se piden al menos 10 piedras elegibles. La entidad compradora Atelier A tiene un acuerdo aprobado de 175 EUR desde 20 piedras elegibles, válido del 1 al 30 de noviembre, ambos inclusive. El acuerdo individual exige que coincidan el artículo, la unidad y la moneda. No se acumula con la tarifa de grupo.

| **Operación para Atelier A** | **Regla elegible que prevalece** | **Precio por piedra** | **Total sin impuestos** |
|---|---|---|---|
| 12 piedras del grado aprobado, 25 de noviembre | Grupo, al no alcanzar el mínimo individual | 185 EUR | 2.220 EUR |
| 20 piedras del mismo grado, 25 de noviembre | Acuerdo individual vigente | 175 EUR | 3.500 EUR |
| 20 piedras del mismo grado, 1 de diciembre | Grupo, si sigue vigente tras vencer el acuerdo individual | 185 EUR | 3.700 EUR |
| 8 piedras elegibles, 25 de noviembre | Estándar, al no alcanzar ninguno de los mínimos | 200 EUR | 1.600 EUR |

El 25 de noviembre, un pedido de 12 unidades no cumple el mínimo del acuerdo individual aunque Atelier A figure como beneficiario. Sí cumple el mínimo del grupo, de modo que el total es 12 × 185 EUR. Con 20 piedras elegibles en la misma fecha, se cumplen ambos mínimos y prevalece la condición individual: 20 × 175 EUR. En ningún caso se calcula una rebaja individual sobre los 185 EUR del grupo. La cifra de 175 EUR es el precio de la regla seleccionada, no un porcentaje adicional.

Si una nueva operación de 20 piedras se evalúa el 1 de diciembre y el acuerdo no se ha renovado, Atelier A pierde la tarifa individual para esa operación. En el ejemplo, la tarifa de grupo todavía aplica y el total queda en 3.700 EUR. Eso no autoriza a modificar retroactivamente un presupuesto emitido el 25 de noviembre. Para un presupuesto ya enviado, comprueba las condiciones pactadas y la política de vigencia del propio presupuesto. Un comprador diferente que pertenezca al grupo podría acceder a los 185 EUR, pero no a los 175 EUR si no tiene un acuerdo individual aplicable.

## Documenta qué fecha decide la vigencia

La fecha que usa el sistema para valorar un presupuesto no tiene por qué ser el día en que alguien abrió el registro. Una empresa puede evaluar la regla a fecha de emisión de la oferta; otra puede supeditarla a la fecha de aceptación o al cumplimiento de una condición pactada. Define el criterio, inclúyelo donde corresponda y aplícalo con consistencia. También es útil separar la vigencia de la lista de precios de la fecha límite para aceptar un presupuesto. Si se confunden ambos plazos, una renovación de la lista puede parecer una modificación de una oferta que ya se había comunicado.

En la práctica, el mayorista debería poder reconstruir qué versión de la regla estaba vigente en la fecha elegida. Registra el origen, el aprobador, la fecha inicial y la fecha final, y conserva el identificador en el cálculo del presupuesto. Para el acuerdo CP-048 vale la pena probar específicamente el día 30 de noviembre y el 1 de diciembre. Si el equipo vende desde varios husos horarios, aclara de antemano cómo se define el cierre de una fecha comercial en casos que llegan cerca de medianoche. Si un acuerdo se prolonga, crea una revisión aprobada en vez de borrar la fecha original de la versión anterior.

Un pedido puede cambiar entre la primera propuesta y la confirmación. Si Atelier A pasa de 20 a 12 piedras, vuelve a verificar si corresponde una revisión del presupuesto y qué vigencia le afecta. Conserva la cantidad que aparecía en la versión que se envió para que se pueda reproducir el cálculo anterior. Una ficha que solo conserva la última cifra ayuda a emitir una factura, pero no explica al cliente ni a finanzas por qué se ofrecieron antes unas condiciones distintas.

## Controla las excepciones y lo que ve el comprador

Las excepciones deberían quedar vinculadas a un pedido o a una versión concreta del presupuesto. Registra el motivo, el alcance, quién ha autorizado el precio y hasta cuándo puede usarse. Si es posible conceder condiciones puntuales, deja claro si sustituyen una tarifa o si se pueden sumar a ella; en CP-048 no hay acumulación. Una concesión aprobada para un lote no debería incorporarse automáticamente al catálogo ni convertirse en precedente para las próximas operaciones. Una excepción sin fecha ni referencia se parece demasiado a una nueva tarifa permanente.

En el archivo que recibe el comprador, muestra solo lo necesario: identificación del pedido, mercancía, unidad, cantidad, precio acordado y condiciones aplicables. El resto de clientes, los costes internos y las reglas que no corresponden a la operación deben quedar fuera. Revisa tanto el documento visible como los datos que podrían incluirse en una exportación. No basta con ocultar una columna en pantalla si al descargar el archivo sigue apareciendo. Un compañero con acceso autorizado debe poder reconstruir el cálculo sin que se expongan condiciones confidenciales a terceros.

Elige también qué pasa al renovar. Revisa si se mantienen el artículo, la moneda, el mínimo y las condiciones originales. Si cambia el grado de los zafiros que se comercializan, confirma si se trata de una actualización del acuerdo o de una nueva oferta. No apliques el precio anterior a mercancía distinta para evitar una conversación incómoda. Y si la compra es para una entidad nueva del mismo grupo empresarial, comprueba si el acuerdo permite compartir condiciones antes de copiar la ficha del comprador original.

## Prueba los acuerdos con un presupuesto realista

Prepara una batería pequeña que incluya un pedido de 8 unidades, otro de 12 y otro de 20. Ejecuta el caso durante la vigencia y justo después del vencimiento. Añade un cliente del mismo grupo que no tenga el acuerdo individual y una línea con un grado no incluido. Para cada prueba, compara el precio seleccionado, la regla usada y el total con un resultado esperado que haya revisado otra persona. Verifica además que una colisión entre dos reglas activas bloquea la decisión o se envía a quien pueda resolverla según la política definida.

Las [operaciones financieras de Carat Logic](/es/features/invoicing-transactions) incluyen presupuestos con condiciones y descuentos. Su página de [inventario de diamantes](/es/features/diamond-inventory) documenta columnas configurables y controles de acceso para información de costes. En una [demo de Carat Logic](/es/contact-us?tab=demo), lleva el caso anonimizado y pide comprobar cómo se guardan las condiciones, qué se puede verificar antes de emitir el presupuesto y qué datos salen en la versión para el comprador. Comprueba si hacen falta pasos manuales o una integración para tu jerarquía. La documentación pública citada no establece que el sistema configure por defecto las reglas de CP-048 ni que imponga automáticamente sus mínimos o prioridades.

## Preguntas frecuentes

### ¿Qué diferencia hay entre una tarifa de grupo y un acuerdo por cliente?

La primera cubre a los compradores que pertenecen a un grupo definido y reúnen los requisitos. El segundo corresponde a una entidad identificada y se aplica dentro del alcance documentado.

### ¿Qué datos necesita una tarifa individual?

Identidad del comprador, artículo o grado, moneda, unidad, precio, mínimo, vigencia y aprobación. Añade la regla de prioridad y las excepciones autorizadas si corresponden.

### ¿Cuánto paga Atelier A por 12 piedras el 25 de noviembre?

Paga 185 EUR por piedra, 2.220 EUR en total sin impuestos. Cumple el mínimo de grupo, pero no llega a las 20 unidades del acuerdo individual.

### ¿Qué ocurre si Atelier A pide 20 piedras en esa misma fecha?

Prevalece su acuerdo individual vigente. Paga 175 EUR por piedra, 3.500 EUR en total sin impuestos, sin sumar la tarifa de grupo.

### ¿Qué precio se aplica a un nuevo pedido de 20 piedras el 1 de diciembre?

En CP-048, 185 EUR por piedra y 3.700 EUR en total si el grupo sigue vigente. El acuerdo individual ya ha vencido.

### ¿Se suman distintos grados para llegar al mínimo?

Solo si el acuerdo define expresamente que esas referencias se pueden combinar. De lo contrario, cuenta únicamente las piedras cubiertas por la regla.

### ¿Qué hago si dos acuerdos activos encajan a la vez?

Aplica la prioridad autorizada. Si ambos quedan empatados y no existe un desempate documentado, detén la emisión y solicita una revisión interna.

### ¿Una tarifa en euros por piedra sirve para un pedido en dólares por quilate?

No sin una regla aprobada que permita la conversión y defina su base. Conviene verificar moneda, unidad y condiciones antes de aceptar el cálculo.

### ¿El vencimiento cambia todas las ofertas que ya se enviaron?

No automáticamente. Revisa la vigencia de cada oferta, sus condiciones y cualquier modificación autorizada. Mantén constancia de lo que se envió.

### ¿Qué debería ver el comprador en su presupuesto?

Solo su mercancía, precios y condiciones, con las unidades y plazos pertinentes. Excluye costes internos y condiciones negociadas para otros clientes.
