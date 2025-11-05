export const UserRoles = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
};

export const userSchema = {
  id: null,
  email: '',
  name: '',
  role: UserRoles.CUSTOMER,
  phone: '',
  avatar: null,
  addresses: [],
  createdAt: null,
  updatedAt: null,
};

