import {
  obtenerTodasRopa,
  insertarRopa
} from "../models/ropaModel.js";

export const obtenerRopa = async (req, res) => {
  const ropa = await obtenerTodasRopa();
  res.json(ropa);
};

export const registrarRopa = async (req, res) => {
  const { nombre, precio, imagen } = req.body;

  await insertarRopa(nombre, precio, imagen);
  res.json({ mensaje: "Producto registrado correctamente" });
};
