const db = require("../config/db");

const Personal = {
  async crear({
    nombre,
    edad,
    ciudad,
    telefono,
    sexo,
    email,
    fecha_de_nacimiento,
    salario,
    profesion
  }) {
    const sql = `
      INSERT INTO personal
        (nombre, edad, ciudad, telefono, sexo, email, fecha_de_nacimiento, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      nombre,
      edad,
      ciudad,
      telefono,
      sexo,
      email,
      fecha_de_nacimiento,
      salario,
      profesion
    ];
    const [resultado] = await db.execute(sql, valores);
    return resultado.insertId;
  },

  async listar() {
    const sql = `
      SELECT
        codigo,
        nombre,
        edad,
        ciudad,
        telefono,
        sexo,
        email,
        DATE_FORMAT(fecha_de_nacimiento, '%Y-%m-%d') AS fecha_de_nacimiento,
        salario,
        profesion
      FROM personal
      ORDER BY codigo DESC
    `;
    const [filas] = await db.execute(sql);
    return filas;
  },

  async actualizar(codigo, {
    nombre,
    edad,
    ciudad,
    telefono,
    sexo,
    email,
    fecha_de_nacimiento,
    salario,
    profesion
  }) {
    const sql = `
      UPDATE personal
      SET
        nombre = ?,
        edad = ?,
        ciudad = ?,
        telefono = ?,
        sexo = ?,
        email = ?,
        fecha_de_nacimiento = ?,
        salario = ?,
        profesion = ?
      WHERE codigo = ?
    `;
    const valores = [
      nombre,
      edad,
      ciudad,
      telefono,
      sexo,
      email,
      fecha_de_nacimiento,
      salario,
      profesion,
      codigo
    ];
    const [resultado] = await db.execute(sql, valores);
    return resultado.affectedRows;
  },

  async eliminar(codigo) {
    const sql = "DELETE FROM personal WHERE codigo = ?";
    const [resultado] = await db.execute(sql, [codigo]);
    return resultado.affectedRows;
  }
};

module.exports = Personal;