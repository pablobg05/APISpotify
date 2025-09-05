module.exports = app => {
    const canciones = require("../controllers/cancion.controller.js");
    var router = require("express").Router();

    router.post("/create", canciones.create);

    router.get("/read", canciones.findSongs);

    router.put("/update/:id", canciones.update);

    router.delete("/delete/:id", canciones.delete);

    app.use('/api/canciones', router);
}