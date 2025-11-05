export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
  NOT_FOUND: '/404',
};

export const generateRoute = (route, params = {}) => {
  let generatedRoute = route;
  Object.keys(params).forEach((key) => {
    generatedRoute = generatedRoute.replace(`:${key}`, params[key]);
  });
  return generatedRoute;
};

