export const obtenerDatos = (req, res) => {
    res.json([
        { id: 1, nombre: "Juan" },
        { id: 2, nombre: "María" }
    ]);
};

export const crearDato = (req, res) => {
    const nuevo = req.body;

    res.json({
        message: "Dato creado correctamente",
        data: nuevo
    });
};
