CREATE DATABASE IF NOT EXISTS libreria_independiente
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE libreria_independiente;

CREATE TABLE IF NOT EXISTS libros (
  id INT NOT NULL AUTO_INCREMENT,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(100) NOT NULL,
  editorial VARCHAR(100) NOT NULL,
  anio INT NOT NULL,
  ejemplares INT NOT NULL,
  PRIMARY KEY (id)
);

INSERT INTO libros (titulo, autor, editorial, anio, ejemplares) VALUES
  ('La casa de los espíritus', 'Isabel Allende', 'Plaza & Janés', 1982, 5),
  ('El libro de las preguntas', 'Pablo Neruda', 'Seix Barral', 1974, 3),
  ('El infinito en un junco', 'Irene Vallejo', 'Siruela', 2019, 4);
