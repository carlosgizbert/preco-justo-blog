import { GetUserResponseDTO } from "./user";

export interface GetOnePostQueryDTO {
  postId: number;
}

export interface GetPostsResponseDTO {
  userId: number;
  id: number;
  title: string;
  body: string;
  author: GetUserResponseDTO | null
}

export interface GetCommentsQueryDTO {
  postId: number;
}

export interface GetCommentsResponseDTO {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}
