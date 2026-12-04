export const localPath = (path) => `${import.meta.env.BASE_URL}${path}`;
export const assetPath = (path) => localPath(`assets/${path}`);
export const mediaPath = (type, file) => assetPath(`${type}/${encodeURIComponent(file)}`);
