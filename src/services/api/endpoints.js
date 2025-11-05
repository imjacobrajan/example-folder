export const createEndpoint = (base, path) => {
  return path ? `${base}${path}` : base;
};

export const createIdEndpoint = (base, id) => {
  return `${base}/${id}`;
};

