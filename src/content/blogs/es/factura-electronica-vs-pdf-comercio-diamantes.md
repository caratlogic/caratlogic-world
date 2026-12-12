## Resumen

Un PDF adjunto permite leer una factura; una factura electrónica estructurada permite que el sistema receptor interprete datos como el número de documento, la moneda, las unidades y los importes. La diferencia importa cuando una línea se factura por quilate y otra por pieza: un total correcto no demuestra que las unidades sean las acordadas. Compara el archivo estructurado con el pedido y las líneas aceptadas de mercancía en consignación. Después identifica qué prueba tienes de cada etapa: transmisión, validación técnica, aceptación comercial y cobro. Una confirmación de envío no sustituye ninguna de las demás.

## Lo que cambia cuando la factura deja de ser solo una página

Imagina a una mayorista de diamantes que envía por correo un PDF impecable. El comprador ve el peso de la piedra, el precio acordado y el total. Su equipo puede abrir el adjunto y revisar el documento. Sin embargo, si el sistema contable del comprador no dispone de datos estructurados, alguien tendrá que introducirlos, extraerlos o validarlos antes de contabilizar la factura. Una coma decimal mal interpretada o una unidad que se toma de la descripción pueden alterar cómo queda registrada la compra, aunque la página se vea bien.

En una factura electrónica estructurada, emisor y receptor comparten un formato que asigna un significado a campos como cantidad facturada, precio, moneda e importe de línea. El sistema receptor puede leer esos campos sin deducirlos de dónde aparece cada número en una página. Eso facilita la automatización, pero no corrige por sí solo un origen de datos, una referencia o un acuerdo comercial incorrectos. El portal español [Facturae](https://www.facturae.gob.es/factura-electronica) distingue entre formatos estructurados y no estructurados. La [Comisión Europea](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What%2Bis%2BeInvoicing) explica el intercambio de datos estructurados en su marco de facturación electrónica. La terminología general no determina qué documento es admisible para cada operación.

No agrupes todos los PDF en la misma categoría. Puedes tener un PDF ordinario como único adjunto; una vista PDF generada a partir de una factura estructurada para que alguien la lea; o un formato híbrido que combina la representación legible con datos estructurados. La [DGFiP francesa](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) describe Factur-X como formato mixto con un componente estructurado y otro legible. Si un socio te dice que necesita «la factura en PDF», confirma si solicita una copia visual, un PDF ordinario o un formato híbrido aceptado por su plataforma. La extensión del archivo, por sí sola, no resuelve esa pregunta.

## Qué debe coincidir entre los dos formatos

Una factura mayorista puede reunir piedras individuales, gemas de color y lotes que se habían entregado para inspección. Antes de comparar el aspecto del PDF, concilia las líneas con lo que el comprador aceptó. Usa un identificador de factura que no dependa del nombre de archivo. Relaciona cada línea con la referencia comercial de origen: pedido, confirmación o línea aceptada del memo, según el flujo. Si incluyes el identificador de la piedra o el informe gemológico, verifica que se asigna al campo o documento de apoyo que corresponda. Un número de informe no tiene por qué ser el identificador comercial de la línea.

Distingue la unidad facturada de la información descriptiva. Un rubí puede pesar 1,10 ct y venderse como una sola pieza. No es equivalente a facturar 1,10 unidades ni a multiplicar ese peso por un precio pactado por pieza. Un diamante puede venderse por quilate aunque se entregue una sola piedra. La unidad del precio y la unidad de la cantidad deben respaldar la misma interpretación. Si hay una cantidad base, documenta a cuántas unidades corresponde el precio y comprueba que el receptor la interpreta igual. Guarda las referencias a las condiciones acordadas; no intentes reconstruirlas a partir de la cifra final.

Revisa igualmente la moneda, las bonificaciones, los cargos y el redondeo. Una bonificación de línea no es intercambiable con una rebaja del precio pactado si el socio necesita ver la condición comercial por separado. Tampoco sustituyas un importe desconocido por cero para superar una comprobación. Si el cliente usa otro formato o un catálogo de unidades distinto, acuerda con él cómo representar la operación. No conviertas unilateralmente una venta por peso a una venta por pieza solo para que el sistema acepte el envío. El valor contable puede coincidir y, aun así, no coincidir el contrato.

## Caso práctico: la factura INV-029

Este ejemplo es ficticio. Una mayorista termina una revisión de mercancía entregada para inspección. El comprador acepta dos líneas: el diamante D-201, cuyo precio se pactó por quilate, y el rubí G-202, cuyo precio se pactó por pieza con una bonificación específica. Otras piedras devueltas quedan fuera de la factura. Se muestran importes antes de impuestos, sin suponer una jurisdicción ni un tratamiento fiscal.

| **Línea** | **Datos comerciales** | **Cálculo** | **Neto antes de impuestos** |
|---|---|---|---|
| D-201, diamante | 1,20 ct a 2.400 EUR por ct | 1,20 × 2.400 | 2.880 EUR |
| G-202, rubí | 1 pieza de 1,10 ct; 675 EUR por pieza, menos 45 EUR de bonificación | 1 × 675 − 45 | 630 EUR |
| INV-029 | Dos líneas aceptadas | 2.880 + 630 | 3.510 EUR |

En la representación visual, el diamante muestra su peso junto al precio por quilate. El rubí muestra su peso como descripción, además de la cantidad facturada de una pieza y la bonificación. Para comprobar el archivo estructurado, identifica la cantidad, la unidad, el precio, la cantidad base cuando corresponda, la bonificación, el importe neto de línea y la moneda. El extracto del ejemplo sirve para revisar el significado de los datos; no es una plantilla XML ni un documento que puedas subir a una plataforma.

El catálogo de unidades de [OpenPeppol](https://docs.peppol.eu/poacc/billing/3.0/codelist/UNECERec20/) recoge CTM para el quilate métrico. Antes de usar un código, verifica que el perfil y el sistema receptor lo admiten para esa línea. Puede haber operaciones que se acuerden y facturen por pieza; en ese caso, el peso puede viajar en la descripción o en el campo admitido para esa información. Es una alternativa comercial que debe corresponder a lo acordado. No es un atajo para modificar la unidad de D-201.

## Por qué una validación correcta no basta

La regla [R120 de OpenPeppol](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R120/) comprueba el importe neto de línea a partir de la cantidad, el precio por su cantidad base, los cargos y las bonificaciones de línea. La [R130](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R130/) comprueba que el código de unidad de la cantidad base del precio, si se proporciona, coincide con el de la cantidad facturada. Son ejemplos de la publicación enlazada, no un listado de todas las comprobaciones. Verifica el perfil y la versión que aplique tu punto de intercambio.

Supón que alguien transforma D-201 en 1,20 piezas y codifica también la base del precio como una pieza a 2.400 EUR. La multiplicación aún devuelve 2.880 EUR; las unidades pueden coincidir entre los campos. Eso no convierte 1,20 piezas en los 1,20 quilates aprobados. El error puede persistir si se comprueba solo la igualdad de códigos y el cálculo. La revisión decisiva es comparar el campo estructurado con el precio y la unidad del pedido y de las líneas de memo aceptadas. Haz la revisión inversa en G-202: que aparezca 1,10 ct no significa que debas cambiar la cantidad facturada de una pieza a 1,10 quilates.

En el equipo de ventas, deja por escrito qué sistema conserva el acuerdo comercial y qué versión del pedido justifica la línea. En administración, comprueba el archivo que realmente recibió el comprador, no solo una exportación preparada antes del envío. Si el destinatario bloquea la factura o comunica una discrepancia, conserva el motivo, quién la está revisando y qué documento lo resolverá. En una corrección posterior, sigue el procedimiento aplicable con el responsable de facturación y conserva la relación con el original. Evita emitir un nuevo documento por tu cuenta solo para cambiar el valor visible.

## Cuatro estados que conviene registrar por separado

**Transmisión.** La primera prueba indica qué se envió, a qué destinatario técnico y en qué momento. Una referencia de mensaje o un acuse puede mostrar que llegó a cierto punto del canal. No deduzcas de ahí que el destinatario lo ha contabilizado, ni que la persona responsable ha aceptado cada línea. Asegúrate también de poder distinguir el envío inicial de un reintento.

**Validación técnica.** A continuación, comprueba qué llegó a validarse, con qué perfil y qué errores se devolvieron, si los hay. Distingue un rechazo de formato de una revisión comercial pendiente. Un archivo que abre correctamente no necesariamente cumple el esquema; un archivo que pasa el esquema no necesariamente refleja lo acordado con el comprador. Si el servicio no proporciona un resultado, regístralo como no confirmado en lugar de rellenar el hueco.

**Aceptación comercial.** El comprador revisa el pedido y las líneas aceptadas frente a la factura. Puede señalar una bonificación omitida, una cantidad distinta de la recibida o un informe vinculado a la línea equivocada. La [especificación de respuesta de factura de OpenPeppol](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) ilustra los mensajes de seguimiento de negocio. No presupongas que ese proceso de respuesta está habilitado en todos los intercambios o que tu aplicación lo presenta de una forma concreta.

**Cobro y conciliación.** Un cliente puede haber aceptado la factura y pagarla después, según los términos acordados. Puede hacer un abono parcial o agrupar varias facturas en una transferencia. El banco o el proveedor de pagos y la imputación a INV-029 ofrecen evidencia distinta de un mensaje de red o de un visto bueno. Si recibes dinero sin referencia clara, deja el cobro por conciliar hasta que se pueda imputar con fundamento. No lo uses como prueba de aceptación de la unidad de factura.

## Hoja de control para una prueba de intercambio

Trabaja con una copia anonimizada, preferiblemente en un entorno de pruebas. Usa el mismo número en ambas representaciones si corresponden a la misma factura. No cargues dos cuentas a pagar porque recibiste un XML y una copia visual por vías distintas. Define cuál es el original para tu flujo y conserva el soporte de transmisión y revisión junto al registro. Si no está claro qué debe conservarse o por cuánto tiempo, consulta las reglas aplicables y al responsable de la operación.

| **Comprobación** | **Evidencia** | **Responsable** | **Criterio de cierre** |
|---|---|---|---|
| Unidad y cálculo | Pedido, líneas de memo aceptadas, XML o extracto y copia visual | Ventas y facturación | D-201 por ct, G-202 por pieza, 3.510 EUR antes de impuestos |
| Envío y formato | Identificador de destino, recibo de transporte, resultado de validación | Integraciones o facturación | Destino y archivo correctos; incidencias registradas |
| Revisión de comprador | Confirmación o incidencia documentada | Cuentas a pagar del comprador | Pedido y líneas conciliados, o corrección pendiente con responsable |
| Cobro | Movimiento y asignación al documento | Tesorería | Pago imputado total o parcialmente, con saldo pendiente visible |

Haz una segunda prueba con un fallo controlado: primero una divergencia entre cantidad base y unidad facturada; luego cantidades expresadas de forma coherente pero equivocada comercialmente. La primera puede detectarse de forma técnica. La segunda debe salir a la luz con el cotejo comercial. Finalmente, vuelve a presentar una copia visual de la misma factura para comprobar que el equipo no la trata como una obligación nueva. Ninguna prueba requiere emitir una factura real ni alterar una cuenta de producción.

## Cómo elegir el formato y el canal

Empieza por las condiciones de la operación y el destinatario, no por el programa que ya tienes instalado. Confirma si necesita un archivo estructurado, qué sintaxis y perfil acepta, cómo se identifica al receptor, por dónde debe enviarse el documento y qué pruebas estarán disponibles de vuelta. Peppol es una opción de intercambio en ámbitos concretos, no una regla universal. Facturae es un formato documentado; su existencia no indica que cada cliente español deba recibir exactamente el mismo fichero o canal. Si facturas a varios mercados, mantén esta información por contraparte y tipo de operación en lugar de dar por sentado que el flujo de un cliente sirve para todos.

[Carat Logic](/es/integrations/peppol-e-invoicing) documenta el envío y la recepción de facturas estructuradas mediante su integración con Peppol. En una [demostración de Carat Logic](/es/contact-us?tab=demo), puedes pedir que se trabaje sobre un ejemplo anonimizado con una línea por quilate y otra por pieza. Pregunta qué perfil y qué conexiones están disponibles para tu configuración; después pide ver qué campos se transmiten y qué evidencia queda de cada etapa. No presupongas contabilización automática, prevención de duplicados, visualización de la aceptación del comprador ni conciliación bancaria automática. Comprueba esas necesidades por separado antes de decidir cómo implantar el flujo.

## Preguntas frecuentes

### ¿Qué diferencia hay entre una factura electrónica estructurada y un PDF adjunto?

La factura estructurada lleva campos interpretables por sistemas compatibles. Un PDF ordinario muestra el contenido para lectura humana y normalmente requiere extracción o introducción adicional para usar sus datos.

### ¿Un archivo con extensión PDF puede contener datos estructurados?

Sí. Un formato híbrido como Factur-X combina una representación legible con datos estructurados. Comprueba el contenido, el perfil y el canal admitidos; no te guíes solo por la extensión.

### ¿Un PDF ordinario enviado por correo es siempre inválido?

No se puede concluir eso por el formato solamente. Verifica las normas aplicables y las condiciones del destinatario. Si se exige una factura estructurada por una vía concreta, un PDF ordinario por correo no cumple ese requisito.

### ¿Cómo facturo una piedra cuyo precio se pactó por quilate?

Mantén la cantidad y la unidad de precio coherentes con el acuerdo. El perfil debe soportar el código correspondiente; contrasta la línea con el pedido en vez de deducir la unidad por el total.

### ¿Un rubí de 1,10 ct tiene que facturarse como 1,10 unidades?

No. Si se pactó una venta por pieza, puede facturarse una pieza y mostrar 1,10 ct como descripción de su peso.

### ¿Puede pasar la validación una factura con una unidad comercial incorrecta?

Sí. Una unidad errónea pero coherente entre campos puede no romper el cálculo. Compara la línea con el pedido y la aceptación del comprador.

### ¿El acuse de envío demuestra aceptación comercial?

No. El transporte demuestra un hecho del intercambio, no la aprobación del contenido. Busca una respuesta comercial o la evidencia que haya acordado tu comprador.

### ¿Qué hago si recibo el PDF y el fichero estructurado de una misma factura?

Comprueba que representan el mismo documento y conserva la relación entre ambos. El equipo no debe registrar dos obligaciones por la existencia de dos representaciones.

### ¿Es necesario usar Peppol para todos los compradores?

No. Confirma las normas vigentes, el tipo de operación y el canal aceptado por cada destinatario. La capacidad de usar una red no implica que sea obligatoria para todos.

### ¿Una factura aceptada está pagada?

No. La aceptación y el cobro son eventos separados. Comprueba el movimiento de pago y cómo se imputa a la factura para saber si queda saldo.
