const BASE_URL = "https://dummyjson.com";

/**
 * Inicia sesión contra DummyJSON.
 * @param {string} username
 * @param {string} password
 * @returns {Promise<object>} usuario autenticado + tokens
 */
export async function login(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

  if (!response.ok) {
    // DummyJSON responde 400 cuando el usuario no existe
    // y 400/401 cuando la contraseña es incorrecta.
    if (response.status === 400 || response.status === 401) {
      throw new Error("Usuario o contraseña incorrectos.");
    }
    throw new Error("No fue posible iniciar sesión. Intenta nuevamente.");
  }

  const data = await response.json();

  // DummyJSON ha usado tanto "accessToken" como "token" según la versión de su API.
  const accessToken = data.accessToken || data.token;

  return {
    user: {
      id: data.id,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      image: data.image,
    },
    accessToken,
    refreshToken: data.refreshToken,
  };
}
