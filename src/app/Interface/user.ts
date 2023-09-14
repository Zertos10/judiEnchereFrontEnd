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
  termsAndCondition : boolean
}
export interface UserLogin {
  email: string,
  password: string
}
