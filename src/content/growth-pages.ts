import type { Lang } from "@/lib/site";

export interface Section {
  h: string;
  p?: string[];
  list?: string[];
  table?: string[][];
}
export interface Copy {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  work?: string;
  sections: Section[];
  faq: [string, string][];
}
export interface GrowthPage {
  id: string;
  kind: "service" | "article" | "tool";
  need: string;
  work?: { slug: string; name: string; url: string };
  en: Copy;
  es: Copy;
}

const colbs = { slug: "colbs", name: "COLBS Estudio Legal", url: "https://colbs.cr" };
const chamo = { slug: "chamo", name: "Chamo Gourmet", url: "https://chamogourmetcr.com" };
const benefits = { slug: "benefits", name: "Benefits", url: "https://benefits.lat" };
const alegatto = { slug: "alegatto", name: "Alegatto", url: "https://alegatto.com" };
const clenivax = { slug: "clenivax", name: "Clenivax", url: "https://clenivax.com" };
const compre = { slug: "compreenchina", name: "Compre en China", url: "https://compreenchinaig.com" };

export const PAGES: GrowthPage[] = [
  {
    id: "law", kind: "service", need: "website", work: colbs,
    en: {
      slug: "law-firm-website-design", nav: "Law firm websites",
      title: "Law Firm Website Design | Codecraftt",
      description: "Custom websites for law firms and lawyers: clear practice pages, simple contact and technical SEO. From $1,500 USD, live in 2–4 weeks.",
      h1: "Law firm websites that earn the first call",
      sub: "People choose a lawyer when they are worried. Your website has to answer their question, show who you are and make contact easy.",
      work: "A law firm in San José. We designed the whole site around its brand, from the first screen to the client testimonials.",
      sections: [
        { h: "What a client needs to see", p: ["Most visitors arrive with one problem and little time. They want to know if you handle it, if they can trust you and what happens next."], list: ["One page per practice area, in words a client would use", "Real lawyers, with photos, experience and languages", "A short form and WhatsApp on every page", "What the first consultation involves"] },
        { h: "What we build", list: ["Structure and copy for each practice area", "A custom design, never a template", "Technical SEO: titles, structured data, sitemap and fast pages", "English and Spanish versions if your clients need both", "30 days of support after launch"] },
        { h: "We know the legal field", p: ["Besides law firm websites, we designed and built Alegatto, an AI legal research platform for lawyers in Costa Rica. You will not have to explain the basics of your work to us.", "Advertising rules for lawyers change by country and state. You approve every word before launch so the site follows the rules of your bar."] },
      ],
      faq: [
        ["How much does a law firm website cost?", "Custom websites start at $1,500 USD. The final price depends on the number of practice areas, languages and integrations. You get a fixed quote before we start."],
        ["How long does it take?", "Most websites launch in 2 to 4 weeks. The usual delay is waiting for photos and lawyer bios, so we ask for those first."],
        ["Do you work with firms outside Costa Rica?", "Yes. We work remotely in English and Spanish, with video calls and written updates."],
      ],
    },
    es: {
      slug: "diseno-web-para-abogados", nav: "Webs para abogados",
      title: "Diseño web para abogados y bufetes | Codecraftt",
      description: "Sitios web a medida para bufetes y abogados: áreas de práctica claras, contacto simple y SEO técnico. Desde $1,500 USD, en 2 a 4 semanas.",
      h1: "Sitios web para abogados que consiguen la primera llamada",
      sub: "La gente busca abogado cuando está preocupada. Tu sitio tiene que responder su duda, mostrar quién eres y hacer fácil el contacto.",
      work: "Un bufete en San José. Diseñamos todo el sitio alrededor de su marca, desde la primera pantalla hasta los testimonios.",
      sections: [
        { h: "Lo que un cliente necesita ver", p: ["Casi todos llegan con un problema y poco tiempo. Quieren saber si lo atiendes, si pueden confiar en ti y qué pasa después."], list: ["Una página por área de práctica, con las palabras que usaría un cliente", "Abogados reales, con fotos, experiencia e idiomas", "Un formulario corto y WhatsApp en cada página", "Qué incluye la primera consulta"] },
        { h: "Lo que construimos", list: ["Estructura y textos para cada área de práctica", "Un diseño a medida, nunca una plantilla", "SEO técnico: títulos, datos estructurados, sitemap y páginas rápidas", "Versiones en español e inglés si tus clientes las necesitan", "30 días de soporte después del lanzamiento"] },
        { h: "Conocemos el sector legal", p: ["Además de sitios para bufetes, diseñamos y construimos Alegatto, una plataforma de investigación legal con IA para abogados en Costa Rica. No tendrás que explicarnos lo básico de tu trabajo.", "Las reglas de publicidad para abogados cambian según el país. Apruebas cada texto antes de publicar para que el sitio cumpla con las de tu colegio."] },
      ],
      faq: [
        ["¿Cuánto cuesta un sitio web para abogados?", "Los sitios a medida empiezan en $1,500 USD. El precio final depende de las áreas de práctica, los idiomas y las integraciones. Recibes una cotización fija antes de empezar."],
        ["¿Cuánto tarda?", "La mayoría se lanza en 2 a 4 semanas. Lo que más suele atrasar son las fotos y biografías, así que las pedimos primero."],
        ["¿Trabajan con bufetes fuera de Costa Rica?", "Sí. Trabajamos en remoto, en español e inglés, con videollamadas y avances por escrito."],
      ],
    },
  },
  {
    id: "redesign", kind: "service", need: "redesign", work: clenivax,
    en: {
      slug: "website-redesign", nav: "Website redesign",
      title: "Website Redesign Services | Codecraftt",
      description: "Redesign your website without losing the Google traffic you already have. Audit, new design, redirects and launch in 2–4 weeks.",
      h1: "Redesign your website without starting from zero",
      sub: "Keep what already works, fix what turns people away and protect the pages Google already knows.",
      work: "Surgical skin preparation products, presented so a medical buyer can understand them quickly.",
      sections: [
        { h: "Signs it is time", list: ["It looks fine on a laptop and broken on a phone", "You avoid sending people the link", "People visit but nobody writes", "Changing one sentence means calling someone", "It describes what your business was three years ago"] },
        { h: "How we protect your SEO", p: ["A redesign can lose traffic when addresses change and nobody redirects them. We start with a list of your current pages, keep the useful ones and point every old address to its new one.", "After launch we send the new sitemap to Google and check for errors."] },
        { h: "What happens, step by step", list: ["We review your current site and tell you what to keep", "You approve the structure before we design", "We design, write and build", "We test on phones and computers, then launch", "You get 30 days of support"] },
      ],
      faq: [
        ["Will I lose my Google rankings?", "Rankings can move after any redesign and nobody can promise otherwise. Redirects, equal or better content and a clean launch reduce the risk a lot."],
        ["Can you keep my domain and email?", "Yes. Your domain stays yours, and we leave your email settings alone."],
        ["How much does a redesign cost?", "Websites start at $1,500 USD. The quote is fixed and depends on how many pages you need."],
      ],
    },
    es: {
      slug: "rediseno-de-paginas-web", nav: "Rediseño web",
      title: "Rediseño de páginas web | Codecraftt",
      description: "Rediseña tu página web sin perder las visitas que ya recibes de Google. Revisión, diseño nuevo, redirecciones y lanzamiento en 2 a 4 semanas.",
      h1: "Rediseña tu página web sin empezar de cero",
      sub: "Conserva lo que ya funciona, corrige lo que aleja a la gente y protege las páginas que Google ya conoce.",
      work: "Productos para preparar la piel antes de cirugía, explicados para que un comprador médico los entienda rápido.",
      sections: [
        { h: "Señales de que ya es hora", list: ["Se ve bien en la computadora y mal en el teléfono", "Evitas mandar el enlace", "Entra gente, pero nadie escribe", "Para cambiar una frase tienes que llamar a alguien", "Describe lo que tu negocio era hace tres años"] },
        { h: "Cómo protegemos tu SEO", p: ["Un rediseño puede perder visitas cuando cambian las direcciones y nadie las redirige. Empezamos con una lista de tus páginas actuales, conservamos las útiles y dirigimos cada dirección vieja a la nueva.", "Después del lanzamiento enviamos el sitemap nuevo a Google y revisamos si hay errores."] },
        { h: "Qué pasa, paso a paso", list: ["Revisamos tu sitio y te decimos qué conservar", "Apruebas la estructura antes del diseño", "Diseñamos, escribimos y construimos", "Probamos en teléfonos y computadoras, y lanzamos", "Tienes 30 días de soporte"] },
      ],
      faq: [
        ["¿Voy a perder mi posición en Google?", "Las posiciones pueden moverse después de cualquier rediseño y nadie puede prometer lo contrario. Las redirecciones, un contenido igual o mejor y un lanzamiento limpio reducen mucho el riesgo."],
        ["¿Puedo conservar mi dominio y mi correo?", "Sí. El dominio sigue siendo tuyo y no tocamos la configuración del correo."],
        ["¿Cuánto cuesta un rediseño?", "Los sitios empiezan en $1,500 USD. La cotización es fija y depende de cuántas páginas necesitas."],
      ],
    },
  },
  {
    id: "shop", kind: "service", need: "ecommerce", work: chamo,
    en: {
      slug: "ecommerce-website-design", nav: "Online stores",
      title: "Ecommerce Website Design | Codecraftt",
      description: "Online stores designed around how your customers buy: clear products, quick checkout and orders by card or WhatsApp. Fixed quote.",
      h1: "Online stores that make buying easy",
      sub: "Whether people pay by card or order by WhatsApp, the path from product to order should be short.",
      work: "A Venezuelan gourmet kitchen. Customers choose what they want and send the order by WhatsApp.",
      sections: [
        { h: "Choose the right kind of store", table: [["If you...", "A good fit"], ["Sell a few products and talk to every customer", "Catalog with WhatsApp orders"], ["Want card payments and stock control", "Shopify"], ["Have special prices, rules or systems", "Custom store"]] },
        { h: "What makes people finish an order", list: ["Photos that show size and detail", "Shipping cost and time before checkout", "Few steps and no forced account", "A visible way to ask a question", "Pages that load fast on mobile data"] },
        { h: "What we take care of", p: ["We plan the categories, design the store, connect payments and shipping, and load your first products. We also show your team how to manage orders.", "Payment options depend on your country, so we check which providers you can use before we quote."] },
      ],
      faq: [
        ["How much does an online store cost?", "It depends on the number of products, payments and integrations. Custom websites start at $1,500 USD, and you get a fixed quote before we start."],
        ["Can customers order by WhatsApp?", "Yes. It works well for food, custom products and local delivery, where people like to confirm details."],
        ["Can I add products myself?", "Yes. We set up the store so you can manage products and prices, and we show you how."],
      ],
    },
    es: {
      slug: "diseno-de-tiendas-en-linea", nav: "Tiendas en línea",
      title: "Diseño de tiendas en línea | Codecraftt",
      description: "Tiendas en línea pensadas para cómo compran tus clientes: productos claros, pago rápido y pedidos con tarjeta o por WhatsApp. Cotización fija.",
      h1: "Tiendas en línea donde comprar es fácil",
      sub: "Paguen con tarjeta o pidan por WhatsApp, el camino del producto al pedido debe ser corto.",
      work: "Una cocina gourmet venezolana. Los clientes eligen lo que quieren y mandan el pedido por WhatsApp.",
      sections: [
        { h: "Elige el tipo de tienda correcto", table: [["Si tú...", "Te conviene"], ["Vendes pocos productos y hablas con cada cliente", "Catálogo con pedidos por WhatsApp"], ["Quieres pagos con tarjeta y control de inventario", "Shopify"], ["Tienes precios, reglas o sistemas especiales", "Tienda a medida"]] },
        { h: "Qué ayuda a terminar un pedido", list: ["Fotos que muestran tamaño y detalle", "Costo y tiempo de envío antes de pagar", "Pocos pasos y sin obligar a crear cuenta", "Una forma visible de preguntar", "Páginas que cargan rápido con datos móviles"] },
        { h: "De qué nos encargamos", p: ["Ordenamos las categorías, diseñamos la tienda, conectamos pagos y envíos, y cargamos tus primeros productos. También enseñamos a tu equipo a manejar los pedidos.", "Las opciones de pago dependen de tu país, así que revisamos qué proveedores puedes usar antes de cotizar."] },
      ],
      faq: [
        ["¿Cuánto cuesta una tienda en línea?", "Depende de los productos, los pagos y las integraciones. Los sitios a medida empiezan en $1,500 USD y recibes una cotización fija antes de empezar."],
        ["¿Pueden pedir por WhatsApp?", "Sí. Funciona bien para comida, productos personalizados y entregas locales, donde la gente quiere confirmar detalles."],
        ["¿Puedo agregar productos yo mismo?", "Sí. Dejamos la tienda lista para que manejes productos y precios, y te enseñamos cómo."],
      ],
    },
  },
  {
    id: "crm", kind: "service", need: "software", work: benefits,
    en: {
      slug: "custom-crm-development", nav: "Custom CRM & ERP",
      title: "Custom CRM and ERP Development | Codecraftt",
      description: "CRMs, ERPs and client portals built around the way your team works. We start with one process, launch it and grow from there.",
      h1: "A CRM built around how your team works",
      sub: "If your team fills in the CRM and then keeps the real data in a spreadsheet, the software is the problem.",
      work: "A loyalty and rewards platform for businesses that we designed and built.",
      sections: [
        { h: "When custom makes sense", p: ["Ready-made tools are the right choice for many companies, and we will tell you if one fits. Custom software is worth it in these cases:"], list: ["Your process does not fit the standard fields and stages", "You pay for several tools and copy data between them", "Clients need their own access to see orders, cases or documents", "Per-user fees grow faster than your team"] },
        { h: "What we can build", list: ["Sales pipeline, follow-ups and quotes", "Orders, inventory and purchasing", "Client portals with files and status", "Dashboards for the numbers you check every week", "Connections with email, WhatsApp, payments and accounting"] },
        { h: "We start small", p: ["First we map one process and agree on what the first version includes. Your team uses it, and what they learn decides the next step. This way you do not pay for features nobody opens."] },
      ],
      faq: [
        ["How much does a custom CRM cost?", "It depends on the users, screens and integrations. We quote by scope after a discovery call, with the first version priced separately."],
        ["Can you move our data from spreadsheets?", "Yes. We clean it, import it and check it with you before your team switches."],
        ["Who owns the software?", "Ownership, hosting and access are written in the contract before we start, so there are no surprises."],
      ],
    },
    es: {
      slug: "desarrollo-de-crm-a-medida", nav: "CRM y ERP a medida",
      title: "Desarrollo de CRM y ERP a medida | Codecraftt",
      description: "CRM, ERP y portales de clientes hechos según cómo trabaja tu equipo. Empezamos con un proceso, lo lanzamos y crecemos desde ahí.",
      h1: "Un CRM hecho según cómo trabaja tu equipo",
      sub: "Si tu equipo llena el CRM y guarda los datos reales en una hoja de cálculo, el problema es el software.",
      work: "Una plataforma de lealtad y recompensas para empresas que diseñamos y construimos.",
      sections: [
        { h: "Cuándo conviene algo a medida", p: ["Una herramienta ya hecha es lo correcto para muchas empresas, y te lo diremos si es tu caso. El software a medida vale la pena cuando:"], list: ["Tu proceso no cabe en los campos y etapas estándar", "Pagas varias herramientas y copias datos entre ellas", "Tus clientes necesitan entrar a ver pedidos, casos o documentos", "El cobro por usuario crece más rápido que tu equipo"] },
        { h: "Lo que podemos construir", list: ["Ventas, seguimientos y cotizaciones", "Pedidos, inventario y compras", "Portales de clientes con archivos y estado", "Paneles con los números que revisas cada semana", "Conexiones con correo, WhatsApp, pagos y contabilidad"] },
        { h: "Empezamos pequeño", p: ["Primero dibujamos un proceso y acordamos qué incluye la primera versión. Tu equipo la usa, y lo que aprende decide el siguiente paso. Así no pagas por funciones que nadie abre."] },
      ],
      faq: [
        ["¿Cuánto cuesta un CRM a medida?", "Depende de los usuarios, las pantallas y las integraciones. Cotizamos según el alcance después de una llamada, con la primera versión por separado."],
        ["¿Pueden pasar nuestros datos desde hojas de cálculo?", "Sí. Los limpiamos, los importamos y los revisamos contigo antes de que tu equipo cambie."],
        ["¿De quién es el software?", "La propiedad, el alojamiento y los accesos quedan por escrito en el contrato antes de empezar, para que no haya sorpresas."],
      ],
    },
  },
  {
    id: "automation", kind: "service", need: "automation", work: alegatto,
    en: {
      slug: "business-automation", nav: "Automations",
      title: "Business Automation Services | Codecraftt",
      description: "Connect your forms, email, WhatsApp, spreadsheets and payments so repetitive work runs on its own. Start with one task.",
      h1: "Give your team back the hours lost to copy and paste",
      sub: "We connect the tools you already use so leads, reminders, invoices and reports move on their own.",
      work: "An AI legal research platform for lawyers. We designed and built it, so we know how to put AI to work on real tasks.",
      sections: [
        { h: "Good tasks to automate first", table: [["Today", "Automated"], ["You copy each web form into a spreadsheet", "The lead appears in your CRM and you get a WhatsApp message"], ["You remember to follow up", "A reminder goes out if nobody replied"], ["You build the same report every Monday", "It arrives in your inbox"], ["You check who has not paid", "Clients get a polite reminder"]] },
        { h: "How to choose the first one", p: ["Pick a task that happens often, follows clear rules and annoys everyone. Avoid starting with one that needs judgment or changes every week.", "We calculate the time it takes today, so you can decide if the automation is worth its price."] },
        { h: "A person stays in control", p: ["Automations fail when a tool changes or data arrives incomplete. Ours send an alert when something goes wrong, and important messages can wait for your approval before they go out."] },
      ],
      faq: [
        ["Which tools can you connect?", "Most tools with an API: email, WhatsApp Business, Google Sheets, CRMs, payment providers and accounting software. We confirm yours before quoting."],
        ["How much does it cost?", "It depends on the tools and steps involved. We quote by scope, and you can start with a single task."],
        ["Do we need AI?", "Often not. Clear rules are cheaper and more predictable. We suggest AI when there is free text to read, classify or draft."],
      ],
    },
    es: {
      slug: "automatizacion-de-procesos", nav: "Automatizaciones",
      title: "Automatización de procesos para empresas | Codecraftt",
      description: "Conecta formularios, correo, WhatsApp, hojas de cálculo y pagos para que el trabajo repetitivo se haga solo. Empieza con una tarea.",
      h1: "Recupera las horas que tu equipo pierde copiando y pegando",
      sub: "Conectamos las herramientas que ya usas para que contactos, recordatorios, facturas y reportes avancen solos.",
      work: "Una plataforma de investigación legal con IA para abogados. La diseñamos y construimos, así que sabemos usar IA en tareas reales.",
      sections: [
        { h: "Buenas tareas para empezar", table: [["Hoy", "Automatizado"], ["Copias cada formulario a una hoja de cálculo", "El contacto aparece en tu CRM y te llega un WhatsApp"], ["Te acuerdas de dar seguimiento", "Sale un recordatorio si nadie respondió"], ["Haces el mismo reporte cada lunes", "Llega a tu correo"], ["Revisas quién no ha pagado", "El cliente recibe un recordatorio amable"]] },
        { h: "Cómo elegir la primera", p: ["Elige una tarea que ocurra seguido, tenga reglas claras y moleste a todos. Evita empezar por una que requiera criterio o cambie cada semana.", "Calculamos el tiempo que toma hoy, para que decidas si la automatización vale lo que cuesta."] },
        { h: "Una persona mantiene el control", p: ["Las automatizaciones fallan cuando cambia una herramienta o llegan datos incompletos. Las nuestras avisan si algo sale mal, y los mensajes importantes pueden esperar tu aprobación antes de salir."] },
      ],
      faq: [
        ["¿Qué herramientas pueden conectar?", "Casi todas las que tienen API: correo, WhatsApp Business, Google Sheets, CRM, pagos y contabilidad. Confirmamos las tuyas antes de cotizar."],
        ["¿Cuánto cuesta?", "Depende de las herramientas y los pasos. Cotizamos según el alcance y puedes empezar con una sola tarea."],
        ["¿Necesitamos IA?", "Muchas veces no. Las reglas claras son más baratas y predecibles. Sugerimos IA cuando hay texto libre que leer, clasificar o redactar."],
      ],
    },
  },
  {
    id: "remote", kind: "service", need: "website", work: compre,
    en: {
      slug: "remote-web-design-studio", nav: "Working remotely",
      title: "Remote Web Design Studio for Companies Worldwide | Codecraftt",
      description: "Hire a web design and development studio in Costa Rica from anywhere. English and Spanish, fixed quotes and written updates.",
      h1: "Your web design studio, wherever you are",
      sub: "We are in Costa Rica and work online with companies in other countries, in English and Spanish.",
      work: "A logistics company for importing from China, Colombia and Panama. A business that works across borders, like its website.",
      sections: [
        { h: "How we work from a distance", list: ["A video call of 30 to 60 minutes to understand the project", "A written scope with a fixed price", "Links where you see the design and comment on it", "Written updates, so you do not depend on meetings", "Launch, a short training call and 30 days of support"] },
        { h: "Time zones", p: ["Costa Rica is on UTC−6 all year, without daylight saving."], table: [["You are in", "Hours in common"], ["United States and Canada", "Most of the working day"], ["Latin America", "Most of the working day"], ["UK and Europe", "Your afternoon"], ["Asia and Australia", "Few, so we work by written updates"]] },
        { h: "Before you hire any studio abroad", p: ["Use this list with us and with anyone else you are comparing:"], list: ["Open live websites they built, not only images", "Ask who will do the work and who will answer you", "Get the scope, price and dates in writing", "Keep the domain and hosting in your name", "Ask what happens after launch"] },
      ],
      faq: [
        ["Which currency do you quote in?", "US dollars. We agree on the payment method and schedule in writing before starting."],
        ["Which languages do you work in?", "English and Spanish, for the project and for the website. For other languages, you provide the translation and we build the site for it."],
        ["Will I speak with the person doing the work?", "Yes. Codecraftt is led by Manuel Portuguez, designer and developer with more than 10 years of experience."],
      ],
    },
    es: {
      slug: "estudio-de-diseno-web-remoto", nav: "Trabajo remoto",
      title: "Estudio de diseño web remoto para todo el mundo | Codecraftt",
      description: "Contrata desde cualquier país un estudio de diseño y desarrollo web en Costa Rica. Español e inglés, cotización fija y avances por escrito.",
      h1: "Tu estudio de diseño web, estés donde estés",
      sub: "Estamos en Costa Rica y trabajamos en línea con empresas de otros países, en español e inglés.",
      work: "Una empresa de logística para importar desde China, Colombia y Panamá. Un negocio sin fronteras, como su sitio.",
      sections: [
        { h: "Cómo trabajamos a distancia", list: ["Una videollamada de 30 a 60 minutos para entender el proyecto", "Un alcance por escrito con precio fijo", "Enlaces donde ves el diseño y lo comentas", "Avances por escrito, para no depender de reuniones", "Lanzamiento, una capacitación corta y 30 días de soporte"] },
        { h: "Zonas horarias", p: ["Costa Rica está en UTC−6 todo el año, sin horario de verano."], table: [["Estás en", "Horas en común"], ["Estados Unidos y Canadá", "Casi toda la jornada"], ["Latinoamérica", "Casi toda la jornada"], ["España y Europa", "Tu tarde"], ["Asia y Australia", "Pocas, así que trabajamos con avances por escrito"]] },
        { h: "Antes de contratar un estudio en otro país", p: ["Usa esta lista con nosotros y con cualquier otro que estés comparando:"], list: ["Abre sitios reales que hayan hecho, no solo imágenes", "Pregunta quién hará el trabajo y quién te responderá", "Pide alcance, precio y fechas por escrito", "Mantén el dominio y el alojamiento a tu nombre", "Pregunta qué pasa después del lanzamiento"] },
      ],
      faq: [
        ["¿En qué moneda cotizan?", "En dólares estadounidenses. Acordamos la forma y las fechas de pago por escrito antes de empezar."],
        ["¿En qué idiomas trabajan?", "Español e inglés, para el proyecto y para el sitio. En otros idiomas, tú das la traducción y nosotros preparamos el sitio."],
        ["¿Voy a hablar con quien hace el trabajo?", "Sí. Codecraftt lo dirige Manuel Portuguez, diseñador y desarrollador con más de 10 años de experiencia."],
      ],
    },
  },
  {
    id: "cost", kind: "article", need: "website",
    en: {
      slug: "how-much-does-a-website-cost", nav: "What a website costs",
      title: "How Much Does a Website Cost? Real Prices and What Changes Them",
      description: "What a custom website costs with us, what makes the price go up, which costs continue after launch and how to compare quotes.",
      h1: "How much does a website cost?",
      sub: "Our custom websites start at $1,500 USD. Here is what that includes, what raises the price and what you keep paying afterwards.",
      sections: [
        { h: "Our prices", table: [["Project", "Starts at", "Usual time"], ["Logo or brand identity", "$800 USD", "1–2 weeks"], ["Custom website", "$1,500 USD", "2–4 weeks"], ["Brand and website", "Fixed quote", "Agreed before starting"], ["CRM, ERP or automation", "Quoted by scope", "Agreed before starting"]] },
        { h: "What makes the price go up", list: ["**More unique pages.** Ten pages with the same layout cost less than five different ones", "**Copy and photos.** If you have none, someone has to create them", "**Languages.** Each one needs translation and review", "**Payments, bookings or logins.** They need more building and testing", "**Moving old content.** Large sites need redirects and cleaning"] },
        { h: "Costs that continue", p: ["Ask about these before you sign with anyone, because they are easy to forget:"], list: ["Domain, paid every year", "Hosting, monthly or yearly", "Subscriptions such as a store platform or email", "Changes and maintenance after the support period"] },
        { h: "Do you need a custom site at all?", p: ["If you are testing an idea and have more time than money, a website builder is a reasonable start. A custom site makes sense when the website has to bring clients, look different from competitors or connect with how you work."] },
        { h: "How to compare quotes", list: ["Check that they list the same pages and languages", "Ask who writes the text", "Ask how many rounds of changes are included", "Confirm that the domain and site stay in your name", "Look at websites they have live today"] },
      ],
      faq: [
        ["Why do quotes vary so much?", "Because they often include different things. One may be a template with your logo, and another may include strategy, copy, custom design and SEO. Compare the lists before the prices."],
        ["Can I get an exact price?", "Yes. Tell us what you need and we answer within 24 hours with questions or a fixed quote."],
      ],
    },
    es: {
      slug: "cuanto-cuesta-una-pagina-web", nav: "Cuánto cuesta una web",
      title: "¿Cuánto cuesta una página web? Precios y qué los cambia",
      description: "Cuánto cuesta un sitio a medida con nosotros, qué sube el precio, qué sigues pagando después y cómo comparar cotizaciones.",
      h1: "¿Cuánto cuesta una página web?",
      sub: "Nuestros sitios a medida empiezan en $1,500 USD. Esto es lo que incluye, lo que sube el precio y lo que sigues pagando después.",
      sections: [
        { h: "Nuestros precios", table: [["Proyecto", "Desde", "Tiempo habitual"], ["Logo o identidad de marca", "$800 USD", "1–2 semanas"], ["Sitio web a medida", "$1,500 USD", "2–4 semanas"], ["Marca y sitio web", "Cotización fija", "Se acuerda antes de empezar"], ["CRM, ERP o automatización", "Según el alcance", "Se acuerda antes de empezar"]] },
        { h: "Qué sube el precio", list: ["**Más páginas distintas.** Diez páginas con el mismo diseño cuestan menos que cinco diferentes", "**Textos y fotos.** Si no tienes, alguien los tiene que crear", "**Idiomas.** Cada uno necesita traducción y revisión", "**Pagos, reservas o cuentas.** Requieren más desarrollo y pruebas", "**Mover contenido viejo.** Un sitio grande necesita redirecciones y limpieza"] },
        { h: "Costos que continúan", p: ["Pregunta por estos antes de firmar con cualquiera, porque es fácil olvidarlos:"], list: ["Dominio, que se paga cada año", "Alojamiento, mensual o anual", "Suscripciones, como la plataforma de la tienda o el correo", "Cambios y mantenimiento después del periodo de soporte"] },
        { h: "¿De verdad necesitas un sitio a medida?", p: ["Si estás probando una idea y tienes más tiempo que dinero, un creador de sitios es un comienzo razonable. Un sitio a medida tiene sentido cuando debe traer clientes, verse distinto a la competencia o conectarse con tu forma de trabajar."] },
        { h: "Cómo comparar cotizaciones", list: ["Revisa que incluyan las mismas páginas e idiomas", "Pregunta quién escribe los textos", "Pregunta cuántas rondas de cambios incluye", "Confirma que el dominio y el sitio queden a tu nombre", "Mira sitios que tengan publicados hoy"] },
      ],
      faq: [
        ["¿Por qué varían tanto las cotizaciones?", "Porque suelen incluir cosas distintas. Una puede ser una plantilla con tu logo y otra incluir estrategia, textos, diseño a medida y SEO. Compara las listas antes que los precios."],
        ["¿Me pueden dar un precio exacto?", "Sí. Cuéntanos qué necesitas y respondemos en menos de 24 horas con preguntas o una cotización fija."],
      ],
    },
  },
  {
    id: "audit", kind: "tool", need: "redesign",
    en: {
      slug: "free-website-audit", nav: "Free website audit",
      title: "Free Website Audit: Score Your Site in Seconds | Codecraftt",
      description: "Enter your web address and get a score with the problems that cost you visits and clients. Free, instant and no email needed.",
      h1: "What is your website costing you?",
      sub: "Enter your address and get a score with what to fix first. Free, and we do not ask for your email.",
      sections: [
        { h: "What we check", list: ["**Google:** title, description, main heading, sitemap and indexing", "**Phones:** whether the page is set up for small screens", "**Trust:** secure connection and how the link looks when shared", "**Speed:** server response and page weight", "**Contact:** whether a visitor can reach you from the first page"] },
        { h: "What the score means", p: ["It is our own checklist for your home page, not a score from Google. It reads the page the way a simple search robot does, so sites that load everything with JavaScript may score lower than they look.", "It does not judge your design, your offer or your text. For that you need a person, and we are happy to look."] },
      ],
      faq: [
        ["Do you save my website's data?", "No. We read the public page, calculate the score and do not store the result."],
        ["Can I check a competitor?", "Yes. It only reads what any visitor can see."],
        ["Can you fix what it finds?", "Yes. Send us the result by WhatsApp or email and we reply within 24 hours."],
      ],
    },
    es: {
      slug: "auditoria-web-gratis", nav: "Auditoría web gratis",
      title: "Auditoría web gratis: la nota de tu sitio en segundos | Codecraftt",
      description: "Escribe la dirección de tu web y recibe una nota con los problemas que te quitan visitas y clientes. Gratis, al instante y sin dar tu correo.",
      h1: "¿Cuánto te está costando tu página web?",
      sub: "Escribe tu dirección y recibe una nota con lo que debes corregir primero. Es gratis y no pedimos tu correo.",
      sections: [
        { h: "Qué revisamos", list: ["**Google:** título, descripción, encabezado principal, sitemap e indexación", "**Teléfonos:** si la página está preparada para pantallas pequeñas", "**Confianza:** conexión segura y cómo se ve el enlace al compartirlo", "**Velocidad:** respuesta del servidor y peso de la página", "**Contacto:** si un visitante puede escribirte desde la primera página"] },
        { h: "Qué significa la nota", p: ["Es nuestra propia lista para tu página de inicio, no una nota de Google. Lee la página como un robot de búsqueda sencillo, así que un sitio que carga todo con JavaScript puede sacar menos de lo que aparenta.", "No juzga tu diseño, tu oferta ni tus textos. Para eso hace falta una persona, y con gusto lo revisamos."] },
      ],
      faq: [
        ["¿Guardan los datos de mi sitio?", "No. Leemos la página pública, calculamos la nota y no guardamos el resultado."],
        ["¿Puedo revisar a un competidor?", "Sí. Solo lee lo que puede ver cualquier visitante."],
        ["¿Pueden corregir lo que encuentra?", "Sí. Mándanos el resultado por WhatsApp o correo y respondemos en menos de 24 horas."],
      ],
    },
  },
];

export const findPage = (lang: Lang, slug: string) => PAGES.find((p) => p[lang].slug === slug);
