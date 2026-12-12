## Resumen

El código de barras es un buen punto de partida cuando cada sobre se puede presentar al lector sin demasiado trabajo. La RFID UHF pasiva merece un piloto cuando se cuentan muchas bandejas y manipular cada sobre por separado consume tiempo. Para elegir, compara los dos métodos con la misma lista de unidades esperadas: anota qué identificadores coinciden, cuáles faltan, cuáles sobran y cuánto trabajo queda después de la primera pasada. Una lectura acredita que se detectó un identificador, no que el sobre contiene las piedras previstas. En el ejemplo ilustrativo de 120 sobres, ambos métodos detectan 119 identificadores esperados al primer intento; el cierre completo lleva 36 minutos con código de barras y 17 con RFID. Es un ejemplo calculado, no una previsión de rendimiento.

## La diferencia que se nota en la mesa de recuento

Con un código de barras, el lector necesita ver el símbolo. El operario presenta y orienta el sobre, captura el código y lo aparta. Si ya manipula cada sobre para revisar su precinto o confirmar la referencia escrita, esa lectura puede encajar en la misma secuencia. En cambio, si la tarea consiste en repasar varias bandejas de sobres cerrados, hacer visible cada etiqueta puede ser la parte que más tiempo lleva.

La identificación por radiofrecuencia, o RFID, permite que el lector detecte etiquetas dentro de su alcance sin verlas ópticamente. En esta comparación nos referimos a RAIN RFID, una modalidad UHF pasiva que puede capturar múltiples etiquetas en una zona. La diferencia no implica que se lean todas en una sola pasada ni que cualquier etiqueta detectada pertenezca al recuento. [GS1 explica el contraste entre la lectura óptica y la captura RFID para inventario](https://support.gs1.org/support/solutions/articles/43000734236-what-are-the-advantages-of-rain-rfid-for-inventory-).

En un almacén de gemas, la pregunta decisiva no es qué lector emite más señales por minuto. Es cuál permite cerrar un recuento fiable con menos trabajo total. Si el sistema detecta una etiqueta de la bandeja vecina o se pierde la asociación entre una etiqueta y un sobre, el tiempo ahorrado al escanear puede reaparecer en la revisión. Pon el cronómetro en todo el proceso, no solo en la primera pasada.

## Qué representa cada lectura

Define primero si el registro representa una piedra, un lote o un embalaje que agrupa varias unidades. Un sobre con un diamante certificado puede corresponder a un registro individual. Un sobre con veinte rubíes puede corresponder a un lote al que se asignan un número de piezas y un peso total. En ambos casos el lector captura una etiqueta. No hay veinte lecturas independientes por el hecho de que dentro del lote haya veinte piedras.

Conviene separar tres preguntas: ¿se detectó el identificador?, ¿se verificó el sobre adecuado en la ubicación del recuento?, ¿se comprobó su contenido cuando correspondía? Si el alcance solo exige conciliar sobres cerrados, indica expresamente que el contenido no se ha verificado piedra por piedra. Si el procedimiento exige apertura, conteo o pesaje de ciertos lotes, aplica esos controles y conserva sus resultados por separado. Una diferencia de quilates pide revisar el lote aunque el identificador esté presente.

El mismo principio aplica a una piedra con informe gemológico. El código puede ayudar a localizar el registro y el informe asociado, pero no puede autenticar la piedra. Una etiqueta adherida al sobre equivocado seguirá siendo legible. Durante la comprobación física, contrasta la referencia visible y el precinto con el registro y sigue los controles de identificación aprobados para el material. Si hay discrepancia, conserva el hallazgo y evita decidir por simple parecido de peso o talla.

## Cuándo empezaría con código de barras

Lo elegiría como base cuando hay pocas unidades por zona, el equipo ya revisa cada sobre y las etiquetas están accesibles. También conviene si la operación cuenta con lectores ópticos y un procedimiento estable del que todavía no se ha medido el tiempo completo. Cambiar de tecnología antes de conocer ese punto de partida impide distinguir una mejora real de un cambio de hábitos.

Valida el proceso con sobres que de verdad pasan por la mesa: etiquetas pequeñas, pliegues, escritura cercana y fundas que producen reflejos. Comprueba que la referencia legible por una persona siga disponible si el símbolo no se captura. No confundas un sonido de confirmación con un registro correcto. Si la pantalla devuelve otra referencia o el operador vuelve a pasar el mismo sobre, comprueba cómo se anotan esos casos. Un recorrido ordenado de «pendiente» a «leído» facilita localizar lo que queda sin revisar.

En un mostrador de inspección, el control óptico también puede servir como alternativa para cerrar excepciones de una pasada RFID. Por ejemplo, cuando RFID no detecta un sobre apilado, una segunda persona puede aislarlo, confirmar su identidad física y leer su etiqueta óptica. Esa acción debe completar o documentar la revisión del mismo registro, no sumar una unidad nueva al inventario.

## Cuándo merece la pena probar RFID

La probaría si se repiten los recuentos de muchas bandejas, hay tiempo significativo de manipulación por sobre y el equipo puede delimitar la zona de lectura. No traslades sin más el resultado de una prueba con una sola etiqueta a una caja fuerte real. Prueba la densidad de sobres, el orden de apilado y los espacios que separan una bandeja de la siguiente.

La orientación, la posición de la etiqueta y el entorno pueden cambiar el resultado. El metal afecta a la interacción entre el lector y ciertas etiquetas; el diseño de la antena o una etiqueta destinada a superficies metálicas puede mejorar el comportamiento, pero no sustituye la prueba. [GS1 describe las limitaciones cerca de metal y líquidos](https://support.gs1.org/support/solutions/articles/43000734154-does-rfid-work-around-metal-and-water-) y mantiene [una guía de configuración para probar artículos etiquetados](https://ref.gs1.org/guidelines/tipp/test-configuration/). Una bandeja abierta y la misma bandeja junto a una pared metálica no deben considerarse condiciones equivalentes.

Deja una etiqueta conocida fuera de la zona durante una prueba controlada. Si se lee, registra la incidencia y comprueba si la configuración de la zona, la colocación de las bandejas o un filtro documentado evita la repetición. No ocultes la lectura simplemente porque sabes que es experimental. El objetivo del piloto es demostrar que el equipo puede detectar y resolver el problema sin manipular la lista para que el resultado cuadre. Comprueba asimismo la adecuación del equipo y de sus ajustes a las condiciones de uso aplicables en el país donde se instalará.

## Piloto comparativo: 120 sobres y una misma lista

Genera una lista de 120 identificadores de sobres, con hora de corte, zona y exclusiones por escrito. Asegúrate de que ambos recuentos usan esa misma versión, incluso si durante la prueba alguien solicita un traslado. Para una simulación, deja preparadas incidencias conocidas con material de prueba. Si la prueba ocurre con existencias operativas, coordina los movimientos o documenta los posteriores al corte para no penalizar a un lector por un traspaso correctamente registrado.

En la primera pasada óptica, se producen 120 eventos: 119 identificadores esperados distintos, uno de ellos leído dos veces, y un identificador esperado sin leer. No hay ningún identificador fuera de alcance. En la primera pasada RFID, se obtienen 120 identificadores distintos después de deduplicar la captura, pero solo 119 están en la lista. El restante procede de una bandeja vecina y falta un identificador esperado. Ambos métodos obtienen 119 coincidencias de 120, es decir, **99,17 % de coincidencia inicial**. Un total bruto de 120 no cierra ninguno de los dos recuentos.

| **Medida del piloto** | **Código de barras** | **RFID** |
|---|---|---|
| Identificadores esperados al corte | 120 | 120 |
| Coincidencias únicas esperadas | 119 | 119 |
| Identificadores esperados sin leer | 1 | 1 |
| Identificadores únicos fuera de alcance | 0 | 1 |
| Repetición o lectura ajena | 1 repetición en 120 eventos | 1 etiqueta de la zona vecina en 120 IDs distintos |
| Captura inicial | 32 min | 6 min |
| Comprobación y cierre | 4 min | 11 min |
| Tiempo total con un operador | 36 min | 17 min |

Tras la lectura óptica, verifica que el duplicado es el mismo sobre y recupera la referencia que faltaba con el procedimiento de identificación física. Tras RFID, verifica que el identificador adicional pertenece a la bandeja vecina y busca por separado el sobre esperado que no apareció. En ambas pruebas incluye una asociación incorrecta entre un sobre y su etiqueta para comprobar si el equipo la detecta. Si dos etiquetas se han intercambiado, la lista de identificadores puede estar completa y seguir siendo físicamente incorrecta. Para cerrar la prueba, exige el mismo grado de comprobación y documenta la resolución de cada incidencia en el registro del método correspondiente.

El ahorro ilustrativo es de 19 minutos por recuento y un **52,8 % menos de tiempo total**: 19 dividido entre los 36 minutos del método de partida. Los valores presuponen un solo operador por modalidad. Si un método necesita un operario y un revisor al mismo tiempo, registra también los minutos que aporta cada uno. Quince minutos de reloj de dos personas son treinta minutos-persona, no quince. El criterio económico cambia si el precio del lector baja pero el número de revisores sube.

## Ficha de piloto para copiar

| **Campo** | **Qué dejar registrado** |
|---|---|
| Alcance | Fecha, hora de corte, zona, lista de IDs esperados, propiedad del stock y movimientos excluidos |
| Condiciones | Lector y ajuste, tipo de etiqueta, orden y densidad de sobres, operador y número de pasada |
| Identificadores | Esperados, observados distintos, coincidencias, faltantes, adicionales y lecturas repetidas cuando el equipo las exponga |
| Identidad física | Asociación sobre-etiqueta revisada, controles de piezas o peso y discrepancias todavía abiertas |
| Tiempo | Captura, investigación, cierre, tiempo de reloj y esfuerzo total en minutos-persona |
| Cierre | Evidencia, decisión de cada incidencia, revisor y autorización para confirmar el recuento |

Calcula las coincidencias cruzando los identificadores distintos observados con el manifiesto. Calcula los faltantes restando esas coincidencias al total esperado, y los adicionales restándolas al número de identificadores únicos observados. Si falta uno y sobra uno, no se compensan. Marca los casos de identidad física como una medida independiente. Los identificadores pueden coincidir sin que el lote haya pasado la verificación de piezas, peso o correspondencia con el sobre.

Repite el piloto con otro operario y un orden de bandejas distinto. Si la primera ronda fue con espacios amplios, prueba también una mesa que reproduzca la carga de una jornada real. Usa los mismos criterios de cierre y conserva las cifras iniciales junto a las finales. Así podrás ver si una cifra mejor se debe a la tecnología, a una mejora del recorrido o a que en la segunda pasada alguien ya sabía dónde estaba el sobre difícil.

## Un registro de inventario, aunque haya dos tipos de etiqueta

En una operación híbrida, un símbolo óptico y una etiqueta RFID pueden resolver al mismo identificador interno estable. El sistema de recuento necesita distinguir el soporte de la unidad física. Cuando un operador lee RFID en bandeja y un segundo usa un código de barras para revisar la misma referencia, esas dos observaciones no se convierten en dos sobres. Lo mismo sucede al reimprimir una etiqueta: conserva el vínculo entre la etiqueta sustituida, la nueva y el registro, sin reintroducir una unidad cerrada.

Si trabajas con estándares GS1, revisa qué nivel de identificación has elegido. Un identificador de tipo de producto no basta por sí solo para distinguir dos instancias; la serialización permite hacerlo. Esto es una cuestión de diseño de datos, no una garantía de que un ERP concreto codifique etiquetas de una manera determinada. Consulta la explicación de [serialización de GS1](https://support.gs1.org/support/solutions/articles/43000734238-how-does-serialisation-differ-from-unique-identification-in-the-gs1-system-) y pide que te muestren qué valor se lee y cómo se vincula con el registro.

Si hay que decidir en qué zona empezar, elige una con recuentos frecuentes y un alcance fácil de delimitar. Calcula el ahorro anual usando minutos-persona medidos hasta el cierre, no solo la diferencia de velocidad de lectura. Contrasta ese ahorro con lectores, etiquetas de reposición, instalación, formación, soporte y rediseño de embalaje. Añade un escenario con más excepciones que el de la mejor pasada. Si deja de compensar con una carga de trabajo normal, mantendría el sistema óptico o aplicaría RFID solo a las zonas donde se haya demostrado la mejora.

## Qué pedir en una demostración de Carat Logic

Las páginas de [inventario de piedras preciosas](/es/features/gem-inventory) e [inventario de diamantes](/es/features/diamond-inventory) describen recuentos acotados por almacén, caja fuerte, tipo de stock o propiedad. También describen la lectura de etiquetas mediante código de barras o RFID, los estados de coincidencia y pendiente, las discrepancias y el historial de sesiones. En lotes, una discrepancia puede incluir la diferencia entre el peso comprobado y el registrado. La página de diamantes documenta además etiquetas de código de barras o QR con campos seleccionables.

Lleva una lista ficticia que represente varios tipos de sobres y pide ver un recuento concreto. Ensaya una lectura repetida, una etiqueta vecina y una asociación física incorrecta; pregunta qué casos quedan visibles como incidencias y cuáles tramita un operario. Comprueba los dispositivos que admite tu configuración, si hay modo sin conexión, cómo se revisa un cambio de etiqueta y qué archivo o historial podrás conservar. Son comprobaciones para la demostración, no funciones de hardware que deba darse por supuestas. [Solicita una demostración de Carat Logic](/es/contact-us?tab=demo) y usa la ficha como criterio de aceptación.

## Preguntas frecuentes

### ¿Qué es mejor para contar diamantes y gemas, código de barras o RFID?

El código de barras encaja si ya manejas cada sobre y la etiqueta se ve con facilidad. RFID puede ser útil con muchas bandejas; decide con un piloto que mida el proceso hasta el cierre de incidencias.

### ¿RFID necesita ver físicamente la etiqueta?

RAIN RFID no requiere la línea de visión óptica de un lector de códigos. Aun así, el entorno, la antena y la posición del soporte afectan a lo que se logra detectar.

### ¿La lectura RFID atraviesa una caja fuerte?

No des por hecho que funciona a través de un cierre metálico. Prueba la apertura, la posición del lector y el entorno tal como se usarán realmente.

### ¿Una etiqueta confirma la autenticidad de un diamante?

No. La lectura confirma la detección del identificador. El vínculo con la piedra y su documentación se comprueba mediante controles físicos y documentales separados.

### ¿Qué significa leer 120 etiquetas para un manifiesto de 120 sobres?

Solo indica un total hasta cruzar los IDs. En el ejemplo RFID, 119 coinciden con la lista, sobra una etiqueta vecina y falta una esperada.

### ¿Cómo evito contar dos veces un mismo sobre?

Compara identificadores únicos y conserva el evento repetido como evidencia cuando esté disponible. En un sistema híbrido, mapea ambos soportes a un único registro estable.

### ¿Puede el lector contar las piedras de un lote cerrado?

No solo por leer la etiqueta del lote. Si el procedimiento exige comprobar piezas o quilates, debes verificar esas cantidades de forma independiente.

### ¿Qué hago si la etiqueta del sobre no coincide con su contenido?

Aísla el caso y verifica el sobre, su registro y las pruebas exigidas por vuestro procedimiento. No ajustes automáticamente el inventario ni lo cierres como confirmado.

### ¿Cómo se mide el ahorro real de RFID?

Cronometra captura, investigación y cierre con el mismo alcance y reglas. Cuenta también los minutos-persona y el coste del equipo, las etiquetas, la formación y el soporte.

### ¿Se puede empezar con código de barras y probar RFID solo en una zona?

Sí. Un piloto acotado permite comparar resultados sin retocar todo el almacén. Define desde el principio cómo los dos soportes apuntarán al mismo registro y cómo se resolverán las excepciones.
