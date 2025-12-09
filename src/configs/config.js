// Carga automáticamente las variables del archivo .env
require("dotenv").config();

// Exportamos la URL base del backend
const urlBase = process.env.BACKEND_URL;

module.exports = { urlBase };
