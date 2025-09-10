import { AddressDTO, CompanyDTO, GetUserResponseDTO } from '../../dtos/http/user';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
  author: GetUserResponseDTO | null;
}

export interface PostAuthor {
  id: number
  name: string
  username: string
  email: string
  address: AddressDTO
  phone: string
  website: string
  company: CompanyDTO
}

export interface UserPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}
