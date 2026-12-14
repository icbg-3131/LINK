// GitHub Pages supplies the repository path (empty for a root site).
const path = (process.env.LINK_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '');

export default {
  base: path ? `/${path}/` : '/',
};
