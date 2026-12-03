const formularioLibro = document.querySelector('#formulario-libro');
const tablaLibros = document.querySelector('#tabla-libros');
const mensajeLibros = document.querySelector('#mensaje-libros');
const botonRegistrar = document.querySelector('#registrar-libro');
const botonActualizar = document.querySelector('#actualizar-libro');
const botonCancelar = document.querySelector('#cancelar-edicion');
const busquedaId = document.querySelector('#buscar-id');
let libroEnEdicion = null;
let mensajeTimeout;

async function solicitarLibros(url, opciones) {
  const respuesta = await fetch(url, opciones);
  const resultado = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(resultado.mensaje || 'No se pudo completar la operación.');
  }
  return resultado;
}

function mostrarMensaje(mensaje, esError) {
  mensajeLibros.textContent = mensaje;
  mensajeLibros.classList.toggle('is-error', Boolean(esError));
  mensajeLibros.classList.add('is-visible');
  window.clearTimeout(mensajeTimeout);
  mensajeTimeout = window.setTimeout(() => mensajeLibros.classList.remove('is-visible'), 5000);
}

function limpiarFormulario() {
  formularioLibro.reset();
  libroEnEdicion = null;
  botonRegistrar.hidden = false;
  botonActualizar.hidden = true;
  botonCancelar.hidden = true;
}

function validarFormulario() {
  if (!formularioLibro.reportValidity()) return false;
  for (const campo of ['titulo', 'autor', 'editorial']) {
    const entrada = formularioLibro.elements[campo];
    if (!entrada.value.trim()) {
      entrada.setCustomValidity('Este campo no puede contener solo espacios.');
      entrada.reportValidity();
      entrada.setCustomValidity('');
      return false;
    }
  }

  const anio = Number(formularioLibro.elements.anio.value);
  if (!Number.isInteger(anio) || anio < 1 || anio > new Date().getFullYear()) {
    mostrarMensaje('El año debe ser entero, válido y no puede ser futuro.', true);
    return false;
  }
  const ejemplares = Number(formularioLibro.elements.ejemplares.value);
  if (!Number.isInteger(ejemplares) || ejemplares < 0) {
    mostrarMensaje('Los ejemplares deben ser un número entero mayor o igual a cero.', true);
    return false;
  }
  return true;
}

function obtenerDatosFormulario() {
  return {
    titulo: formularioLibro.elements.titulo.value.trim(),
    autor: formularioLibro.elements.autor.value.trim(),
    editorial: formularioLibro.elements.editorial.value.trim(),
    anio: Number(formularioLibro.elements.anio.value),
    ejemplares: Number(formularioLibro.elements.ejemplares.value)
  };
}

function crearCelda(valor) {
  const celda = document.createElement('td');
  celda.textContent = String(valor);
  return celda;
}

function renderizarLibros(libros) {
  tablaLibros.replaceChildren();
  if (libros.length === 0) {
    const fila = document.createElement('tr');
    const celda = crearCelda('No hay libros que mostrar.');
    celda.colSpan = 7;
    celda.className = 'table-message';
    fila.append(celda);
    tablaLibros.append(fila);
    return;
  }

  for (const libro of libros) {
    const fila = document.createElement('tr');
    for (const campo of ['id', 'titulo', 'autor', 'editorial', 'anio', 'ejemplares']) {
      fila.append(crearCelda(libro[campo]));
    }
    const acciones = document.createElement('td');
    acciones.className = 'actions-cell';
    const editar = document.createElement('button');
    editar.type = 'button';
    editar.className = 'button button-outline table-action';
    editar.dataset.action = 'edit';
    editar.dataset.id = libro.id;
    editar.textContent = 'Editar';
    editar.setAttribute('aria-label', `Editar ${libro.titulo}`);
    const eliminar = document.createElement('button');
    eliminar.type = 'button';
    eliminar.className = 'button button-outline table-action';
    eliminar.dataset.action = 'delete';
    eliminar.dataset.id = libro.id;
    eliminar.textContent = 'Eliminar';
    eliminar.setAttribute('aria-label', `Eliminar ${libro.titulo}`);
    acciones.append(editar, eliminar);
    fila.append(acciones);
    tablaLibros.append(fila);
  }
}

async function consultarLibros() {
  try {
    const libros = await solicitarLibros('/libros');
    renderizarLibros(libros);
  } catch (error) {
    renderizarLibros([]);
    mostrarMensaje(error.message, true);
  }
}

async function guardarLibro(evento) {
  evento.preventDefault();
  if (!validarFormulario()) return;

  try {
    const resultado = await solicitarLibros('/libros', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(obtenerDatosFormulario())
    });
    limpiarFormulario();
    await consultarLibros();
    mostrarMensaje(resultado.mensaje, false);
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
}

async function seleccionarLibro(id) {
  if (!/^\d+$/.test(String(id)) || !Number.isSafeInteger(Number(id)) || Number(id) < 1) {
    mostrarMensaje('Ingresa un identificador entero positivo.', true);
    return;
  }
  try {
    const libro = await solicitarLibros(`/libros/${encodeURIComponent(id)}`);
    for (const campo of ['titulo', 'autor', 'editorial', 'anio', 'ejemplares']) {
      formularioLibro.elements[campo].value = libro[campo];
    }
    libroEnEdicion = libro.id;
    botonRegistrar.hidden = true;
    botonActualizar.hidden = false;
    botonCancelar.hidden = false;
    formularioLibro.elements.titulo.focus();
    mostrarMensaje(`Editando “${libro.titulo}”.`, false);
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
}

async function actualizarLibro(evento) {
  evento.preventDefault();
  if (!libroEnEdicion || !validarFormulario()) return;
  try {
    const resultado = await solicitarLibros(`/libros/${libroEnEdicion}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(obtenerDatosFormulario())
    });
    limpiarFormulario();
    await consultarLibros();
    mostrarMensaje(resultado.mensaje, false);
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
}

async function eliminarLibro(id) {
  const boton = tablaLibros.querySelector(`button[data-action="delete"][data-id="${CSS.escape(String(id))}"]`);
  const titulo = boton ? boton.closest('tr').cells[1].textContent : `el libro ${id}`;
  if (!window.confirm(`¿Eliminar “${titulo}”? Esta acción no se puede deshacer.`)) return;
  try {
    const resultado = await solicitarLibros(`/libros/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (String(libroEnEdicion) === String(id)) limpiarFormulario();
    await consultarLibros();
    mostrarMensaje(resultado.mensaje, false);
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
}

formularioLibro.addEventListener('submit', guardarLibro);
botonActualizar.addEventListener('click', actualizarLibro);
botonCancelar.addEventListener('click', limpiarFormulario);
document.querySelector('#limpiar-formulario').addEventListener('click', limpiarFormulario);
document.querySelector('#formulario-busqueda').addEventListener('submit', (evento) => {
  evento.preventDefault();
  seleccionarLibro(busquedaId.value.trim());
});
document.querySelector('#limpiar-busqueda').addEventListener('click', () => {
  busquedaId.value = '';
  consultarLibros();
});
tablaLibros.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-action]');
  if (!boton) return;
  if (boton.dataset.action === 'edit') seleccionarLibro(boton.dataset.id);
  if (boton.dataset.action === 'delete') eliminarLibro(boton.dataset.id);
});

consultarLibros();
