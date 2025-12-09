const { Router } = require("express");

// Middleware FRONTEND real
const { verificarToken } = require("../../middlewares/verificarToken");

// Controladores de búsqueda
const {
    buscarPeliculas,
    buscarPeliculaPorId
} = require("../../controllers/user/search.controller");

// Controladores de favoritos
const {
    vistaFavoritos,
    crearFavorito,
    eliminarFavorito
} = require("../../controllers/user/user.favoritos.controller");

const router = Router();


// ====================== RUTAS USER ======================

// Dashboard
router.get("/dashboard", verificarToken, (req, res) => {
    res.render("user/dashboardUser");  // ← AQUÍ EL CAMBIO
});

// Buscar películas
router.get("/search", verificarToken, buscarPeliculas);

// Película individual
router.get("/search/:id", verificarToken, buscarPeliculaPorId);


// ====================== FAVORITOS ======================

// Ver favoritos
router.get("/favoritos", verificarToken, vistaFavoritos);

// Añadir favorito
router.post("/favoritos/add/:movieId", verificarToken, crearFavorito);

// Eliminar favorito
router.post("/favoritos/delete/:movieId", verificarToken, eliminarFavorito);

module.exports = router;
