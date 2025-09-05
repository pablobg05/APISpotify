module.exports = (sequelize, Sequelize) => {
    const Cancion = sequelize.define("cancion", {
        titulo: {
            type: Sequelize.STRING,
        },
        descripcion: {
            type: Sequelize.STRING
        },
        artista: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        extension: {
            type: Sequelize.STRING
        },
        album: {
            type: Sequelize.STRING
        },
        year: {
            type: Sequelize.INTEGER
        }
    });

    return Cancion;
}