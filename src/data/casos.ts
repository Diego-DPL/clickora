/**
 * Casos de estudio.
 *
 * Nota importante: aquí NO hay métricas de resultados (visitas, leads,
 * conversiones). No se inventan. Cuando tengas los datos reales de analítica de
 * cada proyecto —y permiso del cliente para publicarlos— añádelos en `metricas`
 * y se pintarán automáticamente: un caso con números reales convence mucho más
 * que cualquier texto, y es de lo que más citan los buscadores y los LLMs.
 */

import type { ImageMetadata } from 'astro';
import renderFmgModular from '../assets/portfolio/render_fmgmodular.webp';
import renderObymed from '../assets/portfolio/render_obymed.webp';
import renderFisioclinic from '../assets/portfolio/render_fisioclinic.webp';
import videoFisioclinic from '../assets/portfolio/video_fisioclinic.jpg';
import renderZypace from '../assets/portfolio/render_zypace.webp';
import renderRaiz from '../assets/portfolio/render_raiz.webp';
import renderDiegodpl from '../assets/portfolio/render_diegodpl.webp';

export interface Caso {
  slug: string;
  title: string;
  label: string;
  /** Frase de portada. */
  intro: string;
  /** Para el <title> y la meta description. */
  metaTitle: string;
  metaDescription: string;
  /** Importada desde src/assets para que Astro genere los tamaños y el srcset. */
  image: ImageMetadata;
  /** Sin `url`, el caso no enseña el botón «Visitar»: para proyectos que ya no están en línea. */
  url?: string;
  urlLabel?: string;
  /** Aviso corto bajo la ficha cuando el proyecto no está activo. */
  estado?: string;
  ficha: { key: string; value: string }[];
  reto: string[];
  solucion: { title: string; text: string }[];
  cierre: string[];
  /** Opcional: métricas reales cuando las tengas. */
  metricas?: { value: string; label: string }[];
  /**
   * Opcional: una pieza de vídeo hecha para el mismo cliente. El archivo va
   * en public/video/ (H.264, con sonido) y la portada en src/assets/portfolio/.
   */
  video?: {
    title: string;
    text: string[];
    src: string;
    poster: ImageMetadata;
    posterAlt: string;
    /** Duración en segundos y fecha ISO, para el schema de vídeo. */
    seconds: number;
    date: string;
  };
}

export const CASOS: Caso[] = [
  {
    slug: 'fmg-modular',
    title: 'FMG Modular',
    label: 'Web completa · Catálogo · Multidioma · Construcción',
    intro:
      'La web nueva de un fabricante de casas modulares, hecha entera de principio a fin: sustituye a una tienda de Shopify y convierte el catálogo de viviendas en la pieza que más se recuerda de la visita.',
    metaTitle: 'Caso: FMG Modular — web y catálogo de casas modulares | Clickora',
    metaDescription:
      'Diseño y desarrollo completo de fmg-modular.com: catálogo de viviendas a pantalla completa, web en tres idiomas, blog, landing de campaña y migración desde Shopify sin perder enlaces.',
    image: renderFmgModular,
    url: 'https://fmg-modular.com',
    urlLabel: 'fmg-modular.com',
    ficha: [
      { key: 'Cliente', value: 'FMG Modular' },
      { key: 'Sector', value: 'Construcción · Casas modulares' },
      { key: 'Tipo', value: 'Web corporativa con catálogo de viviendas' },
      { key: 'Idiomas', value: 'Español · Inglés · Francés' },
      { key: 'Stack', value: 'Astro · Tailwind v4' },
      { key: 'En línea', value: 'Desde octubre de 2026' },
      { key: 'Rol', value: 'Diseño, desarrollo, migración y medición' },
    ],
    reto: [
      'Una casa no se compra como un producto de tienda online. La web anterior de FMG Modular estaba montada sobre Shopify, una plataforma pensada para añadir al carrito, y eso se notaba: las viviendas aparecían como fichas de producto en una rejilla, cuando lo que alguien necesita antes de pedir un presupuesto es imaginarse viviendo dentro.',
      'El encargo era completo: diseño, desarrollo, textos en tres idiomas, blog, formularios y cambio de dominio. Y con una condición que no se ve pero pesa: no perder por el camino lo que la web antigua ya tenía ganado en Google.',
    ],
    solucion: [
      {
        title: 'Un catálogo que se recorre, no una rejilla',
        text: 'Es la parte de la que más orgullosos estamos. Cada vivienda ocupa la pantalla entera con su fotografía; al bajar, la siguiente sube y se apila sobre la anterior, que se encoge ligeramente y queda debajo, como quien pasa láminas de un libro de arquitectura. Un índice lateral marca por qué modelo vas, y el nombre, los metros, la distribución y el precio de partida están siempre a la vista. Sin filtros ni miniaturas: las casas se ven una a una, a tamaño grande, que es como se decide una casa.',
      },
      {
        title: 'De Shopify a una web propia y estática',
        text: 'La web nueva está construida con Astro y se sirve como HTML estático: abre al instante, no depende de plantillas ni de aplicaciones de terceros y no paga comisión de plataforma por algo que nunca fue una tienda. Cada modelo sale de un único archivo de datos, así que añadir una vivienda o cambiar un precio no obliga a tocar el diseño.',
      },
      {
        title: 'Migración sin perder el camino andado',
        text: 'Las direcciones antiguas de Shopify se redirigen una a una a su página equivalente, y los demás dominios de la empresa apuntan al principal. Quien llega desde un enlace viejo o desde un resultado antiguo de Google aterriza donde debe, no en un error.',
      },
      {
        title: 'Tres idiomas desde la base',
        text: 'Español, inglés y francés con la misma estructura y las etiquetas que le dicen a Google qué versión enseñar en cada país. No es una traducción automática pegada encima: los textos de cada idioma viven en el proyecto y se revisan como el resto.',
      },
      {
        title: 'Formularios conectados al trabajo real',
        text: 'Las solicitudes de presupuesto no acaban en un buzón de correo que alguien revisa cuando puede: entran directamente en el sistema de gestión de la empresa, con el modelo por el que se pregunta. La landing de campaña y los formularios de anuncios siguen el mismo camino.',
      },
      {
        title: 'Blog y landing de campaña',
        text: 'Un blog para responder las dudas que tiene todo el que se plantea una casa modular, y una landing específica para las campañas de publicidad, con un solo objetivo y sin menú que distraiga.',
      },
    ],
    cierre: [
      'La web está en producción desde octubre de 2026 y se sigue ampliando. Es el proyecto que mejor enseña qué significa encargar una web completa: no solo el diseño, también la migración, los idiomas, la medición y la conexión con la forma de trabajar de la empresa.',
      'Si vendes algo que se elige con los ojos —viviendas, reformas, cocinas, vehículos— la forma de enseñar el catálogo es media venta. De eso va este caso.',
    ],
  },
  {
    slug: 'fisioclinic',
    title: 'FisioClinic Murcia',
    label: 'Web · SEO local · Vídeo · Redes · Salud',
    intro:
      'Rehacer de cero la web de una clínica de fisioterapia de Murcia para que la primera visita acabe reservando cita, y para que Google la encuentre cuando alguien del barrio busca un fisio.',
    metaTitle: 'Caso: FisioClinic Murcia — web para clínica de fisioterapia | Clickora',
    metaDescription:
      'Cómo se rehízo la web de FisioClinic Murcia con Astro e islas de React: carrusel de portada, SEO local y una estructura orientada a la reserva de cita.',
    image: renderFisioclinic,
    url: 'https://fisioclinicmurcia.com',
    urlLabel: 'fisioclinicmurcia.com',
    ficha: [
      { key: 'Cliente', value: 'FisioClinic Murcia' },
      { key: 'Sector', value: 'Salud · Fisioterapia' },
      { key: 'Zona', value: 'Murcia' },
      { key: 'Tipo', value: 'Web de clínica con enfoque de conversión' },
      { key: 'Stack', value: 'Astro 5 · Islas de React · Tailwind v4' },
    ],
    reto: [
      'Una clínica de fisioterapia compite en un radio de pocos kilómetros. No necesita tráfico de toda España: necesita salir cuando alguien de su zona busca ayuda para un dolor concreto, y que esa visita se convierta en una primera cita.',
      'El punto de partida era una web que presentaba la clínica correctamente, pero que no estaba construida para eso: la reserva no era el eje, y la estructura no le daba a Google señales claras de qué servicios se ofrecían ni dónde.',
    ],
    solucion: [
      {
        title: 'Astro con islas de React',
        text: 'La web se sirve como HTML estático, así que carga prácticamente al instante, y solo las partes que necesitan interacción —el carrusel de portada, el menú— cargan JavaScript. Es la diferencia entre una web que abre al momento con datos móviles y una que hace esperar tres segundos a alguien que está buscando con dolor.',
      },
      {
        title: 'Portada que sitúa en cinco segundos',
        text: 'Carrusel de imágenes reales de la clínica, con el servicio y la vía de contacto siempre visibles. Nada de imágenes de banco: en salud, ver la sala y al profesional real es parte de la decisión.',
      },
      {
        title: 'SEO local desde el código',
        text: 'Datos de la clínica marcados con Schema.org —dirección, horarios, teléfono, servicios—, jerarquía de encabezados limpia y contenido organizado por servicio, para que el buscador pueda relacionar la clínica con las búsquedas de su zona.',
      },
      {
        title: 'Animaciones que guían, no que distraen',
        text: 'Revelado progresivo al hacer scroll, al estilo de las webs de estudio de diseño, pero puesto al servicio del recorrido: cada bloque aparece cuando toca y termina llevando al mismo sitio, la reserva.',
      },
    ],
    video: {
      title: 'La comida de Navidad de la clínica, en un minuto',
      text: [
        'La relación con FisioClinic no se quedó en la web. En noviembre de 2026 se grabó la comida de Navidad del equipo: una pieza de un minuto, cámara en mano, que va del coche a la mesa y de la mesa a la pista.',
        'Es el tipo de vídeo que una clínica puede usar en sus redes y de puertas adentro: enseña al equipo tal como es, que en salud es media decisión de a quién le confías la espalda. Dirección, rodaje y edición de Diego DPL.',
      ],
      src: '/video/fisioclinic-comida-navidad.mp4',
      poster: videoFisioclinic,
      posterAlt: 'Una mano sostiene una foto instantánea del equipo de FisioClinic durante la comida de Navidad',
      seconds: 64,
      date: '2026-11-29',
    },
    cierre: [
      'El proyecto está en producción y se sigue trabajando sobre él: quedan pendientes las fichas de servicio individuales, el bloque de preguntas frecuentes con datos estructurados y la incorporación de reseñas reales de Google.',
      'Y la relación ha ido a más: después de la web y del vídeo, desde finales de 2026 también se llevan las redes sociales de la clínica. Mismo criterio, otro canal: contenido real del equipo y de la sala, no plantillas.',
      'Es un buen ejemplo de cómo se plantea aquí una web de salud: primero la conversión y la velocidad, después el acabado visual. Nunca al revés.',
    ],
  },
  {
    slug: 'obymed',
    title: 'Obymed',
    label: 'Mantenimiento WordPress · Landings · Salud',
    intro:
      'Un grupo de clínicas con cinco sedes y una web en WordPress que ya funcionaba. Aquí el trabajo no es rehacer nada: es mantenerla al día, tenerla bien medida y construir las landings nuevas que piden sus campañas.',
    metaTitle: 'Caso: Obymed — mantenimiento WordPress y landings para clínicas | Clickora',
    metaDescription:
      'Mantenimiento web continuo y creación de landings para Obymed, clínicas de tratamiento de la obesidad con cinco sedes. WordPress y Elementor, sin rehacer lo que ya funciona.',
    image: renderObymed,
    url: 'https://www.obymed.es',
    urlLabel: 'obymed.es',
    ficha: [
      { key: 'Cliente', value: 'Obymed' },
      { key: 'Sector', value: 'Salud · Tratamiento de la obesidad' },
      { key: 'Sedes', value: 'Sevilla · Málaga · Huelva · Jerez · Las Palmas' },
      { key: 'Tipo', value: 'Mantenimiento web y landings de campaña' },
      { key: 'Stack', value: 'WordPress · Elementor' },
      { key: 'Relación', value: 'Continua, desde septiembre de 2026' },
    ],
    reto: [
      'No todos los proyectos empiezan de cero, ni deben. Obymed tenía una web en WordPress con años de contenido, varias sedes y campañas de publicidad en marcha. Tirarla para hacer otra habría sido caro, lento y arriesgado para un negocio que recibe pacientes cada día a través de ella.',
      'Lo que necesitaba era otra cosa: alguien que se hiciera cargo de la web tal como está, que la mantuviera sana y que pudiera sacar páginas nuevas al ritmo que las piden las campañas, sin depender de terceros para cada cambio.',
    ],
    solucion: [
      {
        title: 'Primero, entender qué hay',
        text: 'Antes de tocar nada se hizo una revisión completa: estructura, formularios, medición, rendimiento y accesos. Con una web heredada, el primer trabajo es saber exactamente qué tienes entre manos y ordenar por dónde empezar.',
      },
      {
        title: 'Mantenimiento que no se nota',
        text: 'Actualizaciones, copias de seguridad, seguridad y revisión periódica. El buen mantenimiento es el que el cliente no percibe: la web simplemente sigue funcionando y las incidencias se resuelven antes de que lleguen al paciente.',
      },
      {
        title: 'Landings nuevas para las campañas',
        text: 'Cada campaña necesita su página: un solo tratamiento, una sola sede o una sola promoción, con el formulario a mano y sin nada que distraiga. Se construyen dentro del mismo WordPress, con el aspecto de la marca, para que el equipo de la clínica pueda seguir editándolas.',
      },
      {
        title: 'Medición y consentimiento en orden',
        text: 'Analítica, etiquetas de publicidad y banner de cookies trabajando juntos y conforme a lo que exige Google para campañas en Europa. Sin una medición fiable, nadie sabe qué anuncio trae pacientes y cuál solo gasta.',
      },
    ],
    cierre: [
      'Es una relación continua, no un proyecto con fecha de entrega. Por eso este caso no tiene un «antes y después» vistoso: su resultado es que una web con mucho tráfico diario sigue en pie, medida y creciendo en páginas.',
      'Si ya tienes una web en WordPress y lo que te falta es alguien que la cuide y la haga avanzar, no hace falta empezar de nuevo. También se trabaja así.',
    ],
  },
  {
    slug: 'diegodpl',
    title: 'Diego DPL',
    label: 'Marca personal · Dirección de arte · Proyecto propio',
    intro:
      'La web de una marca personal: un director y creador que rueda piezas de deporte y marca. Un proyecto propio, y el que más lejos ha llevado la parte de dirección de arte.',
    metaTitle: 'Caso: diegodpl.com — web de marca personal | Clickora',
    metaDescription:
      'Diseño y desarrollo de diegodpl.com, la web de marca personal de Diego DPL: estética documental analógica, narrativa por capítulos y tipografía como elemento principal.',
    image: renderDiegodpl,
    url: 'https://diegodpl.com',
    urlLabel: 'diegodpl.com',
    ficha: [
      { key: 'Proyecto', value: 'Diego DPL' },
      { key: 'Sector', value: 'Marca personal · Creación de contenido' },
      { key: 'Tipo', value: 'Portafolio y narrativa de marca' },
      { key: 'Stack', value: 'Astro · Tailwind' },
      { key: 'Rol', value: 'Dirección de arte, diseño y desarrollo' },
    ],
    reto: [
      'Una marca personal no vende un servicio con una lista de características: vende una forma de ver las cosas. El reto no era técnico, era encontrar un tono y sostenerlo en toda la web sin caer en el porfolio genérico de creativo.',
      'El material de partida son fotografía y vídeo de running y viajes con estética documental analógica. La web tenía que estar al servicio de ese material, no competir con él.',
    ],
    solucion: [
      {
        title: 'Estructura de capítulos, no de secciones',
        text: 'La navegación va numerada —el camino, el trabajo, sobre mí, marcas, diario— y se lee como un índice. Convierte el recorrido en una narración en lugar de en un menú, que es exactamente lo que diferencia una marca personal de un currículum.',
      },
      {
        title: 'La tipografía como imagen',
        text: 'Serif de alto contraste a tamaño enorme sobre fondo casi negro. Con poco material visual disponible en cada momento, la tipografía sostiene sola la personalidad de la página.',
      },
      {
        title: 'Paleta reducida al mínimo',
        text: 'Negro cálido, hueso y un dorado tenue como único acento. Menos color significa que la fotografía es lo único que aporta saturación, que es justo lo que se buscaba.',
      },
      {
        title: 'Detalles que sitúan',
        text: 'Coordenadas geográficas en la cabecera, marcas de encuadre, la nota «Super 8 · sin retoque». Pequeñas señales que refuerzan la idea documental sin necesidad de explicarla.',
      },
    ],
    cierre: [
      'Es un proyecto propio, no un encargo de cliente, y por eso está aquí con esa etiqueta: sirve para enseñar hasta dónde llega la dirección de arte cuando no hay que negociar cada decisión, no para presumir de cartera.',
      'Si tu proyecto necesita una identidad con criterio y no solo una web que funcione, este es el registro del que hablamos.',
    ],
  },
  {
    slug: 'raiz',
    title: 'Raíz',
    label: 'Diseño web · Identidad · Proyecto sensible',
    intro:
      'Un espacio digital de memoria para familias que han pasado por un duelo perinatal. El encargo más delicado posible: una web donde el diseño no puede llamar la atención sobre sí mismo.',
    metaTitle: 'Caso: Raíz — espacio digital de memoria y duelo perinatal | Clickora',
    metaDescription:
      'Diseño y desarrollo de Raíz, un espacio de testimonios sobre duelo perinatal. Un caso donde la contención visual y el tono importaban más que cualquier efecto.',
    image: renderRaiz,
    url: 'https://raiz-b7d0a.web.app',
    urlLabel: 'raiz-b7d0a.web.app',
    ficha: [
      { key: 'Proyecto', value: 'Raíz' },
      { key: 'Sector', value: 'Social · Acompañamiento en el duelo' },
      { key: 'Tipo', value: 'Espacio de testimonios' },
      { key: 'Stack', value: 'Firebase · Diseño e identidad visual' },
      { key: 'Rol', value: 'Identidad, diseño y desarrollo' },
    ],
    reto: [
      'Raíz recoge testimonios de familias que han perdido un bebé durante el embarazo o el parto. Todo lo que normalmente se considera buen diseño de conversión —urgencia, contraste alto, llamadas a la acción insistentes— aquí es exactamente lo que no se debe hacer.',
      'El reto era construir un lugar donde alguien en el peor momento de su vida pudiera leer y compartir sin sentirse un usuario dentro de un embudo.',
    ],
    solucion: [
      {
        title: 'Identidad contenida',
        text: 'Paleta suave, tipografía amable y muchísimo aire. La decisión de diseño más importante fue de resta: quitar todo lo que pudiera leerse como marketing.',
      },
      {
        title: 'Ritmo de lectura pausado',
        text: 'Los testimonios se presentan con espacio y sin elementos que compitan por la atención. Nada de ventanas emergentes, banners ni sugerencias de "contenido relacionado".',
      },
      {
        title: 'Compartir sin exponerse',
        text: 'El proceso de enviar un testimonio se diseñó para que la persona controle en todo momento cuánto cuenta y con qué nombre, sin campos obligatorios innecesarios.',
      },
      {
        title: 'Firebase de base',
        text: 'Alojamiento y base de datos con las reglas de acceso ajustadas al contenido: material sensible que exige cuidado también en la parte que no se ve.',
      },
    ],
    cierre: [
      'Raíz es el proyecto que mejor explica cómo se entiende aquí el diseño: no se trata de aplicar siempre el mismo recetario de conversión, sino de entender qué necesita la persona que va a estar al otro lado.',
      'Una landing de ventas y un espacio de duelo se diseñan con criterios opuestos. Saber cuándo toca cada uno es el trabajo.',
    ],
  },
  {
    slug: 'zypace',
    title: 'Zypace',
    label: 'Aplicación web · IA · Running · Proyecto propio',
    intro:
      'Un entrenador personal de running que se conecta a tu cuenta de Strava, analiza tus carreras reales y genera planes de entrenamiento adaptados a tu nivel.',
    metaTitle: 'Caso: Zypace — app de entrenamiento con IA y Strava | Clickora',
    metaDescription:
      'Desarrollo de Zypace, una aplicación web que analiza tus entrenamientos de Strava con IA y genera planes de running personalizados. Proyecto propio, hoy en pausa.',
    image: renderZypace,
    estado: 'Proyecto propio, en pausa desde 2026. La aplicación no está en línea ahora mismo; el caso se mantiene por lo que enseña de desarrollo de producto.',
    ficha: [
      { key: 'Proyecto', value: 'Zypace' },
      { key: 'Sector', value: 'Deporte · Producto digital' },
      { key: 'Tipo', value: 'Aplicación web con IA' },
      { key: 'Stack', value: 'React 19 · Firebase · OpenAI · API de Strava' },
      { key: 'Estado', value: 'En pausa' },
      { key: 'Rol', value: 'Producto y desarrollo completo' },
    ],
    reto: [
      'Los planes de entrenamiento genéricos fallan por lo mismo: no saben nada de ti. Están calculados sobre un corredor medio que no existe, y no se enteran de que esta semana has dormido mal, has corrido de más o llevas tres días sin salir.',
      'La idea de Zypace era usar lo que un corredor ya está generando sin esfuerzo —su historial de Strava— para construir un plan que se ajuste a la realidad en lugar de a una tabla.',
    ],
    solucion: [
      {
        title: 'Conexión con Strava',
        text: 'Autenticación con la API de Strava e importación del historial de actividades: ritmos, distancias, desniveles y frecuencia. El corredor no rellena ningún formulario de nivel: sus datos ya cuentan la verdad.',
      },
      {
        title: 'Análisis con IA',
        text: 'Los entrenamientos se procesan y se envían al modelo con el contexto necesario para que genere un plan coherente con la carga real de las últimas semanas, no con una plantilla de "principiante / intermedio / avanzado".',
      },
      {
        title: 'Firebase como columna vertebral',
        text: 'Autenticación, base de datos y reglas de seguridad por usuario. Cada usuario solo puede ver sus propios datos, que en una aplicación que maneja información de actividad física y salud no es un detalle menor.',
      },
      {
        title: 'React 19 en el frontend',
        text: 'Interfaz de aplicación real: paneles con la evolución del corredor, plan de la semana y detalle de cada sesión, pensada para consultarse desde el móvil justo antes de salir a correr.',
      },
    ],
    cierre: [
      'Zypace es un proyecto propio y ahora mismo está en pausa: no hay versión pública que visitar. Sigue aquí porque es el mejor ejemplo de hasta dónde llega el desarrollo aquí: no es solo maquetar una web bonita, es construir producto con autenticación, base de datos, integraciones con APIs externas e IA aplicada a un problema concreto.',
      'Si tu proyecto no es una landing sino una aplicación, este es el tipo de trabajo del que hablamos.',
    ],
  },
];
