document.addEventListener("click", async (e) => {
    if (!e.target.classList.contains("like-btn")) return;

    e.preventDefault(); // No recargar página

    const btn = e.target;
    const movieId = btn.dataset.id;
    const userId = btn.dataset.user;

    try {
        const respuesta = await fetch("http://localhost:4001/api/v1/favorito/toggle", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",  // ⬅️ NECESARIO PARA QUE VIAJE EL TOKEN
            body: JSON.stringify({
                id_pelicula: movieId,
                id_usuario: userId
            })
        });

        const data = await respuesta.json();
        console.log("Respuesta toggle:", data);

        if (!respuesta.ok) {
            console.log("Error toggle favorito:", data);
            return;
        }

        // Cambia el icono sin recargar
        const nuevoIcono = data.accion === "creado" ? "❤️" : "🤍";
        btn.textContent = nuevoIcono;

    } catch (error) {
        console.log("Error al hacer toggle:", error);
    }
});
