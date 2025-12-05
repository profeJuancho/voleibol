import { connection } from "../config/database.js";

export const obtenerTodasRopa = async () => {
  const [result] = await connection.query("SELECT * FROM ropa_deportiva");
  return result;
};

export const insertarRopa = async (nombre, precio, imagen) => {
  await connection.query(
    "INSERT INTO ropa_deportiva(nombre, precio, imagen) VALUES (?, ?, ?)",
    [nombre, precio, imagen]
  );
};
