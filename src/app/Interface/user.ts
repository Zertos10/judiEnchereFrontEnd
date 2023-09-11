export interface UserRegister {
  lastName: string,
  firstName: string,
  email: string,
  password: string,
  deliveryAddress?: {
    street: string,
    city: string,
    zipCode: string,
    country: string
  }
}
export interface UserLogin {
  email: string,
  password: string
}
