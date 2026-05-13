require('dotenv').config();
const express = require('express');
const { auth, requiresAuth } = require('express-openid-connect');

const app = express();
const port = process.env.PORT || 3000;

const config = {
  authRequired: false,
  auth0Logout: true,
  secret: process.env.SECRET,
  baseURL: process.env.BASE_URL,
  clientID: process.env.CLIENT_ID,
  issuerBaseURL: process.env.ISSUER_BASE_URL,
};

app.use(auth(config));

// Ruta principal
app.get('/', (req, res) => {
  const isAuthenticated = req.oidc.isAuthenticated();
  res.send(`
    <html>
      <head>
        <title>Auth0 Express Quickstart</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 2rem; max-width: 600px; margin: 0 auto; }
          a { color: #0066cc; text-decoration: none; margin-right: 1rem; }
          .status { padding: 1rem; border-radius: 4px; margin: 1rem 0; }
          .logged-in { background: #d4edda; color: #155724; }
          .logged-out { background: #f8d7da; color: #721c24; }
        </style>
      </head>
      <body>
        <h1>Auth0 Express Quickstart</h1>
        <div class="status ${isAuthenticated ? 'logged-in' : 'logged-out'}">
          ${isAuthenticated ? '✓ Sesión iniciada' : '✗ Sin sesión'}
        </div>
        <nav>
          ${isAuthenticated
            ? '<a href="/profile">Perfil</a> | <a href="/logout">Cerrar sesión</a>'
            : '<a href="/login">Iniciar sesión</a>'}
        </nav>
      </body>
    </html>
  `);
});

// Ruta de perfil protegida
app.get('/profile', requiresAuth(), (req, res) => {
  const user = req.oidc.user;
  res.send(`
    <html>
      <head>
        <title>Perfil</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 2rem; max-width: 600px; margin: 0 auto; }
          a { color: #0066cc; text-decoration: none; }
          img { border-radius: 50%; }
          pre { background: #f4f4f4; padding: 1rem; border-radius: 4px; overflow-x: auto; }
          .card { border: 1px solid #ddd; border-radius: 8px; padding: 1.5rem; margin: 1rem 0; }
        </style>
      </head>
      <body>
        <h1>Perfil de usuario</h1>
        <div class="card">
          ${user.picture ? `<img src="${user.picture}" alt="Foto" width="80" />` : ''}
          <h2>${user.name || user.nickname || 'Usuario'}</h2>
          <p><strong>Email:</strong> ${user.email || 'N/A'}</p>
        </div>
        <h3>Datos completos</h3>
        <pre>${JSON.stringify(user, null, 2)}</pre>
        <a href="/">← Inicio</a> | <a href="/logout">Cerrar sesión</a>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});