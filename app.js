require('dotenv').config();

const express = require('express');
const path = require('path');
const conexion = require('./conexion');

const app = express();
const publicDirectory = __dirname;
const port = Number(process.env.PORT) || 3000;
app.use(express.json({ limit: '10kb' }));
app.use(express.static(publicDirectory));

function validarId(value) {
  return /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) && Number(value) > 0;
}

function validarLibro(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Envía los datos del libro en formato JSON.';
  }

  for (const campo of ['titulo', 'autor', 'editorial']) {
    if (typeof body[campo] !== 'string' || body[campo].trim().length === 0) {
      return `El campo ${campo} es obligatorio y no puede contener solo espacios.`;
    }
  }

  if (body.titulo.trim().length > 150) return 'El título no puede superar 150 caracteres.';
  if (body.autor.trim().length > 100) return 'El autor no puede superar 100 caracteres.';
  if (body.editorial.trim().length > 100) return 'La editorial no puede superar 100 caracteres.';

  if (body.anio === undefined || body.anio === null || body.anio === '') {
    return 'El año es obligatorio.';
  }
  if (typeof body.anio !== 'number') {
    return 'El año debe ser un número entero válido.';
  }
  if (!Number.isInteger(body.anio) || body.anio < 1 || body.anio > new Date().getFullYear()) {
    return 'El año debe ser un número entero válido y no puede ser futuro.';
  }

  if (body.ejemplares === undefined || body.ejemplares === null || body.ejemplares === '') {
    return 'El número de ejemplares es obligatorio.';
  }
  if (typeof body.ejemplares !== 'number') {
    return 'Los ejemplares deben ser un número entero mayor o igual a cero.';
  }
  if (!Number.isInteger(body.ejemplares) || body.ejemplares < 0) {
    return 'Los ejemplares deben ser un número entero mayor o igual a cero.';
  }

  return null;
}

function datosLibro(body) {
  return [
    body.titulo.trim(),
    body.autor.trim(),
    body.editorial.trim(),
    Number(body.anio),
    Number(body.ejemplares)
  ];
}

function manejarError(error, res) {
  console.error('Error en la API de libros:', error);
  if (!res.headersSent) {
    res.status(500).json({ mensaje: 'Ocurrió un error interno al procesar la solicitud.' });
  }
}

app.get('/libros', async (req, res) => {
  try {
    const [libros] = await conexion.execute(
      'SELECT id, titulo, autor, editorial, anio, ejemplares FROM libros ORDER BY id'
    );
    res.status(200).json(libros);
  } catch (error) {
    manejarError(error, res);
  }
});

app.get('/libros/:id', async (req, res) => {
  if (!validarId(req.params.id)) {
    return res.status(400).json({ mensaje: 'El identificador debe ser un entero positivo.' });
  }

  try {
    const [libros] = await conexion.execute(
      'SELECT id, titulo, autor, editorial, anio, ejemplares FROM libros WHERE id = ?',
      [Number(req.params.id)]
    );
    if (libros.length === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado.' });
    }
    res.status(200).json(libros[0]);
  } catch (error) {
    manejarError(error, res);
  }
});

app.post('/libros', async (req, res) => {
  const errorValidacion = validarLibro(req.body);
  if (errorValidacion) return res.status(400).json({ mensaje: errorValidacion });

  try {
    const [resultado] = await conexion.execute(
      'INSERT INTO libros (titulo, autor, editorial, anio, ejemplares) VALUES (?, ?, ?, ?, ?)',
      datosLibro(req.body)
    );
    res.status(201).json({ mensaje: 'Libro registrado correctamente.', id: resultado.insertId });
  } catch (error) {
    manejarError(error, res);
  }
});

app.put('/libros/:id', async (req, res) => {
  if (!validarId(req.params.id)) {
    return res.status(400).json({ mensaje: 'El identificador debe ser un entero positivo.' });
  }
  const errorValidacion = validarLibro(req.body);
  if (errorValidacion) return res.status(400).json({ mensaje: errorValidacion });

  try {
    const id = Number(req.params.id);
    const [existentes] = await conexion.execute('SELECT id FROM libros WHERE id = ?', [id]);
    if (existentes.length === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado.' });
    }
    await conexion.execute(
      'UPDATE libros SET titulo = ?, autor = ?, editorial = ?, anio = ?, ejemplares = ? WHERE id = ?',
      [...datosLibro(req.body), id]
    );
    res.status(200).json({ mensaje: 'Libro actualizado correctamente.' });
  } catch (error) {
    manejarError(error, res);
  }
});

app.delete('/libros/:id', async (req, res) => {
  if (!validarId(req.params.id)) {
    return res.status(400).json({ mensaje: 'El identificador debe ser un entero positivo.' });
  }

  try {
    const [resultado] = await conexion.execute('DELETE FROM libros WHERE id = ?', [
      Number(req.params.id)
    ]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado.' });
    }
    res.status(200).json({ mensaje: 'Libro eliminado correctamente.' });
  } catch (error) {
    manejarError(error, res);
  }
});

app.use('/libros', (req, res) => {
  res.status(404).json({ mensaje: 'Ruta de libros no encontrada.' });
});

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Página o ruta no encontrada.' });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ mensaje: 'El cuerpo de la solicitud contiene JSON inválido.' });
  }
  manejarError(error, res);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Casa de Tinta disponible en http://localhost:${port}`);
  });
}

module.exports = app;
