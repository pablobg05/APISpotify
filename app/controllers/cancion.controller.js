const db = require("../models/index.js");
const Cancion = db.cancion;
const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.titulo) {
        return res.status(400).send({
            message: "El título de la canción no puede estar vacío."
        });
    }

    const cancion = {
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extension: req.body.extension,
        album: req.body.album,
        fecha_publicacion: req.body.fecha_publicacion
    };

    Cancion.create(cancion)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear la canción."
            });
        });
}

exports.findSongs = (req, res) => {
    const titulo = req.query.titulo;
    let condition = null;

    if (titulo) {
        condition = { titulo: { [Op.like]: `%${titulo}%` } };
    }

    Cancion.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al recuperar las canciones."
            });
        });
}

exports.update = (req, res) => {
    const id = req.params.id;
    Cancion.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "La canción fue actualizada exitosamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar la canción con id=${id}. Puede que no exista o los datos enviados sean incorrectos.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al actualizar la canción."
            });
        });
}

exports.delete = (req, res) => {
    const id = req.params.id;

    Cancion.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "La canción fue eliminada exitosamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar la canción con id=${id}. Puede que no exista o ya haya sido eliminada.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al eliminar la canción."
            });
        });
}