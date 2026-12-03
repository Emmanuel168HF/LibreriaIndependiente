const catalogo = document.querySelector('#catalogo-libros');
const clasesPortada = ['cover-terracotta', 'cover-blue', 'cover-green', 'cover-yellow', 'cover-lilac', 'cover-ink'];

function mostrarEstadoCatalogo(mensaje, esError) {
  const estado = document.createElement('p');
  estado.className = esError ? 'catalog-message catalog-error' : 'catalog-message';
  estado.setAttribute('role', esError ? 'alert' : 'status');
  estado.textContent = mensaje;
  catalogo.replaceChildren(estado);
}

function crearTarjetaLibro(libro, indice) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'book-card';

  const portada = document.createElement('div');
  portada.className = `book-cover ${clasesPortada[indice % clasesPortada.length]}`;
  const etiqueta = document.createElement('span');
  etiqueta.className = 'cover-label';
  etiqueta.textContent = 'una lectura para descubrir';
  const titulo = document.createElement('span');
  titulo.className = 'cover-title';
  titulo.textContent = libro.titulo;
  const autor = document.createElement('span');
  autor.className = 'cover-author';
  autor.textContent = libro.autor;
  portada.append(etiqueta, titulo, autor);

  const detalles = document.createElement('p');
  detalles.className = 'book-category';
  detalles.textContent = `Editorial: ${libro.editorial}`;
  const disponibilidad = document.createElement('h3');
  disponibilidad.textContent = Number(libro.ejemplares) > 0
    ? `${libro.ejemplares} ejemplares disponibles`
    : 'Sin ejemplares disponibles por ahora';

  tarjeta.append(portada, detalles, disponibilidad);
  return tarjeta;
}

async function cargarCatalogo() {
  try {
    const respuesta = await fetch('/libros');
    const libros = await respuesta.json();
    if (!respuesta.ok) {
      throw new Error(libros.mensaje || 'No se pudo consultar el catálogo.');
    }
    if (!Array.isArray(libros) || libros.length === 0) {
      mostrarEstadoCatalogo('Aún no hay libros registrados en el catálogo.', false);
      return;
    }
    catalogo.replaceChildren(...libros.map(crearTarjetaLibro));
  } catch (error) {
    mostrarEstadoCatalogo(`No se pudo consultar el catálogo. ${error.message}`, true);
  }
}

if (catalogo) cargarCatalogo();
