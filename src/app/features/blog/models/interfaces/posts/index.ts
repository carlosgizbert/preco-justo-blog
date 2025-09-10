import { GetUserResponseDTO } from '../../dtos/http/user';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
  author: GetUserResponseDTO | null;
}

export interface UserPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}
