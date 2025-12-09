const { Router } = require("express");

const { authUsuario, authAdmin } = require("../middlewares/rolAuth");
const { verificarJWT } = require("../middlewares/validarJWT");

const {
    buscarPeliculas,
    buscarPeliculaPorId
} = require("../controllers/user/search.controller");

// === IMPORTANTE: CONTROLADOR DE FAVORITOS ===
const {
    vistaFavoritos,
    crearFavorito,
    eliminarFavorito
} = require("../controllers/user/user.favoritos.controller");

const router = Router();

// ====================== RUTAS USER ======================

// Dashboard
router.get("/user/dashboard", [verificarJWT, authUsuario], (req, res) => {
    res.render("user/dashboard");
});

// Buscar películas
router.get("/user/search", [verificarJWT, authUsuario], buscarPeliculas);

// Película individual
router.get("/user/search/:id", [verificarJWT, authUsuario], buscarPeliculaPorId);

// ====================== FAVORITOS ======================

// Ver favoritos
router.get("/user/favoritos", [verificarJWT, authUsuario], vistaFavoritos);

// Añadir favorito
router.post("/user/favoritos/add/:movieId", [verificarJWT, authUsuario], crearFavorito);

// Eliminar favorito
router.post("/user/favoritos/delete/:movieId", [verificarJWT, authUsuario], eliminarFavorito);

module.exports = router;
