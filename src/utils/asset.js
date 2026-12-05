// Resuelve rutas de archivos de /public respetando la base configurada en Vite.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
