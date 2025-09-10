export interface GetOneUserQueryDTO {
  userId: number;
}

export interface GetUserResponseDTO {
  id: number
  name: string
  username: string
  email: string
  address: AddressDTO
  phone: string
  website: string
  company: CompanyDTO
}

export interface GetUserPostsQueryDTO {
  userId: number;
}

export interface GetUserPostsResponseDTO {
  userId: number
  id: number
  title: string
  body: string
}

export interface AddressDTO {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: GeoDTO
}

export interface GeoDTO {
  lat: string
  lng: string
}

export interface CompanyDTO {
  name: string
  catchPhrase: string
  bs: string
}
