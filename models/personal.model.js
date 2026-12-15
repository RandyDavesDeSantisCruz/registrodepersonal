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
    const sqlHueco = `
      SELECT
        CASE
          WHEN NOT EXISTS (SELECT 1 FROM personal WHERE codigo = 1) THEN 1
          ELSE (
            SELECT MIN(t1.codigo + 1)
            FROM personal t1
            LEFT JOIN personal t2 ON t1.codigo + 1 = t2.codigo
            WHERE t2.codigo IS NULL
          )
        END AS siguiente_codigo
    `;

    const [[fila]] = await db.execute(sqlHueco);
    const siguienteCodigo = Number(fila.siguiente_codigo);

    const sql = `
      INSERT INTO personal
        (codigo, nombre, edad, ciudad, telefono, sexo, email, fecha_de_nacimiento, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      siguienteCodigo,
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
    await db.execute(sql, valores);
    return siguienteCodigo;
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
      ORDER BY codigo ASC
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