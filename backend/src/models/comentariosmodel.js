const db = require("../config/db");

const ComentariosModel = {
    crearComentario: (correo, comentario, callback) => {
        const query = `
            INSERT INTO comentarios (correo, comentario) 
            VALUES ($1, $2)
            RETURNING *;
        `;
        db.query(query, [correo, comentario], callback);
    },

    obtenerComentarios: (callback) => {
        const query = `
            SELECT * FROM comentarios 
            ORDER BY fecha DESC;
        `;
        db.query(query, callback);
    }
};

module.exports = ComentariosModel;
