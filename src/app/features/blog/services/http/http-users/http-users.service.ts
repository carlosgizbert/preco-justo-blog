import { GetOneUserQueryDTO, GetUserResponseDTO } from '@/features/blog/models/dtos/http/user';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpUsersService {
  private readonly baseUrl = environment.apiUrl;
  httpService = inject(HttpClient);

  one(query: GetOneUserQueryDTO): Observable<GetUserResponseDTO> {
    return this.httpService.get<GetUserResponseDTO>(
      `${this.baseUrl}/users/${query.userId}`
    );
  }
}
