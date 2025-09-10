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
import { Observable, forkJoin, map, mergeMap, catchError, of, delay, take } from 'rxjs';
import { HttpUsersService } from '../http-users/http-users.service';
import { Post } from '@/features/blog/models/interfaces/posts';

@Injectable({
  providedIn: 'root',
})
export class HttpPostsService {
  private readonly BASE_URL = environment.apiUrl;
  private readonly httpService = inject(HttpClient);
  private readonly httpUsersService = inject(HttpUsersService);

  all(): Observable<GetPostsResponseDTO[]> {
    return this.httpService.get<GetPostsResponseDTO[]>(`${this.BASE_URL}/posts`);
  }

  allWithAuthors(): Observable<Post[]> {
    return this.all().pipe(
      mergeMap((posts) => this.fetchAuthorsForPosts(posts)),
      take(1),
      delay(600),
      catchError((error) => {
        console.error('Erro ao buscar posts com autores:', error);
        return of([]);
      })
    );
  }

  private fetchAuthorsForPosts(posts: GetPostsResponseDTO[]): Observable<Post[]> {
    const authorRequests = posts.map((post) =>
      this.httpUsersService.one({ userId: post.userId })
      .pipe(
        take(1),
        map((userResponse) => ({ ...post, author: userResponse })),
        catchError((error) => {
          console.error(`Erro ao buscar autor para post ${post.id}:`, error);
          return of({ ...post, author: null });
        })
      )
    );
    return forkJoin(authorRequests);
  }

  one(query: GetOnePostQueryDTO): Observable<GetPostsResponseDTO> {
    return this.httpService.get<GetPostsResponseDTO>(`${this.BASE_URL}/posts/${query.postId}`);
  }

  commentsByPost(query: GetCommentsQueryDTO): Observable<GetCommentsResponseDTO[]> {
    return this.httpService.get<GetCommentsResponseDTO[]>(
      `${this.BASE_URL}/posts/${query.postId}/comments`
    );
  }

  byUser(query: GetUserPostsQueryDTO): Observable<GetUserPostsResponseDTO[]> {
    return this.httpService.get<GetUserPostsResponseDTO[]>(
      `${this.BASE_URL}/users/${query.userId}/posts`
    );
  }
}
