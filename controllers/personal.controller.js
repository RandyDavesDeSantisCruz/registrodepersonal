const Personal = require("../models/personal.model");

function validarDatos(body) {
  const valores = {
    nombre: String(body.nombre || "").trim(),
    edad: String(body.edad || "").trim(),
    ciudad: String(body.ciudad || "").trim(),
    telefono: String(body.telefono || "").trim(),
    sexo: String(body.sexo || "").trim(),
    email: String(body.email || "").trim(),
    fecha_de_nacimiento: String(body.fecha_de_nacimiento || "").trim(),
    salario: String(body.salario || "").trim(),
    profesion: String(body.profesion || "").trim()
  };

  const edadNum = Number(valores.edad);
  const salarioNum = Number(valores.salario);
  const sexosPermitidos = ["Masculino", "Femenino"];
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexTelefono = /^[0-9+\-\s()]{7,20}$/;
  const regexFecha = /^\d{4}-\d{2}-\d{2}$/;

  if (valores.nombre === "" || valores.nombre.length > 100) {
    return { error: "Escribe un nombre (máximo 100 letras)." };
  }
  if (valores.edad === "" || !Number.isInteger(edadNum) || edadNum < 0 || edadNum > 120) {
    return { error: "La edad debe ser un número entero entre 0 y 120." };
  }
  if (valores.ciudad === "" || valores.ciudad.length > 100) {
    return { error: "Escribe una ciudad (máximo 100 letras)." };
  }
  if (!regexTelefono.test(valores.telefono)) {
    return { error: "Escribe un teléfono válido (entre 7 y 20 caracteres)." };
  }
  if (!sexosPermitidos.includes(valores.sexo)) {
    return { error: "Selecciona una opción válida en sexo." };
  }
  if (!regexEmail.test(valores.email) || valores.email.length > 120) {
    return { error: "Escribe un correo electrónico válido." };
  }
  if (!regexFecha.test(valores.fecha_de_nacimiento) || Number.isNaN(Date.parse(valores.fecha_de_nacimiento))) {
    return { error: "Selecciona una fecha de nacimiento válida." };
  }
  if (valores.salario === "" || Number.isNaN(salarioNum) || salarioNum < 0) {
    return { error: "El salario debe ser un número mayor o igual a 0." };
  }
  if (valores.profesion === "" || valores.profesion.length > 100) {
    return { error: "Escribe una profesión (máximo 100 letras)." };
  }

  return {
    error: null,
    datosLimpios: {
      ...valores,
      edad: edadNum,
      salario: salarioNum
    }
  };
}

exports.listar = async (req, res) => {
  try {
    const personas = await Personal.listar();
    res.json(personas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo conectar con la base de datos." });
  }
};

exports.guardar = async (req, res) => {
  const { error, datosLimpios } = validarDatos(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const codigo = await Personal.crear(datosLimpios);
    res.status(201).json({ codigo, mensaje: "¡Guardado en la base de datos!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo guardar en la base de datos." });
  }
};

exports.actualizar = async (req, res) => {
  const codigo = Number(req.params.codigo);
  if (!Number.isInteger(codigo) || codigo <= 0) {
    return res.status(400).json({ error: "Código inválido." });
  }

  const { error, datosLimpios } = validarDatos(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const afectados = await Personal.actualizar(codigo, datosLimpios);
    if (afectados === 0) return res.status(404).json({ error: "No se encontró el registro." });
    res.json({ mensaje: "¡Registro actualizado correctamente!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo actualizar el registro." });
  }
};

exports.eliminar = async (req, res) => {
  const codigo = Number(req.params.codigo);
  if (!Number.isInteger(codigo) || codigo <= 0) {
    return res.status(400).json({ error: "Código inválido." });
  }

  try {
    const afectados = await Personal.eliminar(codigo);
    if (afectados === 0) return res.status(404).json({ error: "No se encontró el registro." });
    res.json({ mensaje: "¡Registro eliminado correctamente!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo eliminar el registro." });
  }
};