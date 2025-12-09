const jwt = require("jsonwebtoken");
const SECRET = process.env.SECRET_KEY;

/**
 * Decodifica un token JWT recibido desde las cookies.
 * Devuelve el payload si el token es válido.
 * Devuelve null si el token está mal, caducado o no existe.
 */
function decodeToken(token) {
    try {
        if (!token) return null;

        // Si el token viene con "Bearer " lo limpiamos
        const cleanToken = token.startsWith("Bearer ")
            ? token.replace("Bearer ", "")
            : token;

        // Decodificar el token
        const decoded = jwt.verify(cleanToken, SECRET);

        return decoded;  // { uid, nombre_usuario, role_usuario, iat, exp }
    } catch (error) {
        return null;
    }
}

module.exports = {
    decodeToken
};


/*
Steven_Aneudy@Steven MINGW64 ~/Desktop/movie-app-client (usuarioPeliculas)
$ npm run dev

> movie-app-client@1.0.0 dev
> nodemon src/app.js

[nodemon] 3.1.11
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node src/app.js`
[dotenv@17.2.3] injecting env (3) from .env -- tip: ⚙️  enable debug logging with { debug: true }
node:internal/modules/cjs/loader:1424
  throw err;
  ^

Error: Cannot find module '../controllers/user/search.controller'
Require stack:
- C:\Users\Steven_Aneudy\Desktop\movie-app-client\src\routes\user\user.routes.js
- C:\Users\Steven_Aneudy\Desktop\movie-app-client\src\app.js
    at Module._resolveFilename (node:internal/modules/cjs/loader:1421:15)
    at defaultResolveImpl (node:internal/modules/cjs/loader:1059:19)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1064:22)
    at Module._load (node:internal/modules/cjs/loader:1227:37)
    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:245:24)
    at Module.require (node:internal/modules/cjs/loader:1504:12)
    at require (node:internal/modules/helpers:152:16)
    at Object.<anonymous> (C:\Users\Steven_Aneudy\Desktop\movie-app-client\src\routes\user\user.routes.js:8:5)
    at Module._compile (node:internal/modules/cjs/loader:1761:14) {
  code: 'MODULE_NOT_FOUND',
  requireStack: [
    'C:\\Users\\Steven_Aneudy\\Desktop\\movie-app-client\\src\\routes\\user\\user.routes.js',
    'C:\\Users\\Steven_Aneudy\\Desktop\\movie-app-client\\src\\app.js'
  ]
}

Node.js v24.11.1
[nodemon] app crashed - waiting for file changes before starting...
*/