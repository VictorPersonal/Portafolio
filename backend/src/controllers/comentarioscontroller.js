const ComentariosModel = require("../models/comentariosmodel");

exports.guardarComentario = (req, res) => {
    const { correo, comentario } = req.body;

    if (!correo || !comentario) {
        return res.status(400).json({ mensaje: "Faltan campos obligatorios" });
    }

    ComentariosModel.crearComentario(correo, comentario, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: "Error al guardar comentario" });
        }

        res.json({ mensaje: "Comentario guardado correctamente", data: result.rows[0] });
    });
};

exports.listarComentarios = (req, res) => {
    ComentariosModel.obtenerComentarios((err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: "Error al obtener comentarios" });
        }

        res.json(result.rows);
    });
};
