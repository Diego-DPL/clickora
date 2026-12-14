/**
 * Páginas «por problema».
 *
 * Quien tiene un problema no busca «agencia de diseño web»: busca el síntoma
 * («mi clínica no aparece en Google», «me han hackeado la web»). En Search
 * Console, lo único que ha traído clics a Clickora son los dos artículos que
 * responden a una pregunta concreta; las páginas de servicio no.
 *
 * Cada entrada sigue el mismo orden, que es también el que mejor citan los
 * asistentes de IA: respuesta corta arriba, cómo comprobarlo uno mismo, por
 * qué pasa, qué se hace y cuánto cuesta.
 *
 * Reglas:
 *  - Nada de métricas ni resultados inventados.
 *  - Los precios salen de business.ts, nunca escritos a mano.
 *  - La parte «compruébalo tú» tiene que servir aunque no contraten: es lo que
 *    da motivo para enlazar y citar la página.
 */

import { PLANS, MAINTENANCE } from './business';

const starter = PLANS[0].price;
const growth = PLANS[1].price;
const mantenimiento = MAINTENANCE.price;

export interface Problema {
  slug: string;
  /** Texto de enlace y de tarjeta: el problema dicho como lo dice el cliente. */
  nombre: string;
  /** Se parte en líneas para el H1; la última se pinta en azul. */
  titleLines: string[];
  label: string;
  metaTitle: string;
  metaDescription: string;
  /** Respuesta directa en dos o tres frases. Va en la cabecera. */
  respuesta: string;
  sintomas: string[];
  comprobar: { title: string; text: string }[];
  causas: { title: string; text: string }[];
  solucion: { title: string; text: string }[];
  /** Qué cuesta arreglarlo y cuánto tarda, sin adornos. */
  coste: string[];
  caso?: { slug: string; nombre: string; text: string };
  faqs: { question: string; answer: string }[];
  whatsappMessage: string;
  /** Página de servicio a la que desemboca. */
  servicio: { href: string; label: string };
}

export const PROBLEMAS: Problema[] = [
  {
    slug: 'mi-clinica-no-aparece-en-google',
    nombre: 'Mi clínica no aparece en Google',
    titleLines: ['Mi clínica no aparece', 'en Google.'],
    label: 'Problema · Visibilidad local',
    metaTitle: 'Mi clínica no aparece en Google: por qué pasa y cómo arreglarlo',
    metaDescription:
      'Las cuatro causas por las que una clínica no sale en Google ni en el mapa, cómo comprobar cuál es la tuya en cinco minutos y qué cuesta arreglarlo.',
    respuesta:
      'Casi siempre es una de estas cuatro cosas: Google no tiene tu web indexada, tu ficha de Google está incompleta o sin reseñas, tu web mete todos los servicios en una sola página, o tu nombre, dirección y teléfono no coinciden de un sitio a otro. Las cuatro se comprueban gratis en cinco minutos.',
    sintomas: [
      'Buscas «fisioterapeuta en tu barrio» y salen tres clínicas en el mapa. La tuya no.',
      'Solo te encuentran si escriben el nombre exacto de la clínica.',
      'Tienes web desde hace años y casi todos los pacientes nuevos siguen llegando por el boca a boca.',
      'Una clínica que abrió después que tú sale por delante.',
    ],
    comprobar: [
      {
        title: 'Escribe site:tudominio.es en Google',
        text: 'Con tu dominio real y sin espacios. Si no sale ningún resultado, Google no tiene tu web y da igual lo bien hecha que esté. Si salen dos o tres páginas y tu web tiene veinte, el problema es el mismo a medias.',
      },
      {
        title: 'Busca el nombre de tu clínica y tu ciudad',
        text: 'Debería salir a la derecha una ficha con fotos, horario, teléfono y reseñas. Si no sale, o sale sin reseñas y sin fotos, ahí tienes la causa más probable: en las búsquedas locales el mapa aparece antes que cualquier web.',
      },
      {
        title: 'Busca un servicio concreto en incógnito',
        text: 'Por ejemplo «suelo pélvico» más tu ciudad. Apunta cuántas reseñas tienen las tres clínicas del mapa y mira si enlazan a una página dedicada solo a ese servicio. Esa es la vara de medir real, no la que diga una agencia.',
      },
      {
        title: 'Compara tus datos de contacto',
        text: 'Nombre, dirección y teléfono en la web, en la ficha de Google, en Instagram y en Doctoralia o el directorio que uses. Si hay un teléfono antiguo o una dirección escrita de dos maneras, Google duda de cuál es la buena.',
      },
    ],
    causas: [
      {
        title: 'La web no está indexada',
        text: 'Pasa más de lo que parece. En WordPress hay una casilla, «Disuadir a los motores de búsqueda de indexar este sitio», que se marca mientras se construye la web y a veces nadie desmarca al publicarla. También ocurre con webs que nunca se dieron de alta en Search Console.',
      },
      {
        title: 'La ficha de Google está a medio hacer',
        text: 'Categoría genérica, sin servicios, sin fotos del interior y con pocas reseñas o ninguna. Para una búsqueda con ciudad o «cerca de mí», la ficha pesa más que la web. Es la parte que más se descuida y la que antes da resultado.',
      },
      {
        title: 'Todos los servicios en una página',
        text: 'Una página titulada «Servicios» con una lista no puede competir por «punción seca en Murcia» contra una clínica que tiene una página entera sobre punción seca. Google enseña la página que mejor responde a cada búsqueda, y una lista no responde a ninguna.',
      },
      {
        title: 'Datos que no coinciden',
        text: 'Un cambio de local o de teléfono que se actualizó en la web y no en el resto. Cada dato contradictorio resta confianza en que la clínica esté donde dice estar.',
      },
      {
        title: 'Una búsqueda demasiado grande',
        text: 'Aparecer por «fisioterapia» a secas en una capital es cosa de años y de mucho presupuesto. Aparecer por tu especialidad en tu zona es alcanzable, y suele traer pacientes que ya saben lo que quieren.',
      },
    ],
    solucion: [
      {
        title: 'Primero, el diagnóstico',
        text: 'Miro la indexación en Search Console, la ficha de Google y la estructura de la web, y te digo cuál de las causas es la tuya. Si es una casilla mal marcada, te lo digo y lo arreglas tú en dos minutos.',
      },
      {
        title: 'La ficha de Google, completa',
        text: 'Categorías bien elegidas, servicios, fotos reales, horario, zona y un enlace corto para pedir reseñas a tus pacientes. Las reseñas tienen que ser de pacientes de verdad: ni las escribo ni las compro.',
      },
      {
        title: 'Una página por servicio',
        text: 'Cada tratamiento con su página, escrita con las palabras que usa el paciente y con los datos de la clínica marcados en el código para que Google los lea sin interpretarlos.',
      },
      {
        title: 'Medición para saber si funciona',
        text: 'Search Console y analítica configurados, para que dentro de tres meses puedas ver por qué búsquedas apareces y cuántas acaban en llamada, en vez de fiarte de una sensación.',
      },
    ],
    coste: [
      `Depende de la causa. Si la web es aprovechable, se arregla sobre lo que hay y se presupuesta tras verla. Si hay que rehacerla, una web nueva cuesta desde ${starter} € y con textos, SEO técnico y medición, ${growth} €; con una página por servicio se presupuesta a medida.`,
      'Los plazos, con franqueza: una web que no estaba indexada empieza a aparecer en días. Subir en el mapa lleva semanas o meses y depende sobre todo de tus reseñas. Nadie puede garantizarte el primer puesto, y quien lo prometa te está vendiendo otra cosa.',
    ],
    caso: {
      slug: 'fisioclinic',
      nombre: 'FisioClinic Murcia',
      text: 'Clínica de fisioterapia en Murcia. Su web se planteó con el SEO local dentro del código desde el primer día: datos de la clínica marcados para Google y páginas por servicio.',
    },
    faqs: [
      {
        question: '¿Cuánto tarda una clínica en aparecer en Google?',
        answer:
          'Si el problema era que la web no estaba indexada, días. Si se trata de aparecer en el mapa por un servicio y una zona, lo normal son de uno a tres meses para ver movimiento, y depende mucho de cuántas reseñas tengan las clínicas que ya salen. Las búsquedas muy generales en ciudades grandes pueden llevar más de un año.',
      },
      {
        question: '¿Necesito una web nueva para aparecer en Google?',
        answer:
          'No siempre. Si la web carga bien, se ve bien en el móvil y permite añadir páginas, lo habitual es arreglar la que hay. Solo compensa rehacerla cuando es tan lenta o tan rígida que cada cambio cuesta más que empezar de nuevo.',
      },
      {
        question: '¿Qué pesa más, la web o la ficha de Google?',
        answer:
          'Para búsquedas con ciudad, barrio o «cerca de mí», la ficha de Google y sus reseñas. La web decide lo que pasa después: que quien ha visto la ficha confíe y pida cita. Hacen falta las dos, pero si solo puedes empezar por una, empieza por la ficha.',
      },
      {
        question: '¿Puedo arreglarlo yo sin contratar a nadie?',
        answer:
          'Una buena parte, sí. Completar la ficha, pedir reseñas a tus pacientes y comprobar que la web está indexada no requiere conocimientos técnicos. Lo que suele necesitar a alguien es la estructura de la web, las páginas por servicio y los datos estructurados.',
      },
    ],
    whatsappMessage: 'Hola, mi clínica no aparece en Google y quiero saber por qué',
    servicio: { href: '/diseno-web-murcia/', label: 'Diseño web con SEO local' },
  },
  {
    slug: 'mi-web-tiene-visitas-pero-nadie-pide-cita',
    nombre: 'Mi web tiene visitas pero nadie pide cita',
    titleLines: ['Mi web tiene visitas', 'pero nadie pide cita.'],
    label: 'Problema · Conversión',
    metaTitle: 'Mi web tiene visitas pero no consigue pacientes: qué falla',
    metaDescription:
      'Por qué una web de clínica recibe visitas y no convierte en citas: las cinco causas habituales, cómo detectarlas tú mismo y cómo se corrigen.',
    respuesta:
      'Cuando una web recibe visitas y no genera citas, el fallo casi nunca es el diseño. Suele ser que pedir cita cuesta demasiado desde el móvil, que la web habla de la clínica y no del problema del paciente, o que sí hay contactos pero nadie los está midiendo.',
    sintomas: [
      'Analytics dice que entra gente, pero el teléfono suena igual que antes.',
      'Los pacientes te dicen que te encontraron «por Google», no por la web.',
      'Invertiste en una web bonita y no sabrías decir si ha traído un solo paciente.',
      'El formulario de contacto lleva meses sin recibir nada.',
    ],
    comprobar: [
      {
        title: 'Pide cita en tu propia web, desde el móvil',
        text: 'Cronométralo. Si tardas más de un minuto, o tienes que copiar el teléfono a mano, ya sabes dónde se pierden. La mayoría de visitas a la web de una clínica llegan desde un móvil.',
      },
      {
        title: 'Envíate el formulario',
        text: 'Rellénalo y comprueba que llega, y a qué buzón. Los formularios que dejan de enviar sin avisar son muy comunes: una actualización, un cambio de correo, y nadie se entera en meses.',
      },
      {
        title: 'Lee tu portada como un paciente',
        text: 'En los cinco primeros segundos tiene que quedar claro qué tratas, dónde estás y cómo se pide cita. Si lo primero que se lee es «bienvenidos» o el año de fundación, el paciente sigue buscando.',
      },
      {
        title: 'Pregunta qué se está midiendo',
        text: 'Si nadie puede decirte cuántos clics hubo este mes en el botón de llamar o en el de WhatsApp, no sabes si la web funciona. A lo mejor sí convierte y no lo ves.',
      },
    ],
    causas: [
      {
        title: 'Pedir cita cuesta demasiado',
        text: 'El teléfono no se puede pulsar, el botón de reserva está al final de la página o el formulario pide ocho campos. Cada paso de más se lleva a una parte de la gente, y esa gente no vuelve.',
      },
      {
        title: 'La web habla de ti, no del paciente',
        text: 'Técnicas, titulaciones y «trato personalizado». Quien llega tiene un dolor o una duda concreta y busca que alguien lo nombre con sus mismas palabras antes de explicarle nada.',
      },
      {
        title: 'No se ve a quién va a encontrar',
        text: 'Fotos de banco de imágenes, sin caras, sin la sala. En salud la decisión es de confianza, y una web sin personas reales la gasta en vez de ganarla.',
      },
      {
        title: 'Las visitas no son de pacientes',
        text: 'Tráfico de otras ciudades, de estudiantes o de gente buscando información general. Muchas visitas y pocas citas a veces significa que llega quien no puede ser paciente tuyo.',
      },
      {
        title: 'Hay contactos, pero no se cuentan',
        text: 'Llamadas y WhatsApp que salen de la web y nadie atribuye a la web. Sin medir esos clics, la web parece inútil aunque esté trabajando.',
      },
    ],
    solucion: [
      {
        title: 'Medir antes de opinar',
        text: 'Lo primero es registrar cada clic en llamar, en WhatsApp y cada envío de formulario. Con dos o tres semanas de datos se ve si el problema es de tráfico o de conversión, y deja de ser una discusión de gustos.',
      },
      {
        title: 'La cita, a un toque',
        text: 'Teléfono y WhatsApp pulsables y visibles en todo momento en el móvil, y un formulario con los campos justos.',
      },
      {
        title: 'Textos desde el motivo de consulta',
        text: 'Portada y páginas de servicio reescritas partiendo de lo que le pasa al paciente, con la técnica y la formación como prueba, no como titular.',
      },
      {
        title: 'Fotos tuyas',
        text: 'Equipo, sala y trato reales. Si estás en Murcia las hago yo; si no, te digo exactamente qué fotos pedirle a un fotógrafo de tu ciudad.',
      },
    ],
    coste: [
      `Si la web es sólida, se corrige sobre lo que hay y se presupuesta tras revisarla: medición, botones de contacto y textos son cambios, no una web nueva. Si la base no da más de sí, una web nueva pensada para captar citas cuesta desde ${starter} €, y ${growth} € con textos, medición y SEO técnico incluidos.`,
      'La medición se nota la primera semana, porque por fin ves los contactos. El efecto de los cambios de texto y de estructura se juzga con un mes de datos, no antes.',
    ],
    caso: {
      slug: 'fisioclinic',
      nombre: 'FisioClinic Murcia',
      text: 'Una portada pensada para situar al paciente en cinco segundos: qué se trata, dónde y cómo se pide cita.',
    },
    faqs: [
      {
        question: '¿Cuántas visitas necesita la web de una clínica para conseguir pacientes?',
        answer:
          'No hay una cifra, porque depende de quién llega. Cien visitas de tu ciudad buscando tu especialidad valen más que dos mil de todo el país leyendo un artículo general. Por eso lo primero es medir los contactos y de dónde vienen, no perseguir más tráfico.',
      },
      {
        question: '¿Es mejor un formulario, WhatsApp o un sistema de reservas?',
        answer:
          'El que tú vayas a atender rápido. WhatsApp y la llamada son los que menos fricción tienen para el paciente. Un sistema de reservas en línea funciona muy bien si la agenda está al día; si no lo está, genera citas que luego hay que mover. El formulario es el que peor convierte, pero conviene tenerlo para quien escribe fuera de horario.',
      },
      {
        question: '¿Tengo que cambiar toda la web?',
        answer:
          'Normalmente no. Lo que más mueve la aguja son tres cosas pequeñas: que la cita esté a un toque, que la portada nombre el problema del paciente y que se midan los contactos. Solo propongo rehacer la web cuando arreglarla cuesta más que empezar de nuevo.',
      },
      {
        question: '¿Cómo sé si mi web ya está midiendo los contactos?',
        answer:
          'Pregunta a quien la lleve cuántos clics en «llamar» y en WhatsApp hubo el mes pasado. Si no hay respuesta, no se está midiendo. Configurarlo es rápido y es lo primero que hago en cualquier web que reviso.',
      },
    ],
    whatsappMessage: 'Hola, mi web tiene visitas pero no me llegan citas. ¿Puedes echarle un vistazo?',
    servicio: { href: '/paginas-web-para-fisioterapeutas/', label: 'Webs para clínicas' },
  },
  {
    slug: 'me-han-hackeado-la-web',
    nombre: 'Me han hackeado la web',
    titleLines: ['Me han hackeado', 'la web.'],
    label: 'Problema · Urgente · WordPress',
    metaTitle: 'Me han hackeado la web de WordPress: qué hacer ahora, paso a paso',
    metaDescription:
      'Qué hacer en las primeras horas si han hackeado tu web en WordPress, en qué orden, qué no debes tocar y cuándo hay que avisar a la Agencia de Protección de Datos.',
    respuesta:
      'No borres nada todavía. Cambia las contraseñas del hosting y del correo desde otro dispositivo, avisa a tu proveedor de hosting y pon la web en mantenimiento. Después hay que encontrar por dónde entraron antes de restaurar una copia, porque si no, vuelven a entrar por el mismo sitio.',
    sintomas: [
      'Tu web redirige a páginas de apuestas, farmacia o contenido para adultos.',
      'Google muestra «Es posible que este sitio haya sido hackeado» o el navegador enseña una pantalla roja.',
      'Aparecen en Google páginas tuyas con texto en otro idioma que nunca escribiste.',
      'El hosting te ha suspendido la cuenta por enviar spam.',
    ],
    comprobar: [
      {
        title: 'Mira qué ve Google de tu web',
        text: 'Busca site:tudominio.es. Si aparecen páginas con títulos en japonés, de casinos o de medicamentos, la web está comprometida aunque a ti te cargue con normalidad: muchas infecciones solo se enseñan a quien llega desde Google.',
      },
      {
        title: 'Ábrela desde el móvil con datos',
        text: 'Sin wifi y en una ventana privada. Algunas redirecciones solo saltan en móviles o en la primera visita, y por eso el dueño de la web es el último en verlas.',
      },
      {
        title: 'Revisa los usuarios administradores',
        text: 'En WordPress, en Usuarios. Si hay un administrador que no reconoces, ya sabes que entraron con permisos completos.',
      },
      {
        title: 'Entra en Search Console',
        text: 'En el apartado «Problemas de seguridad», Google te dice si ha detectado contenido hackeado y en qué direcciones. Si nunca has dado de alta la web, este es el momento.',
      },
    ],
    causas: [
      {
        title: 'Un plugin o un tema sin actualizar',
        text: 'Es la entrada más habitual con diferencia. Los fallos de seguridad de los plugins se publican, y hay programas que recorren internet buscando webs que sigan con la versión vulnerable.',
      },
      {
        title: 'Contraseñas débiles o repetidas',
        text: 'La misma contraseña en WordPress, en el hosting y en el correo. Si se filtra una, caen las tres.',
      },
      {
        title: 'Plugins o temas de pago descargados gratis',
        text: 'Las copias «gratuitas» de plugins de pago suelen llevar la puerta trasera ya puesta. Es más frecuente de lo que nadie admite.',
      },
      {
        title: 'Un hosting compartido sin aislar',
        text: 'Varias webs en la misma cuenta: entran por la más abandonada y saltan a las demás. Limpiar solo la que da la cara no sirve.',
      },
      {
        title: 'Nadie estaba mirando',
        text: 'La mayoría de webs hackeadas llevaban semanas así cuando alguien lo notó. Sin mantenimiento no hay quien vea el aviso a tiempo.',
      },
    ],
    solucion: [
      {
        title: 'Contener',
        text: 'Web en mantenimiento, contraseñas y claves cambiadas, usuarios desconocidos fuera. Antes se guarda una copia de la web infectada tal cual, porque hace falta para saber qué pasó.',
      },
      {
        title: 'Encontrar la entrada',
        text: 'Se revisan archivos, base de datos, plugins y registros del servidor hasta dar con el punto por el que entraron. Restaurar sin este paso es volver a dejar la puerta abierta.',
      },
      {
        title: 'Limpiar o restaurar',
        text: 'Si hay una copia anterior a la infección y de confianza, se restaura y se actualiza todo. Si no, se limpia a mano: WordPress y plugins reinstalados desde su origen y la base de datos revisada.',
      },
      {
        title: 'Pedir la revisión a Google y vigilar',
        text: 'Se solicita en Search Console que retiren el aviso y se deja la web con actualizaciones, copias fuera del servidor y alguien que mire. Sin esto último, es cuestión de tiempo que se repita.',
      },
    ],
    coste: [
      'Se presupuesta tras ver la web, porque no cuesta lo mismo una redirección reciente con copia de seguridad que una infección de meses sin copias. Te digo el alcance y el precio antes de empezar, y la primera conversación es gratuita.',
      `Si la web era pequeña y llevaba años sin tocarse, a veces sale más a cuenta rehacerla sin plugins que limpiarla: las webs nuevas que hago no llevan WordPress, no tienen panel que atacar y cuestan desde ${starter} €. Te digo cuál de las dos opciones te compensa.`,
      'Un aviso si tu web recoge datos de pacientes en formularios: si esos datos han podido quedar expuestos, el RGPD obliga a valorar el riesgo y, cuando lo hay, a notificar la brecha a la Agencia Española de Protección de Datos en un plazo de 72 horas desde que la conoces. Consúltalo con tu delegado de protección de datos o tu asesor: yo te doy el informe técnico de lo ocurrido para que puedan decidir.',
    ],
    caso: {
      slug: 'obymed',
      nombre: 'Obymed',
      text: 'Clínicas con cinco sedes cuya web en WordPress se mantiene al día: actualizaciones comprobadas, copias y accesos revisados, que es lo que evita llegar a esta página.',
    },
    faqs: [
      {
        question: '¿Qué es lo primero que hay que hacer si hackean mi web?',
        answer:
          'Por este orden: no borrar nada, cambiar las contraseñas del hosting, del correo y de WordPress desde un dispositivo distinto, avisar al proveedor de hosting y poner la web en mantenimiento para que deje de enseñar el contenido malicioso a tus visitantes. Después, buscar por dónde entraron.',
      },
      {
        question: '¿Basta con restaurar una copia de seguridad?',
        answer:
          'Solo si la copia es anterior a la infección y además se cierra el punto de entrada. Restaurar una copia con el mismo plugin vulnerable deja la web exactamente igual de expuesta, y lo normal es que vuelvan a entrar en días.',
      },
      {
        question: '¿Tengo que avisar a mis pacientes o a la Agencia de Protección de Datos?',
        answer:
          'Depende de si ha habido acceso a datos personales. Si la web tiene formularios o un área con datos de pacientes y han podido verse afectados, el RGPD exige notificar la brecha a la AEPD en 72 horas cuando suponga un riesgo, y a los afectados si el riesgo es alto. Es una decisión jurídica: llévale el informe técnico a tu delegado de protección de datos.',
      },
      {
        question: '¿Cuánto tarda Google en quitar el aviso de sitio hackeado?',
        answer:
          'Una vez limpia la web y pedida la revisión en Search Console, suele resolverse en unos días. Las páginas falsas que Google hubiera indexado tardan algo más en desaparecer de los resultados.',
      },
      {
        question: '¿Cómo evito que vuelva a pasar?',
        answer:
          'Actualizaciones al día y comprobadas, pocos plugins y todos de origen legítimo, contraseñas distintas con doble factor, copias de seguridad fuera del servidor y alguien que revise la web cada mes. O una web sin WordPress, que no tiene panel ni plugins que atacar.',
      },
    ],
    whatsappMessage: 'Hola, creo que me han hackeado la web y necesito ayuda',
    servicio: { href: '/mantenimiento-wordpress/', label: 'Mantenimiento WordPress' },
  },
  {
    slug: 'mi-web-wordpress-va-lenta',
    nombre: 'Mi web en WordPress va lenta',
    titleLines: ['Mi web en WordPress', 'va lenta.'],
    label: 'Problema · Velocidad · WordPress',
    metaTitle: 'Mi web WordPress va lenta: causas reales y qué se puede arreglar',
    metaDescription:
      'Por qué tu web en WordPress tarda en cargar, cómo medirlo gratis en un minuto y qué se arregla sin rehacerla. Con criterio para saber cuándo sí compensa cambiarla.',
    respuesta:
      'Una web en WordPress va lenta casi siempre por lo mismo: imágenes sin optimizar, demasiados plugins, un constructor visual pesado y un hosting barato. Las tres primeras se arreglan sin rehacer la web. Antes de pagar nada, mídela gratis con PageSpeed Insights y mira el resultado de móvil.',
    sintomas: [
      'Abres tu web con datos móviles y cuentas hasta cinco antes de ver algo.',
      'El panel de WordPress tarda tanto que da pereza cambiar un texto.',
      'Pagas Google Ads y sospechas que la gente se va antes de que cargue.',
      'Te han dicho que la solución es un hosting más caro, y no ha cambiado nada.',
    ],
    comprobar: [
      {
        title: 'Pásala por PageSpeed Insights',
        text: 'Es de Google y es gratis: pagespeed.web.dev. Mira la pestaña de móvil, no la de ordenador. El dato que importa es el LCP, lo que tarda en verse el contenido principal: por debajo de 2,5 segundos está bien.',
      },
      {
        title: 'Mira cuánto pesan tus fotos',
        text: 'Guarda la imagen grande de tu portada y mira su tamaño. Si pasa de 500 KB, ya has encontrado una parte del problema. Es habitual encontrar fotos de 4 o 5 MB subidas tal cual salieron de la cámara.',
      },
      {
        title: 'Cuenta los plugins',
        text: 'En el panel, Plugins. Más de veinticinco activos suele indicar que hay varios haciendo lo mismo o que quedaron de pruebas antiguas. Cada uno añade código que el visitante tiene que descargar.',
      },
      {
        title: 'Prueba una página casi vacía',
        text: 'Si el aviso legal, que solo tiene texto, también tarda, el problema está en el servidor o en el tema. Si carga rápido, está en el contenido de las páginas pesadas.',
      },
    ],
    causas: [
      {
        title: 'Imágenes sin tratar',
        text: 'Es la causa número uno y la más barata de resolver: fotos enormes, en formatos antiguos y cargándose todas a la vez aunque estén al final de la página.',
      },
      {
        title: 'Plugins acumulados',
        text: 'Cada plugin carga sus scripts y estilos en todas las páginas, los use esa página o no. Con los años, una web acaba cargando el código de funciones que nadie recuerda haber pedido.',
      },
      {
        title: 'El constructor visual',
        text: 'Elementor, Divi y similares facilitan editar, y a cambio generan mucho más código del necesario. No hay que quitarlos, pero sí configurarlos y no anidar secciones sin fin.',
      },
      {
        title: 'Scripts de terceros',
        text: 'Chat, mapas, píxeles de publicidad, vídeos incrustados y widgets de reseñas. Cada uno llama a otro servidor antes de dejar terminar la carga.',
      },
      {
        title: 'Sin caché y con hosting justo',
        text: 'Sin caché, WordPress construye cada página desde cero para cada visitante. En un hosting compartido barato, eso se nota en cuanto coinciden unas pocas visitas.',
      },
    ],
    solucion: [
      {
        title: 'Medir y ordenar por impacto',
        text: 'Una revisión con datos de tu web, no una lista genérica: qué pesa, qué bloquea y qué da más mejora por menos trabajo.',
      },
      {
        title: 'Imágenes, caché y limpieza',
        text: 'Imágenes convertidas y redimensionadas, caché bien configurada, plugins duplicados fuera y scripts de terceros cargados solo donde hacen falta.',
      },
      {
        title: 'Comprobar que nada se rompe',
        text: 'Después de cada cambio se prueban formularios, reservas y medición. Acelerar una web rompiéndole el formulario de contacto no es una mejora.',
      },
      {
        title: 'Decirte cuándo no compensa',
        text: 'Si después de todo la web sigue lenta por cómo está construida, te lo digo con los números delante y te explico qué costaría rehacerla.',
      },
    ],
    coste: [
      'Optimizar una web que ya existe se presupuesta tras revisarla, porque depende de cuántas páginas tiene y de cómo está montada. La revisión inicial y la primera conversación son gratuitas.',
      `Como referencia para decidir: una web nueva hecha sin WordPress, en HTML estático, cuesta desde ${starter} € y su mantenimiento ${mantenimiento} € al mes. Carga rápido porque no hay base de datos ni plugins que ejecutar en cada visita. Pero si tu equipo edita la web a diario y le va bien WordPress, lo sensato suele ser optimizarla.`,
    ],
    caso: {
      slug: 'obymed',
      nombre: 'Obymed',
      text: 'Web en WordPress y Elementor de un grupo de clínicas, que se mantiene y se amplía sin rehacerla.',
    },
    faqs: [
      {
        question: '¿Cuánto debería tardar en cargar una web?',
        answer:
          'La referencia de Google es que el contenido principal se vea en menos de 2,5 segundos en un móvil corriente. Por encima de 4 segundos se considera una carga mala. Se mide gratis en PageSpeed Insights, mirando la pestaña de móvil.',
      },
      {
        question: '¿Un hosting mejor lo arregla?',
        answer:
          'Solo si el cuello de botella es el servidor. Si la portada carga doce megas de imágenes y cuarenta scripts, un servidor más caro los entrega un poco antes y la web sigue lenta. Primero se mide dónde se va el tiempo y después se decide.',
      },
      {
        question: '¿La velocidad afecta a mi posición en Google?',
        answer:
          'Sí, aunque menos que el contenido y las reseñas. Donde más se nota es en lo que no se ve: la gente que se va antes de que cargue y, si haces publicidad, el coste de cada clic, que sube cuando la página de destino es lenta.',
      },
      {
        question: '¿Tengo que dejar WordPress para que mi web vaya rápida?',
        answer:
          'No. Un WordPress bien montado y cuidado puede cargar bien. Dejarlo compensa cuando la web es sencilla, casi no se edita y el coste de mantener plugins supera a lo que aporta. Lo explico con cifras en el artículo que compara WordPress y Astro.',
      },
    ],
    whatsappMessage: 'Hola, mi web en WordPress va lenta. ¿Puedes revisarla?',
    servicio: { href: '/mantenimiento-wordpress/', label: 'Mantenimiento WordPress' },
  },
  {
    slug: 'quien-me-hizo-la-web-no-responde',
    nombre: 'Quien me hizo la web ya no responde',
    titleLines: ['Quien me hizo la web', 'ya no responde.'],
    label: 'Problema · Web heredada',
    metaTitle: 'Quien me hizo la web no responde: cómo recuperar dominio y accesos',
    metaDescription:
      'Qué hacer si tu informático o tu agencia ha desaparecido y no tienes las claves de tu web: qué accesos necesitas, cómo saber a nombre de quién está el dominio y cómo recuperarlo.',
    respuesta:
      'Necesitas tres cosas, por este orden de importancia: el dominio, el hosting y el usuario administrador de la web. Lo más urgente es saber a nombre de quién está registrado el dominio: si está al tuyo, todo lo demás se puede recuperar o rehacer. Si está al de quien te hizo la web, hay que resolver eso primero.',
    sintomas: [
      'Quieres cambiar un precio o un horario y no sabes a quién pedírselo.',
      'Te llega un aviso de renovación del dominio de una empresa que no conoces.',
      'No tienes ni una sola contraseña de tu propia web.',
      'La persona que la hizo cambió de trabajo, cerró o simplemente dejó de contestar.',
    ],
    comprobar: [
      {
        title: 'Mira a nombre de quién está el dominio',
        text: 'Para los .es, el registro oficial lo lleva Red.es y permite consultar el titular. Para los .com, cualquier buscador «whois» te dice al menos en qué empresa está registrado. Esa empresa es a la que tendrás que dirigirte.',
      },
      {
        title: 'Busca las facturas',
        text: 'Quién te cobra cada año el dominio y el hosting. Si te lo factura la agencia y no un proveedor directamente, las cuentas están a su nombre y tú eres un cliente suyo, no del proveedor.',
      },
      {
        title: 'Prueba a recuperar la contraseña',
        text: 'En tudominio.es/wp-admin, si es WordPress, pulsa «¿Has olvidado tu contraseña?» con tus correos habituales. A veces sí tenías un usuario y nadie te lo dijo.',
      },
      {
        title: 'Revisa quién gestiona el correo',
        text: 'Si tus cuentas @tuclinica.es dependen del mismo hosting, cualquier cambio mal hecho te deja sin correo. Hay que saberlo antes de mover nada.',
      },
    ],
    causas: [
      {
        title: 'Todo se contrató a nombre de la agencia',
        text: 'Es cómodo al principio: tú no te ocupas de nada. El día que la relación se acaba, descubres que el dominio, que es tu dirección en internet, legalmente no es tuyo.',
      },
      {
        title: 'Nunca hubo entrega de accesos',
        text: 'La web se dio por terminada sin un documento con las cuentas, las claves y a nombre de quién está cada cosa.',
      },
      {
        title: 'Dependía de una sola persona',
        text: 'Un autónomo que ha cambiado de actividad, o un empleado de la agencia que se marchó con el conocimiento en la cabeza.',
      },
      {
        title: 'El correo de registro ya no existe',
        text: 'Las cuentas se crearon con un correo antiguo al que nadie puede entrar, y todos los avisos de renovación van a parar ahí.',
      },
    ],
    solucion: [
      {
        title: 'Un mapa de lo que tienes',
        text: 'Dominio, hosting, web, correo, ficha de Google y analítica: quién es el titular de cada cosa y qué accesos existen. Con eso se sabe qué hay que recuperar y qué se puede dar por perdido sin drama.',
      },
      {
        title: 'Recuperar lo recuperable',
        text: 'Si el dominio está a tu nombre, se pide el acceso al registrador acreditando que eres el titular. Si está a nombre de un tercero, hace falta que lo ceda, y te preparo la petición por escrito. La ficha de Google se reclama por su propio procedimiento.',
      },
      {
        title: 'Poner la web a salvo',
        text: 'Copia completa en cuanto hay acceso, y traslado a cuentas que sean tuyas. Si no hay forma de entrar, la web se puede reconstruir a partir de lo que está publicado.',
      },
      {
        title: 'Entregártelo todo por escrito',
        text: 'Un documento con cada cuenta, a nombre de quién está y cómo se entra. Las cuentas van a tu nombre y con tu correo, no al mío, para que no vuelvas a estar en esta situación conmigo ni con nadie.',
      },
    ],
    coste: [
      'Depende de cuánto haya que recuperar, y se presupuesta tras la primera conversación, que es gratuita. En una llamada se suele poder decir qué tienes y qué no.',
      `Si lo que hay no se puede recuperar o no merece la pena, rehacer la web cuesta desde ${starter} €, y el mantenimiento posterior ${mantenimiento} € al mes sin permanencia. Si la web es un WordPress que funciona, lo razonable es hacerse cargo de él tal como está.`,
      'El caso difícil es el dominio a nombre de otra persona que no colabora. Si eres el titular, el registrador te atiende; si no lo eres, depende de su buena voluntad o de una reclamación. Te digo desde el principio en cuál de los dos casos estás.',
    ],
    caso: {
      slug: 'obymed',
      nombre: 'Obymed',
      text: 'Una web en WordPress que ya existía y de la que me hice cargo empezando por entender qué había antes de tocar nada.',
    },
    faqs: [
      {
        question: '¿Cómo sé a nombre de quién está mi dominio?',
        answer:
          'En los dominios .es, el registro lo gestiona Red.es y ofrece una consulta pública del titular. En los .com y otros, una consulta «whois» indica el registrador, aunque el titular suele aparecer oculto por privacidad: en ese caso hay que preguntarle al registrador acreditando quién eres.',
      },
      {
        question: 'El dominio está a nombre de mi antigua agencia. ¿Puedo recuperarlo?',
        answer:
          'Hace falta que la agencia tramite el cambio de titular a tu favor. Lo habitual es que accedan cuando se pide por escrito y con claridad. Si se niegan, existen vías de reclamación, pero son lentas; en ese caso a veces es más práctico registrar un dominio nuevo y redirigir lo que se pueda.',
      },
      {
        question: '¿Se puede recuperar una web sin tener ninguna clave?',
        answer:
          'El contenido sí: textos e imágenes publicados se pueden copiar y reconstruir en una web nueva. Lo que no se puede es entrar al panel de la web antigua sin acceso al hosting o al correo de un administrador.',
      },
      {
        question: '¿Qué accesos debería tener siempre como dueño de una web?',
        answer:
          'El dominio a tu nombre y con tu correo, la cuenta de hosting, un usuario administrador de la web, la propiedad de la ficha de Google y la de Analytics y Search Console. Quien te lleve la web puede tener acceso a todo, pero como invitado, no como dueño.',
      },
    ],
    whatsappMessage: 'Hola, quien me hizo la web ya no responde y no tengo los accesos',
    servicio: { href: '/mantenimiento-wordpress/', label: 'Hacerse cargo de una web heredada' },
  },
  {
    slug: 'pago-anuncios-y-no-llegan-pacientes',
    nombre: 'Pago anuncios y no llegan pacientes',
    titleLines: ['Pago anuncios y', 'no llegan pacientes.'],
    label: 'Problema · Publicidad · Landing',
    metaTitle: 'Pago Google Ads y no llegan pacientes: dónde se pierde el dinero',
    metaDescription:
      'Por qué las campañas de una clínica gastan sin traer citas: la página de destino, la medición y el consentimiento de cookies. Cómo comprobarlo y cómo se arregla.',
    respuesta:
      'Cuando una campaña gasta y no trae citas, el problema suele estar después del clic, no en el anuncio: el clic llega a la portada en vez de a una página sobre lo que se anunciaba, esa página carga lenta en el móvil, o las conversiones no se miden y la plataforma no sabe a quién enseñar los anuncios.',
    sintomas: [
      'El panel enseña clics todos los días y la agenda está igual.',
      'No sabrías decir qué campaña ha traído un paciente.',
      'Todos los anuncios llevan a la página de inicio.',
      'Desde que pusiste el banner de cookies, los datos no cuadran.',
    ],
    comprobar: [
      {
        title: 'Haz clic en tu propio anuncio',
        text: 'Desde el móvil. Lo que aparece tiene que hablar exactamente de lo que prometía el anuncio y tener la forma de pedir cita a la vista. Si aterrizas en la portada general, estás pagando para que la gente se busque la vida.',
      },
      {
        title: 'Mira la columna de conversiones',
        text: 'En Google Ads. Si está a cero, o si cuenta como conversión cualquier visita, la campaña trabaja a ciegas: no puede aprender qué clics acaban siendo pacientes.',
      },
      {
        title: 'Rechaza las cookies y pide cita',
        text: 'Si después de rechazar el banner ningún dato llega a la plataforma, falta el modo de consentimiento. Google lo exige desde marzo de 2024 para campañas dirigidas a Europa.',
      },
      {
        title: 'Revisa los términos de búsqueda',
        text: 'El informe muestra lo que la gente escribió de verdad antes de hacer clic. Si abundan «gratis», «curso», «oposiciones» u otras ciudades, se está pagando por visitas que nunca serán pacientes.',
      },
    ],
    causas: [
      {
        title: 'El anuncio promete una cosa y la página enseña otra',
        text: 'Se anuncia un tratamiento y el clic llega a una portada que habla de toda la clínica. Quien venía con una idea concreta tiene que volver a buscarla, y no lo hace.',
      },
      {
        title: 'La página de destino es lenta',
        text: 'El clic se cobra en el momento de pulsar, cargue o no la página. Cada segundo de espera en el móvil es gente que ya has pagado y que se va.',
      },
      {
        title: 'No se miden las conversiones',
        text: 'Sin llamadas, WhatsApp y formularios registrados como conversión, ni tú puedes saber qué funciona ni la plataforma puede optimizar.',
      },
      {
        title: 'El consentimiento está mal configurado',
        text: 'Un banner de cookies que bloquea todo sin el modo de consentimiento deja las campañas sin datos, y uno que no bloquea nada incumple la norma. Hay que hacerlo bien, no elegir entre uno y otro.',
      },
      {
        title: 'Publicidad sanitaria',
        text: 'Las plataformas limitan lo que se puede anunciar en salud, y la normativa española también. Anuncios rechazados o cuentas restringidas suelen venir de ahí, no de un fallo técnico.',
      },
    ],
    solucion: [
      {
        title: 'Una landing por campaña',
        text: 'Una página por tratamiento o por oferta, que repite la promesa del anuncio, responde a las dudas habituales y deja la cita a un toque. En tu WordPress o como página independiente.',
      },
      {
        title: 'Que cargue rápido',
        text: 'Páginas ligeras, pensadas para el móvil, que es donde ocurre casi toda la publicidad de una clínica.',
      },
      {
        title: 'Medición y consentimiento en orden',
        text: 'Conversiones bien definidas, etiquetas en su sitio y banner de cookies con el modo de consentimiento, para que los datos lleguen dentro de lo que permite la norma.',
      },
      {
        title: 'Hasta dónde llego',
        text: 'Hago la parte de después del clic: páginas, medición y consentimiento, y reviso con quien te lleve las campañas que todo casa. La gestión diaria de las pujas no es mi servicio, y prefiero decírtelo aquí.',
      },
    ],
    coste: [
      `Una landing de campaña cuesta ${starter} €, y ${growth} € con textos, medición y píxel configurados y página de gracias. Si la landing va dentro de un WordPress que ya tienes, o son varias, se presupuesta a medida.`,
      'Ordenar la medición y el consentimiento de una web existente se presupuesta tras revisarla. El plazo habitual de una landing es de dos a cuatro semanas, y depende sobre todo de lo rápido que llegue el material.',
    ],
    caso: {
      slug: 'obymed',
      nombre: 'Obymed',
      text: 'Landings de campaña construidas dentro de su WordPress, con la medición y el consentimiento puestos en orden.',
    },
    faqs: [
      {
        question: '¿Por qué mis anuncios tienen clics pero no consigo pacientes?',
        answer:
          'Porque el clic solo demuestra interés; la cita se decide en la página a la que llega. Las tres causas más comunes son que esa página no habla de lo que se anunciaba, que tarda en cargar en el móvil y que pedir cita exige demasiados pasos.',
      },
      {
        question: '¿Es mejor enviar los anuncios a la portada o a una landing?',
        answer:
          'A una landing, casi siempre. La portada tiene que servir a todo el mundo; una landing sirve a quien ha hecho clic en un anuncio concreto. Repite la promesa, resuelve las dudas de ese tratamiento y no ofrece otras salidas.',
      },
      {
        question: '¿Qué es el modo de consentimiento y por qué me afecta?',
        answer:
          'Es la forma en que tu web le comunica a Google si el visitante ha aceptado o no las cookies. Desde marzo de 2024 Google lo exige para medir conversiones y crear audiencias con usuarios de Europa. Sin él, las campañas pierden datos y rinden peor aunque el anuncio sea bueno.',
      },
      {
        question: '¿Lleváis también la gestión de las campañas?',
        answer:
          'No. Hago las páginas de destino, la medición y el consentimiento, y reviso que encajen con la campaña. La gestión diaria de Google Ads o Meta la lleva tu equipo o tu agencia de publicidad, con quien trabajo sin problema.',
      },
    ],
    whatsappMessage: 'Hola, pago anuncios y no me llegan pacientes. ¿Puedes revisar mi página de destino?',
    servicio: { href: '/mantenimiento-wordpress/', label: 'Landings y medición' },
  },
  {
    slug: 'mi-clinica-no-sale-en-chatgpt',
    nombre: 'Mi clínica no sale en ChatGPT',
    titleLines: ['Mi clínica no sale', 'en ChatGPT.'],
    label: 'Problema · Asistentes de IA',
    metaTitle: 'Mi clínica no sale en ChatGPT: cómo deciden las IA a quién recomendar',
    metaDescription:
      'Por qué ChatGPT, Gemini o Perplexity recomiendan a otras clínicas y no a la tuya, cómo comprobar qué saben de ti y qué se puede hacer, sin promesas imposibles.',
    respuesta:
      'Un asistente de IA recomienda lo que puede leer y contrastar. Si tu web no dice con claridad qué tratas, dónde y a qué precio, y si nadie más en internet lo confirma con reseñas, directorios o menciones, no tiene de dónde sacar tu nombre. No hay truco: hay que ser fácil de leer y fácil de verificar.',
    sintomas: [
      'Preguntas a ChatGPT por clínicas de tu especialidad en tu ciudad y no apareces.',
      'Cuando le preguntas por tu clínica, se inventa datos o dice que no la conoce.',
      'Un paciente te ha dicho que encontró a otra clínica «preguntándole a la IA».',
      'Alguien te ha ofrecido «posicionarte en ChatGPT» con garantía.',
    ],
    comprobar: [
      {
        title: 'Pregúntale como lo haría un paciente',
        text: 'Sin decir tu nombre: «busco un fisioterapeuta de suelo pélvico en Murcia, ¿a quién me recomiendas?». Hazlo en ChatGPT, Gemini y Perplexity, con la búsqueda web activada. Apunta a quién nombran y qué fuentes citan.',
      },
      {
        title: 'Mira de dónde saca la información',
        text: 'Las respuestas con búsqueda enseñan sus fuentes. Suelen ser fichas de Google, directorios médicos y artículos de «las mejores clínicas de». Esas son las páginas donde tienes que estar, más que en ningún sitio secreto.',
      },
      {
        title: 'Pregúntale por tu clínica',
        text: 'Con nombre y ciudad. Si acierta servicios y dirección, te lee bien. Si se equivoca, casi siempre es porque tu web no lo dice en texto: lo dice en una imagen, en un PDF o no lo dice.',
      },
      {
        title: 'Comprueba que tu web no los bloquea',
        text: 'Abre tudominio.es/robots.txt. Si aparece «Disallow» junto a GPTBot, ClaudeBot o PerplexityBot, tu web está pidiendo a esos asistentes que no la lean. Algunos plugins de seguridad lo activan solos.',
      },
    ],
    causas: [
      {
        title: 'La web no se puede leer',
        text: 'Servicios en imágenes, precios en un PDF, textos que solo aparecen tras cargar scripts. Una persona lo ve; un asistente, que lee el texto de la página, se queda con la mitad.',
      },
      {
        title: 'Dice poco y nada concreto',
        text: '«Trato personalizado y profesionales cualificados» no responde a ninguna pregunta. Un asistente busca frases que pueda citar: qué tratas, para quién, cuánto dura, cuánto cuesta, dónde estás.',
      },
      {
        title: 'Nadie más lo confirma',
        text: 'Pocas reseñas, sin ficha en directorios del sector, sin menciones en otros sitios. Lo que una web dice de sí misma pesa poco; lo que coinciden en decir varias fuentes, mucho.',
      },
      {
        title: 'Datos contradictorios',
        text: 'Dos direcciones, un nombre comercial y otro fiscal mezclados, un teléfono antiguo en un directorio. Ante la duda, el asistente recomienda a otro.',
      },
      {
        title: 'No está en los buscadores de los que beben',
        text: 'Los asistentes se apoyan en buscadores para encontrar páginas, y no solo en Google: Bing pesa mucho más aquí que entre las personas. Una web que nunca se dio de alta en Bing parte con desventaja.',
      },
    ],
    solucion: [
      {
        title: 'Una web que se lee entera',
        text: 'Todo el contenido en texto y en el propio código de la página, sin depender de scripts. Es como construyo las webs por defecto, y es también lo que las hace rápidas.',
      },
      {
        title: 'Respuestas en vez de eslóganes',
        text: 'Una página por servicio con las preguntas reales de los pacientes contestadas en dos o tres frases, precios cuando se pueden dar, y los datos de la clínica marcados en el código.',
      },
      {
        title: 'Coherencia fuera de la web',
        text: 'Ficha de Google, directorios y perfiles con los mismos datos, enlazados entre sí, y alta en Search Console y en Bing. Las reseñas las consigues tú con tus pacientes; yo te dejo el enlace y el método.',
      },
      {
        title: 'Sin garantías, porque no existen',
        text: 'Nadie controla lo que responde un asistente, y cambia de una semana a otra. Lo que se puede hacer es quitar los motivos por los que hoy no te nombra. Quien venda un puesto garantizado en ChatGPT está vendiendo algo que no tiene.',
      },
    ],
    coste: [
      `En una web nueva va incluido, porque es la forma en que las construyo: desde ${starter} €, y ${growth} € con textos y SEO técnico. Con una página por servicio se presupuesta a medida.`,
      'Sobre una web que ya existe se presupuesta tras revisarla: a veces basta con pasar a texto lo que está en imágenes y desbloquear los rastreadores, y a veces la web no deja hacerlo. Los cambios tardan semanas en reflejarse, y nunca de forma idéntica en todos los asistentes.',
    ],
    faqs: [
      {
        question: '¿Cómo decide ChatGPT qué clínica recomendar?',
        answer:
          'Cuando busca en la web, lee las páginas que encuentra para esa consulta y resume lo que coinciden en decir. Tienden a salir las clínicas con una web clara sobre ese servicio y esa zona, con reseñas y presentes en directorios y listados. Cuando no busca, responde con lo que aprendió en su entrenamiento, donde solo están los negocios con mucha presencia en internet.',
      },
      {
        question: '¿Se puede pagar por salir en ChatGPT?',
        answer:
          'No hay forma de comprar una recomendación dentro de la respuesta. Lo que se puede trabajar son las fuentes de las que el asistente saca la información: tu web, tu ficha de Google, los directorios y las reseñas.',
      },
      {
        question: '¿Sirve de algo el archivo llms.txt?',
        answer:
          'Es un resumen de tu negocio en texto plano pensado para asistentes de IA. Cuesta poco y ayuda a que te describan bien cuando ya te han encontrado, pero no hace que te encuentren. Pesa mucho más que la web sea legible y que otras fuentes confirmen lo que dices.',
      },
      {
        question: '¿Es distinto del posicionamiento en Google?',
        answer:
          'Se parece mucho. Casi todo lo que ayuda en Google ayuda aquí: contenido claro, datos estructurados, reseñas, coherencia. La diferencia es que los asistentes citan frases concretas, así que premian las respuestas directas, y que consultan también buscadores como Bing.',
      },
    ],
    whatsappMessage: 'Hola, quiero que mi clínica aparezca cuando preguntan a ChatGPT. ¿Qué habría que hacer?',
    servicio: { href: '/paginas-web-para-fisioterapeutas/', label: 'Webs para clínicas' },
  },
];

export const getProblema = (slug: string) => PROBLEMAS.find((p) => p.slug === slug);
