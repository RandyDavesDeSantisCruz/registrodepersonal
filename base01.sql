-- Ejecuta este script una sola vez en MySQL (phpMyAdmin, Workbench o consola).
-- Si la base base01 ya existe, no la borra.

CREATE DATABASE IF NOT EXISTS base01
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE base01;

-- codigo se genera solo (1, 2, 3, ...) cada vez que se inserta una persona
CREATE TABLE IF NOT EXISTS personal (
  codigo           INT AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100) NOT NULL,
  edad             INT NOT NULL,
  ciudad           VARCHAR(100) NOT NULL,
  telefono         VARCHAR(20) NOT NULL,
  sexo             VARCHAR(20) NOT NULL,
  email            VARCHAR(100) NOT NULL,
  fecha_nacimiento DATE NOT NULL,
  salario          DECIMAL(10, 2) NOT NULL,
  profesion        VARCHAR(100) NOT NULL
);