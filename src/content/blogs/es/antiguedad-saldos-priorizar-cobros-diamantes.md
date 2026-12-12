## Resumen

Un informe de antigüedad de saldos ordena las facturas con importe pendiente según su vencimiento. Para decidir qué atender primero, cruza los días de atraso con el importe abierto, el estado de la factura y lo ocurrido en la última gestión. En el caso ficticio AR-044, al 30 de noviembre de 2026 hay 12.600 € pendientes, 5.100 € vencidos y, de estos, 3.900 € sin disputa. El equipo eleva un compromiso incumplido, encarga el seguimiento ordinario de una factura importante, asigna la revisión de una entrega en disputa y mantiene una factura que aún no vence fuera de la cola de atrasos.

## No confundas el saldo pendiente con los días que lleva emitida la factura

El mayorista puede tener buena visibilidad de las ventas y aun así no saber qué cobros requieren atención hoy. Una factura de 7.500 € puede ser la mayor del listado y no estar vencida. Otra, de 900 €, puede tener una promesa de pago incumplida y justificar una revisión inmediata. Ninguna de estas decisiones se toma bien ordenando por importe a secas. Tampoco basta con calcular cuántos días han pasado desde la emisión: esa medida no dice cuándo debía pagarse.

El informe de antigüedad de saldos, también llamado informe de antigüedad de cuentas por cobrar, agrupa los importes pendientes en tramos. Para una cola de cobros por vencimiento, el punto de partida es la fecha pactada de pago de cada factura o plazo aplicable. La [documentación de Microsoft sobre el informe de antigüedad del cliente](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging) distingue la fecha de saldo de la fecha de referencia para los tramos, y permite elegir criterios como vencimiento, fecha de contabilización o fecha del documento. En este ejemplo ambas fechas de referencia coinciden: los saldos y el atraso se reconstruyen a 30 de noviembre de 2026.

Indica esa decisión en el encabezado del informe. Debe verse la fecha de corte, el criterio de vencimiento, el alcance y la moneda. Así puedes distinguir dos preguntas que se suelen juntar: cuánto estaba abierto en el corte y cuántos días llevaba vencida cada partida en ese mismo corte. Si generas el informe hoy para revisar la reunión del mes pasado, no uses automáticamente los saldos de hoy ni la fecha de hoy.

## Reconstruye qué quedaba por cobrar en el corte

Para una factura emitida, empieza desde el total documentado y resta solo los abonos contabilizados y aplicados y los pagos confirmados y aplicados que correspondan a ese corte. Trabaja con el saldo bruto pendiente frente al cliente, no con el valor de las mercancías sin impuestos ni con el total original de la factura si ya se liquidó una parte. Si el informe usa otra base por un motivo concreto, acláralo: «venta neta» y «saldo por cobrar» no son formas intercambiables de nombrar una misma cifra.

Las dos palabras importantes son «confirmado» y «aplicado». Un mensaje del cliente anunciando una transferencia no reduce el saldo. Y un ingreso real que aún no se ha vinculado a ninguna factura no debe repartirse entre ellas por intuición. Déjalo visible en una cola de conciliación independiente, con un responsable. Si se confirma y documenta la aplicación, sigue el criterio de corte de tu equipo. Una factura puede aparecer pendiente en una foto histórica aunque el banco muestre un ingreso posterior; eso no es necesariamente un error.

Revisa qué documentos están en la población. Un presupuesto, una proforma o una piedra enviada a examen que aún no dio lugar a una factura no forman parte de los saldos facturados de este ejemplo. En una operación con Memo Out, el control de custodia y la fecha de devolución se deben seguir por separado mientras la mercancía no se convierta en una venta facturada. Si se factura solo una parte de una selección, entra la factura emitida por esa parte, no el valor del envío entero. Mantener las dos listas evita tanto inflar cobros como perder seguimiento de piedras que siguen fuera.

Con un mismo cliente puedes tener varios documentos en estados distintos. Conserva la vista por factura antes de agrupar por cuenta. Un cliente con dos ventas puede tener una vencida y otra todavía en plazo. La fecha más antigua del cliente no debe trasladarse a todo su saldo. Si hay vencimientos parciales legítimos y tu registro identifica los plazos, clasifica los importes que correspondan a cada fecha en vez de presentar todas las cuotas con una fecha única.

## Calcula los tramos desde el vencimiento y deja visibles las excepciones

Para un saldo con fecha fiable, resta el vencimiento de la fecha de corte. Si el resultado es positivo, son días naturales de atraso en este ejemplo. Si es cero, vence hoy; si es negativo, sigue en plazo. En el listado principal, agrupa como «no vencido o vence hoy», «1–30», «31–60», «61–90» y «91 o más». Puedes distinguir visualmente los vencimientos de hoy sin sumarlos al total vencido. Documenta los límites para que una fila de 30 días no aparezca también en el tramo siguiente.

Una fecha ausente no equivale a una fecha futura. Asigna a esa fila la condición «vencimiento por verificar», conserva su saldo si está documentado y no la sumes a un tramo de atraso que no puedes justificar. Si el saldo registrado tampoco es fiable, muéstralo como una discrepancia de conciliación. Así el equipo puede informar de cuánto no ha clasificado y qué debe resolver para completar el cuadro. No corrijas una fecha usando la promesa de pago de una llamada: la fecha pactada y el compromiso posterior cuentan historias distintas.

La agrupación por tramos hace más legible el listado, pero los días exactos siguen siendo útiles en la vista de detalle. Una factura con un día y otra con 30 pueden agruparse juntas y recibir acciones distintas. Además, dos equipos pueden usar límites distintos sin que haya una diferencia de dinero. Cuando compares informes sucesivos, comprueba que el criterio de fechas, los tramos y la población sean los mismos antes de interpretar un aumento en el saldo envejecido.

Si trabajas en más de una moneda, consulta primero el saldo en la moneda de cada factura. Para un resumen en una moneda común, indica el criterio de conversión y mantén visible la moneda original en el detalle. Ni una cifra en dólares ni una en euros pierde su denominación al exportarla. Una clasificación equivocada por moneda puede cambiar la prioridad por importe incluso cuando todos los vencimientos estén bien calculados.

## AR-044: cuatro saldos, cuatro acciones distintas

AR-044 es un caso ficticio al 30 de noviembre de 2026. Todos los importes abiertos están en euros. En la factura A se habían emitido 4.800 € y se habían confirmado y aplicado 1.800 € al corte; el saldo pendiente es de 3.000 €. Los demás importes de la tabla son saldos pendientes, no necesariamente el valor facial de sus facturas.

| **Factura** | **Saldo pendiente** | **Vencimiento** | **Situación al corte** |
|---|---|---|---|
| A | 3.000 € | 20 nov. 2026 | 10 días de atraso, sin disputa |
| B | 1.200 € | 15 oct. 2026 | 46 días de atraso, entrega en disputa |
| C | 7.500 € | 5 dic. 2026 | No vencida |
| D | 900 € | 20 ago. 2026 | 102 días de atraso, compromiso incumplido |

La suma de las cuatro filas es **12.600 € pendientes**. Las facturas A, B y D suman **5.100 € vencidos**. De esos, A y D aportan **3.900 € vencidos sin disputa**; los otros 1.200 € corresponden a B. En los tramos, C queda en no vencido, A en 1–30, B en 31–60 y D en 91 o más. En 61–90 no hay saldo. Excluir B de la cola de seguimiento ordinario no borra sus 1.200 € del total vencido; explica, en cambio, por qué exige una acción distinta.

La prioridad de excepción recae en D. Su saldo es válido y la promesa anterior no se cumplió. El responsable de cobros revisa el historial y decide a quién elevarlo internamente conforme al criterio de la empresa. A va al responsable de la cuenta: es un saldo sin disputa, relativamente reciente, pero suficientemente relevante para un seguimiento ordinario claro. B va al responsable de incidencias, que debe obtener y revisar la evidencia de entrega antes de decidir el siguiente paso. C permanece en plazo; si la relación o el importe lo justifican, se puede verificar de forma preventiva que el comprador dispone de la factura y los datos necesarios, sin presentarla como atrasada.

La cola quedaría peor si pusieras primero todos los importes grandes sin tener en cuenta su estado. En ese escenario, C desplazaría a D aunque no esté vencida. También quedaría peor si solo ordenaras por días: B puede aparecer por encima de A aunque no se resuelva con el recordatorio que sí puede servir para A. El informe funciona cuando permite decidir el tipo de gestión, no solo elegir una posición en la lista.

## Da a cada fila un responsable y un paso verificable

Si al final de una reunión todas las facturas quedan asignadas a «finanzas», es difícil saber quién debe comprobar una entrega o quién tiene autorización para revisar un compromiso incumplido. Para cada partida prioritaria, registra una persona o función concreta, la próxima acción y la fecha de revisión. Diferencia «obtener justificante de entrega» de «contactar con el comprador cuando se confirme el saldo». Son tareas distintas; pueden tener responsables distintos y una no autoriza automáticamente la otra.

Añade el último contacto, los compromisos anteriores y la referencia de la evidencia cuando se necesiten. El responsable de la cuenta puede comprobar si hubo una consulta comercial reciente; el equipo de cobros puede verificar si ya se hizo una gestión por la misma factura. Antes de enviar mensajes externos, vuelve a comprobar el saldo vigente, los abonos, los ingresos y el estado de la incidencia. Un informe histórico orienta una decisión, pero no reemplaza esa comprobación del momento actual.

En disputas, describe la pregunta pendiente sin dar por válida una conclusión. «Falta evidencia de entrega» no significa que el cliente tenga razón ni que el saldo pueda eliminarse. «El cliente dice que ya pagó» no confirma el cobro, pero sí justifica una revisión antes de volver a reclamar. Al diferenciar el tipo de bloqueo, los documentos de respaldo y la acción de cada equipo, puedes mantener el importe en la vista financiera sin tratarlo como una factura lista para seguimiento ordinario.

Si se incumple una promesa, revisa el contexto antes de pasar a otro nivel. Confirma que el vencimiento y el saldo sean correctos, que no haya un acuerdo posterior documentado y que la gestión anterior esté registrada. Escalar internamente significa obtener una decisión de una persona autorizada; no significa activar sanciones, suspender envíos ni iniciar acciones legales. Este ejemplo no propone plazos legales ni una política que deba aplicarse a todos los mercados o clientes.

## Repite la revisión sin convertir la foto en un pronóstico

Un buen control periódico reúne tres vistas: partidas para seguimiento ordinario, incidencias que impiden la gestión y cuentas que requieren revisión de excepciones. Puedes conservar también los próximos vencimientos de interés para una comprobación preventiva. Usa criterios de inclusión escritos y deja claro qué saldo está fuera de una cola, pero sigue abierto en el total. Así pueden convivir una cifra que concilia con el mayor de clientes y una lista de trabajo más estrecha.

Entre dos cortes, un saldo vencido puede subir porque se aproxima la fecha pactada de facturas de mayor importe y algunas pasan a vencidas, porque una cuenta no pagó o porque se corrigió un registro. Compáralo con el detalle y con los movimientos del periodo. Si una fila desaparece, confirma si se liquidó, se anuló, se ajustó, salió del perímetro o se excluyó por error. La edad del saldo no predice por sí sola cuándo entrará dinero ni determina una pérdida por insolvencia. Es un dato para organizar el trabajo, no una previsión de caja o una evaluación contable de deterioro.

Antes de dar por bueno el informe, revisa que cada tramo cierre con sus filas y que la suma de tramos más las excepciones identificadas explique el saldo total que estás usando. Separa las facturas disputadas sin restarlas dos veces. Compara una muestra con los documentos de origen y repite la prueba con un pago parcial, una factura futura y una fecha ausente. En una revisión de equipo, la mejor comprobación es que otra persona llegue a las mismas filas y totales sin pedirte que le expliques ajustes hechos fuera del archivo.

La página de [operaciones financieras de Carat Logic](/es/features/invoicing-transactions) describe facturas, abonos, saldos de clientes y asignación de pagos. Si quieres comprobar cómo encaja el proceso con tu flujo de cobros, [solicita una demostración de Carat Logic](/es/contact-us?tab=demo) y prepara una muestra anonimizada con saldo parcial, disputa e ingreso sin aplicar. Revisa qué información puede salir en una vista o exportación y qué habría que completar en tu proceso. No des por supuesto un plan de recordatorios, clasificación automática por tramos o medidas de cobro que no se hayan verificado.

## Preguntas frecuentes

### ¿Qué es un informe de antigüedad de saldos?

Es una vista de los importes pendientes agrupados por tramos de tiempo. Para priorizar cobros, agrúpalos por días desde el vencimiento a una fecha de corte definida.

### ¿Se cuentan los días desde la emisión de la factura?

No en este artículo. Se cuentan desde la fecha de vencimiento pactada. Los días desde la emisión pueden responder a otra pregunta, pero no muestran el atraso contractual del ejemplo.

### ¿Qué pasa si una factura vence hoy?

Se incluye en no vencida o vence hoy, con cero días de atraso. Si comienza a estar vencida en el siguiente corte y sigue abierta, entrará en el tramo de 1–30 días.

### ¿Qué saldo muestro si el cliente ha pagado una parte?

Muestra el importe que continúa abierto, tras deducir los pagos confirmados y aplicados y los abonos aplicados que correspondan al corte. En A, 4.800 € menos 1.800 € son 3.000 €.

### ¿Puedo descontar un ingreso aún sin asignar?

No de una factura específica sin soporte. Identifica el ingreso aparte, asígnalo a conciliación y ajusta la partida cuando la aplicación se confirme de acuerdo con el corte.

### ¿Debo eliminar del informe una factura en disputa?

No automáticamente. En el ejemplo queda en el saldo vencido con una marca de disputa. Se separa de los vencidos sin disputa y se asigna a quien pueda revisar el justificante.

### ¿Qué totales muestra AR-044?

Al 30 de noviembre de 2026 muestra 12.600 € pendientes, 5.100 € vencidos y 3.900 € vencidos sin disputa. La diferencia de 1.200 € es la partida B.

### ¿Cómo clasifico una factura sin vencimiento fiable?

Regístrala como excepción pendiente de verificar. No la marques como corriente, vencida ni de vencimiento inmediato con una fecha inventada.

### ¿Incluyo diamantes enviados en Memo Out que todavía no se han facturado?

No en los saldos de facturas de este informe. Lleva el seguimiento de custodia y devolución de las piedras en su registro correspondiente hasta que se facture lo aceptado, si procede.

### ¿El saldo más antiguo debe cobrarse siempre primero?

No. Combina días, cuantía, evidencia, disputas y compromisos incumplidos. Asigna una acción adecuada a la situación, en lugar de aplicar indiscriminadamente el mismo seguimiento.
