// Importar helper fetch y helper para decodificar el token
const { conectar } = require('../../helpers/fetch');
const { decodeToken } = require('../../helpers/decodeToken');
const urlBase = process.env.BACKEND_URL;


//((================== Vista de los favoritos ==================))\\
const vistaFavoritos = async (req, res) => {
    try {
        const token = req.cookies.miToken;

        // Validar token
        const decoded = decodeToken(token);
        if (!decoded) return res.redirect("/login");

        // Necesario para el toggle sin recargar
        const userId = decoded.uid;

        // Pedir favoritos al backend
        const url = `${urlBase}favoritos/user/${userId}`;
        const respuesta = await conectar(url, "GET", null, token);

        const userData = respuesta?.data?.[0] || null;

        // === Caso sin favoritos ===
        if (!userData || !userData.peliculas || userData.peliculas.length === 0) {
            return res.render("user/allMoviesPage", {
                peliculas: [],
                msg: "Aún no tienes películas en favoritos.",
                tituloBuscado: "",
                esFavoritos: true,
                favoritosIds: [],   // Necesario para pintar 🤍
                redirectUrl: "/user/favoritos",
                userId              // Necesario para AJAX
            });
        }

        // === Caso con favoritos ===
        return res.render("user/allMoviesPage", {
            peliculas: userData.peliculas,
            msg: null,
            tituloBuscado: "",
            esFavoritos: true,
            favoritosIds: userData.peliculas.map(p => p.id_pelicula),
            redirectUrl: "/user/favoritos",
            userId // Muy importante para poder enviar id_usuario desde el front
        });

    } catch (error) {
        console.log("Error en vistaFavoritos:", error);
        return res.status(500).send("Error cargando favoritos");
    }
};



//((================== Añadir/Eliminar favorito (TOGGLE REAL) ==================))\\
// ⚠️ OJO → Esta versión ya NO se usa en el frontend con formularios.
// Solo queda activa por compatibilidad, pero lo ideal es migrar todo a AJAX.
const crearFavorito = async (req, res) => {
    try {
        const token = req.cookies.miToken;
        const decoded = decodeToken(token);
        if (!decoded) return res.redirect("/login");

        const userId = decoded.uid;
        const movieId = req.params.movieId;

        const redirectUrl = req.query.redirect || "/user/search";

        // Llamada a toggle real en el backend
        const urlToggle = `${urlBase}favorito/toggle`;

        const body = {
            id_pelicula: movieId,
            id_usuario: userId
        };

        await conectar(urlToggle, "POST", body, token);

        // Redirigir solo en caso de que el usuario venga de un form tradicional
        return res.redirect(redirectUrl);

    } catch (error) {
        console.log("Error en crearFavorito (TOGGLE):", error);
        return res.status(500).send("Error al procesar el favorito");
    }
};



//((================== Eliminar favorito (SOLO vista favoritos) ==================))\\
const eliminarFavorito = async (req, res) => {
    try {
        const token = req.cookies.miToken;
        const decoded = decodeToken(token);
        if (!decoded) return res.redirect("/login");

        const userId = decoded.uid;
        const movieId = req.params.movieId;
        const idFavorito = req.body.id_favorito;

        if (!idFavorito) {
            return res.status(400).send("Falta id_favorito para eliminar");
        }

        const url = `${urlBase}favorito/eliminar/${idFavorito}`;

        const body = {
            id_favorito: idFavorito,
            id_pelicula: movieId,
            id_usuario: userId
        };

        await conectar(url, "DELETE", body, token);

        return res.redirect("/user/favoritos");

    } catch (error) {
        console.log("Error en eliminarFavorito:", error);
        return res.status(500).send("Error al eliminar favorito");
    }
};



// EXPORTAR CONTROLADORES
module.exports = {
    vistaFavoritos,
    crearFavorito,
    eliminarFavorito
};
