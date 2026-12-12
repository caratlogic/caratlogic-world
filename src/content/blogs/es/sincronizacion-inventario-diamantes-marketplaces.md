## Resumen

Para sincronizar el inventario de diamantes entre marketplaces, no basta con enviar el catálogo: coteja por piedra y canal el estado que querías publicar, el cambio que el canal procesó y lo que realmente puede hacer el comprador. Una piedra reservada puede seguir apareciendo como disponible si falla la equivalencia de referencias, si una carga anterior se ejecuta después o si confundes la recepción del fichero con la aplicación de todas sus filas. En el ejemplo, el registro maestro retira la referencia D-027 de la venta a las 10:00. El canal A aplica el cambio; el B lo rechaza y conserva la oferta anterior. El equipo debe contener el riesgo, corregir la equivalencia, enviar el estado vigente y comprobar el resultado en ambos canales.

## Una piedra, tres respuestas distintas

La responsable de ventas recibe una solicitud por un diamante que su compañero acaba de reservar. En el sistema interno está bloqueado, pero la ficha del marketplace sigue indicando que se puede consultar para comprar. La integración, por su parte, muestra que el archivo se envió correctamente. Las tres pantallas pueden describir momentos y acciones distintos: completar un envío no es lo mismo que corregir la oferta que ve el comprador.

Distingue tres niveles de comprobación. El **estado previsto** sale del inventario maestro y de las reglas aprobadas para ese canal: qué referencia debe mostrarse, en qué condiciones y si admite una solicitud de compra. El **estado procesado** indica qué hizo la plataforma con esa fila concreta: si la aplicó, la rechazó o todavía no ha dado un resultado concluyente. El **estado comprobado** es el último que observaste desde la perspectiva del comprador o mediante una consulta autorizada que refleja el estado de publicación. Guarda la hora y la fuente de cada prueba.

Un acuse de recibo del fichero demuestra que llegó, no que todas sus filas se actualizaron. Una respuesta técnica satisfactoria puede confirmar la recepción, no necesariamente el procesamiento posterior. Y una ficha que aún es visible no siempre admite una compra. Algunos canales conservan información histórica o permiten solicitar datos sin vender en ese momento. Define qué debe quedar impedido para cada estado: enviar un pedido, iniciar una solicitud que el equipo no puede atender, o incluso mostrar el anuncio, si así lo exige la plataforma. No des por retirado un diamante porque el botón ha cambiado en el panel interno.

La unidad de trabajo debe ser una piedra identificada, no el total del catálogo. Dos diamantes con talla, peso y color iguales no son intercambiables. Tampoco puedes validar la sincronización porque el canal sigue mostrando cien ofertas: puede haber una piedra retirada por error y otra que debería haber desaparecido. Cuando hay lotes, parejas o publicaciones que agrupan varias piedras, explicita esa relación. Si reservas un componente, revisa las ofertas que dependen de él; no supongas que la actualización del componente cambia por sí sola el estado del conjunto.

## Cinco motivos por los que el catálogo no cuadra

### El identificador de la plataforma no coincide con la referencia interna

En el maestro, una piedra puede tener una referencia de existencias y un número de informe gemológico. En el canal, puede tener otro identificador de anuncio. El informe ayuda a comprobar que hablas de la misma piedra, pero no siempre es la clave que la plataforma usa para actualizar una oferta. Guarda la relación entre referencia interna, cuenta, canal y anuncio publicado. Si cambias de cuenta o migras un catálogo, valida esa relación antes de volver a enviar cambios.

Revisa transformaciones que parecen inocuas: quitar ceros a la izquierda, interpretar un código como número, cambiar guiones o truncar una columna. Para diagnosticar, conserva el valor de origen y el dato transmitido tal como llegaron, sin normalizar ambas columnas antes de compararlas. Si dos ofertas representan la misma piedra, examina ambas: poner una fuera de venta no arregla la otra. Si aparecen dos piedras vinculadas por error al mismo anuncio, pausa la corrección automática de esas filas y pide una revisión.

### Los criterios de disponibilidad no significan lo mismo

«En stock» puede expresar presencia física; no dice si la piedra está reservada, se ha entregado a un cliente para examen o depende de la confirmación de un proveedor. Decide en el registro maestro qué cambios hacen que deje de poder ofrecerse. Después traduce esa decisión a las opciones que admite cada canal: marcar como no disponible, desactivar el anuncio o retirarlo. Cuando no existe un estado equivalente, recoge en el procedimiento qué paso manual debe hacer una persona autorizada.

No confundas disponibilidad con aptitud para un canal. Un diamante puede estar disponible en almacén pero no ser publicable por el tipo de piedra o por los requisitos de la oferta. Revisa las [normas y métodos de publicación de diamantes de Rapaport Trade](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-to-rapaport-trade-formerly-rapnet): el carril de diamantes admite naturales, sujeto además a los demás criterios aplicables. Una piedra de laboratorio no se vuelve apta por estar libre en el maestro; y un diamante natural reservado no se vuelve vendible porque cumpla los requisitos de publicación.

### El fichero llega, pero una parte no se procesa

Separa la confirmación del envío de la respuesta a las filas. Si el canal permite consultar el detalle, guarda cuántas se aceptaron, cuántas se excluyeron y cuáles devolvieron un error. En un archivo de cincuenta registros, una sola fila rechazada puede ser la que impedía vender una piedra comprometida. Si la respuesta es demasiado genérica, contrasta las referencias prioritarias por otra vía autorizada y mantén separadas las pendientes y las ya comprobadas.

Los cambios de formato también cuentan. Una columna desplazada al guardar un CSV puede poner el precio donde debería ir otro campo. Comprueba cabeceras, separadores, unidades, signos y campos obligatorios contra la plantilla vigente. Si vas a diagnosticar una fila, compárala con otra equivalente que haya funcionado en la misma cuenta. Es más útil saber qué se transformó o rechazó que volver a exportar el mismo lote hasta que aparezca una respuesta diferente.

### El modo de carga no encaja con el alcance del fichero

Un archivo incremental contiene solo cambios; una carga completa pretende describir todo el ámbito que se va a reemplazar. En la [guía de cargas de Rapaport Trade](https://help.rapaport.com/en/articles/2982447-how-to-upload-diamonds-to-rapaport-trade-formerly-rapnet-single-multiple-and-ftp-uploads), **Replace All** elimina los lotes ausentes del fichero, mientras que **Add and Update** añade o actualiza. Si subes solo las novedades en modo de reemplazo, podrías suprimir ofertas que no habían cambiado. Si añades y actualizas, omitir una piedra no equivale por sí solo a retirarla. Comprueba la acción que admite el canal y verifica su efecto.

Antes de autorizar un reemplazo, coteja la cuenta, la selección y el momento del corte. Produce una lista de altas, cambios y bajas esperadas; investiga diferencias grandes o inesperadas con respecto a la última carga válida. Guarda una exportación de referencia para investigar o recuperar ausencias, pero no restaures sin más un fichero anterior: podría volver a ofrecer piedras que entretanto se reservaron. Una corrección debe partir del estado confirmado de hoy, no de una copia que solo resultaba correcta ayer.

### Una actualización antigua llega después de otra nueva

Una exportación preparada antes de una reserva puede terminar después de la actualización que la bloqueaba. Un reintento tampoco garantiza que sus datos sigan vigentes. Cuando el proceso lo permita, asocia a cada cambio una revisión que puedas cotejar por referencia, además de registrar la hora de origen y la de recepción. Antes de reenviar, comprueba si la instrucción coincide todavía con el estado maestro. Si el canal no recibe revisiones, usa ese control antes del envío y verifica qué quedó aplicado después.

El riesgo también existe en sentido inverso. No uses una señal tardía de «disponible» de un canal para liberar automáticamente una reserva interna. Si el canal comunica un pedido o una reserva propios, contrasta su referencia, la acción y su vigencia con lo que ya consta para esa piedra. Distingue la fuente autorizada para cada dato. Si las dos fuentes discrepan y no hay una regla segura, bloquea la oferta y escala la decisión en vez de aplicar el último mensaje recibido por orden de llegada.

## Caso práctico: D-027 sigue a la venta en un canal

Este caso es ficticio; las horas sirven para seguir el incidente, no para describir tiempos de sincronización de ninguna plataforma. A las 09:55 D-027 está disponible en la revisión 41. A las 10:00 se registra una reserva en el maestro y la revisión 42 indica que no se puede vender. El canal A procesa la retirada. El canal B rechaza la fila porque la referencia de anuncio asociada no coincide con la que tiene activa. La oferta previa en B sigue disponible hasta que alguien compruebe y corrija ese canal.

| **Piedra y canal** | **Estado previsto** | **Lo que consta en el canal** | **Acción y prueba de cierre** |
|---|---|---|---|
| D-027, A | Reserva, revisión 42, no vendible | Retirada aplicada; la vista de comprador no permite solicitar compra | Guardar acuse y comprobación fechada |
| D-027, B | Reserva, revisión 42, no vendible | Fila rechazada; sigue activa la oferta de la revisión 41 | Contener por vía autorizada, corregir el enlace y confirmar que ya no admite compra |
| Plantilla: ID y cuenta | Revisión, motivo, estado y hora de origen | Resultado por fila y comprobación externa con hora | Responsable, próxima revisión y evidencia final |

Si el fallo sigue activo, el objetivo inicial no es conseguir que el lote aparezca en verde. Es evitar que se acepte otra venta de la piedra. Pide al responsable del canal B que aplique la medida autorizada, verifica que surtió efecto y deja constancia de cualquier solicitud que entrara mientras seguía visible. No quites la reserva del maestro para ponerlo a tono con el canal. Antes de corregir el vínculo, confirma la identidad con la referencia interna, la ficha del anuncio y los datos de la piedra. Reenvía la revisión vigente y comprueba que no quede otro anuncio activo para D-027.

Imagina ahora que, a las 10:08, aparece en la cola una carga generada a las 09:55. La carga todavía lleva la revisión 41. Si la ejecutas o la regeneras desde los mismos datos, podría reabrir la oferta. Descarta ese reintento si está obsoleto o, si el proveedor ya lo ha procesado y no puedes deshacerlo, vuelve a cotejar ambos canales y corrige con la revisión vigente. No reutilices un fichero de reemplazo como si fuera un parche para una sola piedra. Cierra la incidencia únicamente cuando el catálogo comprobado respete la reserva y no quede un envío pendiente que pueda deshacer la corrección.

## Qué revisar antes de ampliar la conexión

Haz un ensayo de concurrencia fuera del catálogo público: dos compradores intentan reservar la misma piedra casi a la vez desde dos canales. Establece quién puede conceder realmente la reserva, qué recibe el segundo comprador mientras se verifica y quién atiende una discrepancia. El resultado aceptable es que no se firmen dos compromisos incompatibles. Si no se puede confirmar de forma fiable la reserva entre canales, conserva una comprobación humana antes de comprometer la venta o reduce los canales en los que admites reserva inmediata.

Ensaya también una carga incremental y un reemplazo con pocos registros ficticios en un entorno autorizado. Incluye un diamante que no cambia y otro que deja de estar disponible. La prueba debe detectar tanto la oferta que se quedó abierta como la que desapareció sin motivo. Incorpora luego una fila con ID no reconocido y un reintento antiguo: comprueba que exista una alerta identificable y que el equipo pueda verificar el estado resultante. Si no hay entorno de pruebas, usa una hoja comparativa o una simulación de exportación sin enviar cambios a marketplaces reales.

Para revisar la operación ordinaria, mide cuántas referencias no coinciden con el maestro, cuáles siguen comprables pese a estar reservadas y cuánto tiempo permanece cada incidencia abierta. Separa las exclusiones previstas por reglas del canal de los errores reales. Asigna responsables para incidencias de identidad, disponibilidad y publicación. Una lista breve de discrepancias con prueba y seguimiento sirve mejor que un porcentaje de éxito calculado sobre transmisiones sin verificar.

## Cómo encaja Carat Logic

El [inventario de diamantes de Carat Logic](/es/features/diamond-inventory) documenta el registro de especificaciones, disponibilidad y correspondencia de columnas en importaciones CSV. La [página de Carat Logic](/es) explica que la plataforma puede enviar existencias y recibir actualizaciones mediante conexiones con marketplaces. Para evaluar un canal concreto, confirma qué campos admite en cada sentido, qué resultado te devuelve por fila y cómo verificarías una retirada. La descripción pública no garantiza sincronización instantánea, bloqueo simultáneo entre plataformas ni un comportamiento idéntico de todos los conectores.

Si la disponibilidad no coincide, abre la conversación con datos útiles: referencia interna, canal, estado previsto, acción enviada y lo que sigue viendo el comprador. Puedes [pedir una demo de Carat Logic](/es/contact-us?tab=demo) con un ejemplo anonimizado de reserva, rechazo y verificación posterior. Así podrás comprobar si la operativa, incluidas las comprobaciones manuales que resulten necesarias, encaja con la forma de reservar y atender pedidos de tu empresa.

## Preguntas frecuentes

### ¿Cómo sé si el inventario de diamantes está sincronizado?

Compara por referencia el estado del maestro, el resultado de la acción en cada canal y la publicación comprobada. Si los tres coinciden y tienes evidencia de cuándo se revisaron, puedes documentar ese resultado.

### ¿Por qué una piedra reservada aparece como disponible?

Puede no haberse enviado el cambio vigente, haberse rechazado la fila o haber llegado tras él una exportación antigua. Comprueba primero si la piedra todavía puede venderse y aplica el bloqueo autorizado si corresponde.

### ¿El aviso de archivo recibido confirma que se aplicaron todas las filas?

No. La transmisión, el procesamiento de las filas y el estado de publicación son comprobaciones distintas. Revisa la respuesta disponible y confirma las referencias que no se pueden volver a ofrecer.

### ¿Qué referencia utilizo para cotejar anuncios?

Parte del identificador interno inequívoco y enlázalo con el identificador del anuncio en su cuenta y canal. Usa el informe gemológico como comprobación de identidad cuando resulte útil, no como sustituto automático de esa relación.

### ¿Puedo retirar una piedra simplemente omitiéndola del CSV?

Depende del modo y de las reglas del canal. En una carga incremental no des por retirada una fila ausente. En un reemplazo, una ausencia puede eliminar una publicación; verifica primero el alcance de la carga completa.

### ¿Hay que replicar «reservado» como etiqueta literal en todos los canales?

No. Lo importante es reproducir la restricción comercial con el mecanismo admitido en cada canal. Si el marketplace no tiene una equivalencia directa, documenta la medida alternativa y cómo se verificará.

### ¿Qué hago si un reintento corresponde a una revisión anterior?

No lo reenvíes sin comprobar su vigencia. Reconstruye la acción desde el registro actual para esa piedra. Si el reintento ya se procesó, comprueba el estado externo y rectifica cuando sea necesario.

### ¿Cómo compruebo que no habrá dos reservas incompatibles?

Simula dos solicitudes próximas en el tiempo y verifica en qué punto se decide cuál puede aceptarse. Si no hay una reserva fiable entre canales, exige confirmación antes de comprometer esa unidad.

### ¿Toda piedra disponible en el maestro puede publicarse en cualquier marketplace?

No. La disponibilidad y el permiso para listar son controles separados. Revisa la elegibilidad y los campos exigidos por plataforma y por tipo de registro antes de preparar la exportación.

### ¿Cuándo puedo cerrar una incidencia de sincronización?

Cuando quede documentada la corrección, se compruebe el estado de la oferta en los canales afectados y se descarte que quede pendiente una actualización antigua capaz de reabrirla.
