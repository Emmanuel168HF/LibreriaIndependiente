# Análisis del sitio web: Casa de Tinta

## 1. Descripción de la problemática

El caso plantea un negocio sin presencia digital que necesita presentar su oferta, comunicar promociones y actividades, facilitar visitas y recibir consultas. Sin una página clara, las personas interesadas no pueden conocer rápidamente qué ofrece el negocio, dónde está ni cómo ponerse en contacto.

La propuesta resuelve esa necesidad con un sitio informativo para **Casa de Tinta**, una librería independiente ficticia. Su contenido prioriza el catálogo, la historia del negocio, la agenda y la información práctica para visitar o escribir. La dirección, los horarios y los medios de contacto incluidos son datos de ejemplo y deben sustituirse antes de publicar el sitio.

## 2. Perfil del usuario objetivo

- **Personas lectoras** que buscan recomendaciones, novedades o una librería cercana.
- **Familias** interesadas en libros infantiles y actividades compartidas.
- **Personas que apoyan negocios locales** y editoriales independientes.
- **Autores, editoriales y organizadores culturales** que quieren proponer colaboraciones.
- **Necesidades principales:** encontrar libros, conocer horarios y ubicación, consultar promociones y eventos, y contactar sin fricción.
- **Contexto de uso:** móvil mientras se desplazan o consultan redes; computadora o tableta para explorar el catálogo y la agenda.
- **Criterios de accesibilidad y uso:** contenido en español claro, navegación predecible, controles táctiles cómodos, etiquetas visibles y lectura adaptable.

## 3. Mapa del sitio

```text
Inicio (index.html)
├── Nosotros (nosotros.html)
├── Libros / catálogo (menu.html)
├── Promociones y agenda (promociones.html)
└── Contacto (contacto.html)
    ├── Dirección y mapa
    ├── Horario, teléfono y correo
    └── Formulario de consulta
```

La navegación principal se repite en todas las páginas y el logotipo permite regresar al inicio. Las llamadas a la acción enlazan directamente con la información o el contacto relacionado.

## 4. Capturas del sitio: escritorio y móvil

Las páginas son adaptables: en pantallas amplias se muestran navegación horizontal, composiciones de dos columnas y cuadrículas de libros; en móvil, el menú se convierte en botón hamburguesa y las columnas pasan a una sola columna o a cuadrículas compactas.

Se generaron capturas reales de la página Inicio en estos tamaños:

- **Escritorio:** 1440 × 900 px, con la página Inicio en la parte superior.
- **Móvil:** 500 × 844 px, con la página Inicio en la parte superior y el menú hamburguesa cerrado.

Las capturas del proyecto están guardadas en la carpeta `img/`:

![Captura de Inicio en escritorio](img/captura-escritorio.png)

![Captura de Inicio en móvil](img/captura-movil.png)

La vista móvil muestra la página Inicio. Las imágenes corresponden al sitio renderizado en el navegador, no a maquetas.

## 5. Decisiones de usabilidad

- **Navegación consistente:** barra principal en las cinco páginas, estado activo visible, logotipo enlazado al inicio y enlaces contextuales.
- **Accesibilidad del menú móvil:** botón con nombre accesible, estado `aria-expanded` sincronizado y destinos visibles al abrirlo.
- **Estructura HTML5 semántica:** uso de `header`, `nav`, `main`, `section`, `article`, `aside` y `footer`; títulos jerárquicos y enlace para saltar al contenido.
- **Legibilidad y contraste:** tipografía de texto sans serif, títulos con serif para jerarquía, tamaños adaptables, colores de texto y fondo diferenciados.
- **Enlaces reconocibles:** botones con etiquetas orientadas a la acción, enlaces subrayados o con indicadores visuales y estados de interacción.
- **Información localizable:** datos de contacto y horario agrupados; promociones y agenda presentadas como bloques diferenciados.
- **Formulario comprensible:** etiquetas asociadas a los campos, tipos `email`, `required`, longitudes mínimas y confirmación accesible con `aria-live`.
- **Transparencia:** el formulario es una demostración, valida en el navegador pero no transmite ni almacena información. Los datos del negocio son ficticios.

## 6. Decisiones de experiencia de usuario (UX)

- **Diseño centrado en tareas:** las rutas principales (explorar libros, conocer el negocio, consultar ofertas y contactar) están disponibles desde la navegación global y desde llamadas a la acción.
- **Jerarquía visual:** titulares concisos, etiquetas de sección, contraste cromático y bloques de contenido facilitan el escaneo.
- **Consistencia:** paleta cálida, componentes, navegación y pie de página comunes en todas las vistas.
- **Distribución equilibrada:** cuadrículas para el catálogo, secciones editoriales para contar la historia y tarjetas para promociones y eventos.
- **Diseño adaptable:** CSS Grid, Flexbox y media queries cubren pantallas de escritorio, tableta y teléfono; no se requiere desplazamiento horizontal.
- **Preferencias y movimiento:** el control de tema oscuro conserva la selección en el navegador; las animaciones de interacción son sutiles y se reducen si el sistema solicita menos movimiento.
- **Contenido visual:** imágenes ilustrativas y portadas tipográficas creadas con CSS acompañan el contenido sin reemplazar sus títulos o etiquetas.

## Notas de implementación

- Archivos principales: `index.html`, `nosotros.html`, `menu.html`, `promociones.html`, `contacto.html`, `css/estilos.css` y `js/sitio.js`.
- Las fotografías se cargan desde un servicio externo; se necesita conexión a internet para mostrarlas. Si el sitio se publica, conviene alojar imágenes optimizadas localmente y sustituir los datos ficticios.
- Para recepción real de mensajes se debe integrar un backend o servicio de formularios con aviso de privacidad; el formulario actual solo demuestra validación HTML5 y una respuesta en pantalla.
