// MODELO: el único archivo que habla con la base de datos.
// No sabe nada de HTTP, ni de req/res, ni de HTML.

const db = require("../config/db");

const Personal = {
  async crear(datos) {
    const sql = `
      INSERT INTO personal
        (nombre, edad, ciudad, telefono, sexo, email, fecha_de_nacimiento, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.nombre,
      datos.edad,
      datos.ciudad,
      datos.telefono,
      datos.sexo,
      datos.email,
      datos.fecha_nacimiento,
      datos.salario,
      datos.profesion
    ];
    const [resultado] = await db.execute(sql, valores);
    return resultado.insertId;
  },

  async listar(busqueda = "") {
    if (busqueda) {
      const sql = `
        SELECT
          codigo,
          nombre,
          edad,
          ciudad,
          telefono,
          sexo,
          email,
          DATE_FORMAT(fecha_de_nacimiento, '%Y-%m-%d') AS fecha_nacimiento,
          salario,
          profesion
        FROM personal
        WHERE nombre LIKE ? OR CAST(codigo AS CHAR) LIKE ?
        ORDER BY codigo DESC
      `;
      const patron = `%${busqueda}%`;
      const [filas] = await db.execute(sql, [patron, patron]);
      return filas;
    }

    const sql = `
      SELECT
        codigo,
        nombre,
        edad,
        ciudad,
        telefono,
        sexo,
        email,
        DATE_FORMAT(fecha_de_nacimiento, '%Y-%m-%d') AS fecha_nacimiento,
        salario,
        profesion
      FROM personal
      ORDER BY codigo DESC
    `;
    const [filas] = await db.execute(sql);
    return filas;
  },

  async buscarPorCodigo(codigo) {
    const sql = `
      SELECT
        codigo,
        nombre,
        edad,
        ciudad,
        telefono,
        sexo,
        email,
        DATE_FORMAT(fecha_de_nacimiento, '%Y-%m-%d') AS fecha_nacimiento,
        salario,
        profesion
      FROM personal
      WHERE codigo = ?
    `;
    const [filas] = await db.execute(sql, [codigo]);
    return filas[0] || null;
  },

  async actualizar(codigo, datos) {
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
      datos.nombre,
      datos.edad,
      datos.ciudad,
      datos.telefono,
      datos.sexo,
      datos.email,
      datos.fecha_nacimiento,
      datos.salario,
      datos.profesion,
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