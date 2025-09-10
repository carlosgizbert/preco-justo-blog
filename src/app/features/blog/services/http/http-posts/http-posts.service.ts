import {
  GetPostsResponseDTO,
  GetCommentsQueryDTO,
  GetCommentsResponseDTO,
  GetOnePostQueryDTO,
} from '@/features/blog/models/dtos/http/posts';
import {
  GetUserPostsQueryDTO,
  GetUserPostsResponseDTO,
} from '@/features/blog/models/dtos/http/user';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpPostsService {
  private readonly baseUrl = environment.apiUrl;
  httpService = inject(HttpClient);

  all(): Observable<GetPostsResponseDTO[]> {
    return this.httpService.get<GetPostsResponseDTO[]>(`${this.baseUrl}/posts`);
  }

  one(query: GetOnePostQueryDTO): Observable<GetPostsResponseDTO> {
    return this.httpService.get<GetPostsResponseDTO>(`${this.baseUrl}/posts/${query.postId}`);
  }

  commentsByPost(query: GetCommentsQueryDTO): Observable<GetCommentsResponseDTO[]> {
    return this.httpService.get<GetCommentsResponseDTO[]>(
      `${this.baseUrl}/posts/${query.postId}/comments`
    );
  }

  byUser(query: GetUserPostsQueryDTO): Observable<GetUserPostsResponseDTO[]> {
    return this.httpService.get<GetUserPostsResponseDTO[]>(
      `${this.baseUrl}/users/${query.userId}/posts`
    );
  }
}
