## Resumen

Lleva tres piedras ficticias a la demo y pide que te dejen ejecutar una operación completa: partir de una disponibilidad conocida, poner dos piedras en un memo de salida, devolver una parte, facturar la otra y revisar qué se puede ofrecer al final. Alterna entre un perfil comercial y otro financiero y abre el archivo que recibiría un comprador. Una prueba pasa cuando el equipo puede mostrar lo que ocurrió y el inventario, la factura y la exportación se corresponden con el resultado esperado.

Reserva entre 45 y 60 minutos y acuerda de antemano que se trabajará en un entorno de pruebas, sin contactos, datos ni efectos reales. Si una función solo se describe, anótala como no comprobada. Si el archivo del comprador muestra una piedra comprometida como disponible o contiene un coste restringido, anota un fallo y pide un ensayo posterior con evidencia.

## Antes de la cita: prepara el entorno y las funciones

Una demo útil empieza por aclarar qué hará el comprador, no qué pantallas enseñará el vendedor. Solicita un entorno aislado donde se puedan cargar fichas de prueba, cambiar estados y producir documentos sin enviar correos, modificar inventarios reales ni contabilizar en servicios conectados. Si el proveedor solo permite ver su entorno, acepta la explicación como recorrido, pero reserva la validación para una sesión en la que puedas operar. No conviertas un vídeo en un resultado de prueba.

Designa a una persona de almacén o ventas para ejecutar el guion, alguien de finanzas para comprobar la factura y otra persona para registrar el resultado y los tiempos. La misma persona puede cumplir más de una función si el equipo es pequeño, pero los perfiles de acceso deben mantenerse separados. Pide dos sesiones con los derechos que tendrán de verdad. Un administrador que desactiva una columna en pantalla no demuestra que un vendedor no pueda exportarla.

Acordad las definiciones comerciales antes de empezar. En esta simulación, «disponible» significa que la piedra es apta para ofrecer; «en memo de salida» significa entregada temporalmente para evaluación y no libre para ofrecer; «devuelta pendiente» significa recibida pero todavía no liberada; «facturada» significa que no vuelve a la disponibilidad por el solo hecho de salir de la lista de memos abiertos. El producto puede emplear otros nombres. Evalúa el efecto de cada transición, no si la etiqueta tiene exactamente esas palabras.

## Los datos de DEMO-084

DEMO-084 es un caso ficticio. Usa tres identificadores nuevos: A para 1,02 ct, B para 0,80 ct y C para 1,20 ct. Todos empiezan disponibles en la misma ubicación y sin reservas ni movimientos abiertos. No necesitas un número de informe verdadero. Si quieres comprobar que los identificadores se conservan durante la carga, añade a cada ficha un código de prueba y a una de ellas un valor textual con ceros iniciales. Evita incluir una referencia que coincida con un diamante activo de la empresa.

Añade a los datos una referencia de proveedor y un coste de adquisición ficticios. Acuerda que finanzas puede consultar esos campos y que ventas no puede compartirlos con el comprador. Usa un destinatario llamado «Comprador de prueba 084» que no tenga correo ni teléfono reales. Así puedes distinguir la simulación de una operación comercial aunque se exporte una captura o se revise la prueba otro día.

Antes de tocar nada, guarda una evidencia de la situación inicial con las tres piedras, sus pesos y su condición disponible. Identifica la consulta que actúa como referencia, incluyendo filtros y usuario. Una lista de tres filas sin saber si es inventario completo, vista de sucursal o lista comercial no demuestra que las tres sean comparables. Si el proveedor usa una zona horaria o fecha de aplicación concreta, anótala en el acta.

## Ejecución en 55 minutos

| **Minuto** | **Operación del comprador** | **Qué revisar al terminar** |
|---|---|---|
| 0–10 | Cargar CSV de prueba y consultar la disponibilidad | A, B y C identificables, tres disponibles |
| 10–22 | Crear un memo de salida con A y B | Solo C apta para ofrecer; dos líneas en el memo |
| 22–33 | Recibir B como devolución parcial y revisar su liberación | B no se ofrece antes de la comprobación; A sigue en memo |
| 33–45 | Facturar únicamente A y comprobar posible repetición | Una factura para A y ninguna segunda asignación |
| 45–55 | Revisar perfiles, exportación comercial y evidencias | B y C elegibles con liberación aprobada; sin costes ni proveedor |

Los tiempos son orientativos. Si faltan minutos, no suprimas la verificación del archivo ni sustituyas la factura por una explicación. Marca qué quedó pendiente y reserva una segunda sesión. Si participáis a distancia, prevé cómo alternar las sesiones y cómo compartir evidencias sin mostrar datos de otras cuentas. No gastes la mitad de la cita en configurar usuarios y luego des por comprobadas las operaciones que no se realizaron.

### Minutos 0–10: carga y comprobación inicial

Prepara un CSV pequeño, abre el paso de asignación de columnas y registra cómo se corresponden los encabezados con identificador, peso y ubicación. Comprueba el separador decimal y el tratamiento del código de texto. No basta con que la aplicación diga que cargó tres filas: busca A, B y C como las encontraría ventas. Si la carga no admite un valor o lo interpreta de otra forma, conserva el mensaje y verifica qué registro llegó a guardarse.

La [página de inventario de diamantes de Carat Logic](/es/features/diamond-inventory) describe la importación CSV con asignación de columnas y la consulta por características y disponibilidad. Usa esa descripción para pedir una prueba con tus encabezados ficticios. No presupongas que se aceptarán todos tus formatos ni que el sistema podrá corregir silenciosamente cada dato mal formado. Marca los campos que requieren preparación y quién se encargará de ella si compras el sistema.

### Minutos 10–22: memo de salida para A y B

Selecciona A y B y crea un único memo de salida. Guarda su referencia. Comprueba que el detalle contiene exactamente dos líneas y que el perfil comercial ve a C como la única piedra de las tres que puede ofrecer. Si la aplicación muestra A y B en una vista de inventario general, eso no es necesariamente un fallo: lo importante es que no se presenten como aptas para ofrecer. Verifica también la vista o archivo concreto que el vendedor usaría para preparar una oferta.

En la prueba detectora de doble asignación, un segundo usuario abre la ficha A o intenta preparar el mismo borrador desde otra sesión de prueba. No ejecutes envíos ni facturaciones externos. Si el sistema bloquea el intento, guarda el mensaje y su contexto. Si la barrera es un control manual, pide que se muestre quién debe detectarlo y en qué momento. Si solo hay una advertencia y nadie tiene que actuar, registra el riesgo en lugar de escribir «bloqueo automático».

### Minutos 22–33: devolución parcial y liberación de B

Registra la devolución de B, pero no aceptes la liberación comercial hasta que se cumpla el control de recepción acordado. La etapa intermedia puede estar representada por un estado, un permiso o un paso operativo, según el producto y el proceso. Lo que no debe ocurrir es que B aparezca para ofrecer mientras el equipo aún debe verificarla. Abre una lista de comprador en ese momento o genera una exportación nueva con los filtros que se usarían en la práctica. Si muestra A o B como disponibles antes de su liberación, el control falla.

Tras la comprobación, autoriza la liberación de B con la persona designada y confirma la elegibilidad comercial. Al volver al memo, A debe seguir sin devolver y B debe aparecer como devuelta, con una referencia o rastro del evento. Verifica que la cantidad de líneas pendientes no se calcule confundiendo el total histórico de piedras con el número que sigue fuera. Si el equipo financiero recibe otra vista del memo, pregunta cómo interpretaría el mismo resultado.

### Minutos 33–45: factura solo la piedra A

Convierte en factura la línea A aprobada del memo, dejando B fuera. Comprueba cuenta ficticia, referencia de la piedra, unidades y vínculo con el memo de origen. Confirma que A ya no se ofrece como libre y que B y C sí pueden ofrecerse, siempre que B haya superado la revisión. Si el producto distingue borrador de factura emitida, registra qué se probó y qué cambio de estado corresponde a cada paso.

Pide que se simule un segundo intento de capturar la misma operación dentro del entorno aislado, por ejemplo tras recargar la ficha o abrirla desde otra sesión. Detén el ensayo antes de cualquier efecto externo. Comprueba si queda una sola factura de prueba y cómo el usuario distingue un documento existente de un borrador nuevo. Si el proveedor no permite ensayar la repetición, marca «no probado», no «sin duplicados». Para situaciones de reintentos reales con servicios contables, pide una prueba aparte con conexiones autorizadas.

### Minutos 45–55: archivos y perfiles reales de uso

En la sesión de ventas, genera el archivo comercial aprobado. Guárdalo y ábrelo como lo haría el comprador. Comprueba columnas visibles, hojas secundarias cuando corresponda y valores de ejemplo. Ver los campos correctos en la pantalla de selección no prueba que el archivo final los tenga ni que se hayan omitido campos reservados. En este caso, la lista de piedras elegibles debe reflejar B y C, y la exportación no debe incluir el coste de adquisición ni la referencia al proveedor.

Ahora, con el perfil financiero, confirma que la información reservada sigue siendo accesible a quien debe revisarla y que coincide con los datos ficticios originales. Un cambio de plantilla que oculta el coste para todos puede evitar la exposición, pero también impedir una función necesaria. Si las plantillas dependen del usuario, prueba la que se guardaría como predeterminada y comprueba si un usuario comercial puede sustituirla por otra sin revisión.

## Ronda de comprobación al cerrar la sesión

Vuelve a la consulta inicial con los filtros del comienzo. Conserva dos recuentos: el total de fichas que siguen en el sistema y el subconjunto que se puede ofrecer. La piedra A puede permanecer en el historial sin ser comercializable, de modo que su presencia en la búsqueda general no contradice la factura. Pide a alguien que no realizó los cambios que lea las referencias y explique, sin ayuda, por qué hay dos piedras elegibles y cuál se facturó. Si necesita pedir el significado de un estado o reconstruirlo con una hoja aparte, anótalo como carga de trabajo del proceso.

Conserva además una referencia a los ajustes que hicieron posible la prueba. Si se creó una plantilla o un perfil especial, pide que se indique si se mantiene entre sesiones y quién puede modificarlo. En un segundo pase, repite uno de los controles que más importan con una cuenta nueva del mismo tipo. Una configuración corregida durante la demo solo cuenta para la decisión si el equipo puede volver a obtener el resultado con el procedimiento acordado.

## Cómo convertir la demo en una decisión

Registra para cada etapa el usuario, el momento, el estado esperado, lo observado y una evidencia que se pueda recuperar. Puede ser un identificador, una captura sin datos reales o el archivo de prueba guardado junto al acta. Distingue un error del software de un requisito que aún no se ha configurado, pero no marques como correcto lo que no llegó a funcionar. Anota también la versión y el entorno de prueba; una demostración puede usar funciones que no estén incluidas en tu propuesta.

La decisión puede ser apto, condicionado o no apto. Apto significa que las transiciones críticas, el archivo para el comprador y los permisos coinciden con lo esperado. Condicionado significa que queda una diferencia con solución concreta, responsable, fecha y repetición de la prueba. No apto corresponde a un fallo de control que no tiene una alternativa operativa aceptable: por ejemplo, una piedra facturada se sigue ofreciendo o una persona sin autorización puede extraer costes de compra. Una prueba pendiente no debe convertir una diferencia crítica en una aprobación.

Si quieres hacer este recorrido en una [demo de Carat Logic](/es/contact-us?tab=demo), comparte el guion y los datos inventados antes de la cita. Indica qué pasos harás tú, cuáles hará el proveedor y qué recursos se deben preparar en el entorno. Si hay condiciones específicas por módulo, revisión o perfil, documenta la respuesta y prueba lo que esté disponible. El objetivo es salir con evidencia de compra, no con una lista de funciones nombradas.

## Preguntas frecuentes

### ¿Cuánto tiempo debería reservar para probar un ERP de diamantes?

Entre 45 y 60 minutos puede bastar para este guion con tres fichas y perfiles ya preparados. Amplía la sesión si se necesita configurar el entorno o repetir controles.

### ¿Puedo usar el inventario real durante la demo?

No es necesario. Utiliza piedras, contactos y archivos ficticios en un entorno aislado y evita cualquier efecto en sistemas o comunicaciones reales.

### ¿Qué debería ocurrir después de poner A y B en memo?

En DEMO-084, solo C debe seguir apta para ofrecer. El memo debe conservar dos líneas vinculadas con A y B.

### ¿Qué diferencia hay entre devolver y liberar una piedra?

Recibirla indica que volvió físicamente. Liberarla significa aprobar que pueda ofrecerse. Si el proceso exige comprobarla, no trates ambas cosas como un único resultado.

### ¿Qué hago si B aparece en la lista antes de la liberación?

Marca un fallo y conserva el archivo o la vista con usuario, fecha y filtros. Identifica cómo se corregirá y repite el mismo paso antes de aprobar.

### ¿Cómo compruebo la factura de A?

Verifica que incluye solo A, que referencia el memo de origen y que A ya no se ofrece como libre. Comprueba que B no entró por error.

### ¿Conviene simular un segundo intento?

Sí, en el entorno aislado y sin efectos externos. El objetivo es observar si el equipo detecta una repetición y verifica que el registro de prueba no se duplica.

### ¿Qué datos no debería incluir la exportación para comprador?

En este guion, ni el coste de adquisición ni la referencia al proveedor. Verifica el archivo efectivo, no únicamente lo que se ve en la plantilla.

### ¿Una explicación del proveedor cuenta como prueba aprobada?

No. Regístrala como información y marca la operación como no comprobada hasta que exista un resultado verificable en el entorno correspondiente.

### ¿Qué evidencia necesito para decidir?

Guarda el estado inicial y final, las referencias de memo y factura, los archivos comerciales y los resultados por perfil. Añade responsable y fecha a cada excepción.
