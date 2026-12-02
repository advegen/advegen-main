const prefix = process.env.PATH_PREFIX || "/";

export default prefix.endsWith("/") ? prefix : `${prefix}/`;
