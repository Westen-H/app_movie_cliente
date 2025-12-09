// Importar helper fetch
const { conectar } = require("../../helpers/fetch");
// Importar helper para decodificar token
const { decodeToken } = require("../../helpers/decodeToken");

const urlBase = process.env.BACKEND_URL;


//((================== Buscar películas ==================))\\
const buscarPeliculas = async (req, res) => {
    try {
        // Leer token desde cookies
        const token = req.cookies.miToken;

        // Validar token (si no existe → login)
        const decoded = decodeToken(token);
        if (!decoded) return res.redirect("/login");

        // Necesario para el toggle → saber quién es el user real
        const userId = decoded.uid;

        // Obtener título buscado
        const titulo = req.query.title;
        const tituloBuscado = titulo || "";
        const redirectUrl = req.originalUrl;

        // ===========================================
        // FAVORITOS → necesarios para pintar ❤️ / 🤍
        // pero si falla NO debe romper la búsqueda
        // ===========================================
        let favoritosIds = [];

        try {
            const favURL = `${urlBase}favoritos/user/${userId}`;
            const favResponse = await conectar(favURL, "GET", null, token);

            // Tu backend devuelve → data: [ { peliculas: [...] } ]
            if (favResponse?.data?.[0]?.peliculas) {
                favoritosIds = favResponse.data[0].peliculas.map(p => p.id_pelicula);
            }

        } catch (errorFav) {
            console.log("⚠ Error obteniendo favoritos → NO se rompe:", errorFav.message);
        }

        // Si todavía no escribió nada en el input
        if (!titulo) {
            return res.render("user/allMoviesPage", {
                peliculas: null,
                msg: "Busca una peli",
                tituloBuscado,
                redirectUrl,
                favoritosIds,
                userId // ← Necesario para el toggle
            });
        }

        // Buscar películas en el backend
        const url = `${urlBase}peliculas/busqueda?title=${encodeURIComponent(titulo)}`;
        const respuesta = await conectar(url, "GET", null, token);

        return res.render("user/allMoviesPage", {
            peliculas: respuesta.data || [],
            msg: null,
            tituloBuscado,
            redirectUrl,
            favoritosIds,
            userId // ← Necesario para toggle ❤️
        });

    } catch (error) {
        console.log("❌ ERROR BUSCANDO PELIS:", error);

        return res.render("user/allMoviesPage", {
            peliculas: [],
            msg: "No se encontraron películas.",
            tituloBuscado: req.query.title || "",
            redirectUrl: req.originalUrl,
            favoritosIds: [],
            userId: null // ← Lo dejo seguro, no rompe
        });
    }
};



//((================== Buscar película por ID ==================))\\
const buscarPeliculaPorId = async (req, res) => {
    try {
        const token = req.cookies.miToken;
        const decoded = decodeToken(token);
        if (!decoded) return res.redirect("/login");

        const id = req.params.id;

        const url = `${urlBase}peliculas/${id}`;
        const respuesta = await conectar(url, "GET", null, token);
        console.log("PELÍCULA ENVIADA A LA VISTA:", respuesta.data);


        return res.render("user/MoviePage", {
            pelicula: respuesta.data || null,
            msg: null
        });

    } catch (error) {
        console.log("Error en buscarPeliculaPorId:", error);
        return res.status(500).send("Error cargando detalles");
    }
};


module.exports = {
    buscarPeliculas,
    buscarPeliculaPorId
};

