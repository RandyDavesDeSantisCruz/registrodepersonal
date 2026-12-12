// CONTROLADOR: recibe la petición, valida, llama al modelo y elige la vista.

const Personal = require("../models/personal.model");

const datosVacios = {
  nombre: "",
  edad: "",
  ciudad: "",
  telefono: "",
  sexo: "",
  email: "",
  fecha_nacimiento: "",
  salario: "",
  profesion: ""
};

function extraerDatos(body) {
  return {
    nombre: (body.nombre || "").trim(),
    edad: (body.edad || "").trim(),
    ciudad: (body.ciudad || "").trim(),
    telefono: (body.telefono || "").trim(),
    sexo: (body.sexo || "").trim(),
    email: (body.email || "").trim(),
    fecha_nacimiento: (body.fecha_nacimiento || "").trim(),
    salario: (body.salario || "").trim(),
    profesion: (body.profesion || "").trim()
  };
}

function validarDatos(datos) {
  const edadNum = Number(datos.edad);
  const salarioNum = Number(datos.salario);

  if (datos.nombre === "" || datos.nombre.length > 100) {
    return { error: "Escribe un nombre (máximo 100 letras)." };
  }

  if (datos.edad === "" || !Number.isInteger(edadNum) || edadNum < 0 || edadNum > 120) {
    return { error: "La edad debe ser un número entero entre 0 y 120." };
  }

  if (datos.ciudad === "" || datos.ciudad.length > 100) {
    return { error: "Escribe una ciudad (máximo 100 caracteres)." };
  }

  if (!/^\d{10}$/.test(datos.telefono)) {
    return { error: "El teléfono debe tener exactamente 10 dígitos numéricos." };
  }

  if (!["Masculino", "Femenino"].includes(datos.sexo)) {
    return { error: "Selecciona un sexo válido (Masculino o Femenino)." };
  }

  if (datos.email === "" || datos.email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) {
    return { error: "Escribe un correo electrónico válido." };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(datos.fecha_nacimiento) || Number.isNaN(Date.parse(datos.fecha_nacimiento))) {
    return { error: "Selecciona una fecha de nacimiento válida." };
  }

  if (datos.salario === "" || Number.isNaN(salarioNum) || salarioNum < 0) {
    return { error: "El salario debe ser un número válido mayor o igual a 0." };
  }

  if (datos.profesion === "" || datos.profesion.length > 100) {
    return { error: "Escribe una profesión (máximo 100 caracteres)." };
  }

  return {
    datosValidados: {
      ...datos,
      edad: edadNum,
      salario: salarioNum
    }
  };
}

async function renderizar(
  res,
  {
    status = 200,
    codigoEditar = null,
    datos = {},
    error = null,
    mensaje = null
  } = {}
) {
  let personas = [];
  try {
    personas = await Personal.listar();
  } catch (err) {
    console.error(err);
    status = 500;
    error = error || "No se pudo conectar con la base de datos. Revisa que MySQL esté encendido.";
  }

  res.status(status).render("index", {
    ...datosVacios,
    ...datos,
    codigoEditar,
    personas,
    error,
    mensaje
  });
}

// GET /
exports.mostrarFormulario = (req, res) => {
  const mensajes = {
    creado: "¡Guardado en la base de datos!",
    actualizado: "¡Registro actualizado correctamente!",
    eliminado: "¡Registro eliminado correctamente!"
  };
  const mensaje = mensajes[req.query.ok] || (req.query.guardado === "1" ? "¡Guardado en la base de datos!" : null);

  renderizar(res, { mensaje });
};

// GET /editar/:codigo
exports.mostrarEdicion = async (req, res) => {
  const codigo = Number(req.params.codigo);

  if (!Number.isInteger(codigo) || codigo <= 0) {
    return renderizar(res, { status: 400, error: "Código inválido." });
  }

  try {
    const persona = await Personal.buscarPorCodigo(codigo);
    if (!persona) {
      return renderizar(res, { status: 404, error: "No se encontró el registro solicitado." });
    }

    renderizar(res, {
      codigoEditar: persona.codigo,
      datos: {
        nombre: persona.nombre,
        edad: String(persona.edad),
        ciudad: persona.ciudad,
        telefono: String(persona.telefono),
        sexo: persona.sexo,
        email: persona.email,
        fecha_nacimiento: persona.fecha_nacimiento,
        salario: String(persona.salario),
        profesion: persona.profesion
      }
    });
  } catch (err) {
    console.error(err);
    renderizar(res, { status: 500, error: "No se pudo cargar el registro para editar." });
  }
};

// POST /guardar
exports.guardar = async (req, res) => {
  const datos = extraerDatos(req.body);
  const { datosValidados, error } = validarDatos(datos);

  if (error) {
    return renderizar(res, { status: 400, datos, error });
  }

  try {
    await Personal.crear(datosValidados);
    res.redirect("/?ok=creado");
  } catch (err) {
    console.error(err);
    renderizar(res, {
      status: 500,
      datos,
      error: "No se pudo guardar en la base de datos. Inténtalo de nuevo."
    });
  }
};

// POST /actualizar/:codigo
exports.actualizar = async (req, res) => {
  const codigo = Number(req.params.codigo);
  const datos = extraerDatos(req.body);

  if (!Number.isInteger(codigo) || codigo <= 0) {
    return renderizar(res, { status: 400, error: "Código inválido." });
  }

  const { datosValidados, error } = validarDatos(datos);
  if (error) {
    return renderizar(res, { status: 400, codigoEditar: codigo, datos, error });
  }

  try {
    const actualizados = await Personal.actualizar(codigo, datosValidados);
    if (actualizados === 0) {
      return renderizar(res, { status: 404, error: "No se encontró el registro a actualizar." });
    }
    res.redirect("/?ok=actualizado");
  } catch (err) {
    console.error(err);
    renderizar(res, {
      status: 500,
      codigoEditar: codigo,
      datos,
      error: "No se pudo actualizar el registro. Inténtalo de nuevo."
    });
  }
};

// POST /eliminar/:codigo
exports.eliminar = async (req, res) => {
  const codigo = Number(req.params.codigo);

  if (!Number.isInteger(codigo) || codigo <= 0) {
    return renderizar(res, { status: 400, error: "Código inválido." });
  }

  try {
    await Personal.eliminar(codigo);
    res.redirect("/?ok=eliminado");
  } catch (err) {
    console.error(err);
    renderizar(res, {
      status: 500,
      error: "No se pudo eliminar el registro. Inténtalo de nuevo."
    });
  }
};