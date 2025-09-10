import {
  GetCommentsQueryDTO,
  GetCommentsResponseDTO,
} from '@/features/blog/models/dtos/http/posts';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpCommentsService {
  private readonly baseUrl = environment.apiUrl;
  httpService = inject(HttpClient);

  getPostsComments(query: GetCommentsQueryDTO): Observable<GetCommentsResponseDTO[]> {
    return this.httpService.get<GetCommentsResponseDTO[]>(
      `${this.baseUrl}/posts/${query.postId}/comments`
    );
  }
}
