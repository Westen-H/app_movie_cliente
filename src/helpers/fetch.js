const conectar = async (url, method = "GET", body = null, token = null) => {
    try {
        const opciones = {
            method,
            headers: {
                "Content-Type": "application/json"
            }
        };

        // Si hay token → enviarlo SIEMPRE en Authorization
        if (token) {
            const cleanToken = token.startsWith("Bearer ")
                ? token
                : `Bearer ${token}`;

            opciones.headers["Authorization"] = cleanToken;
        }

        // Si hay body → enviarlo en JSON
        if (body) {
            opciones.body = JSON.stringify(body);
        }

        const respuesta = await fetch(url, opciones);
        const data = await respuesta.json();

        // Si la respuesta no es OK → lanzar error para el controlador
        if (!respuesta.ok) {
            throw new Error(`Error de la solicitud: ${respuesta.status} - ${JSON.stringify(data)}`);
        }

        return data;

    } catch (error) {
        console.log("Error en fetch helper:", error);
        throw error;
    }
};

module.exports = {
    conectar
};
