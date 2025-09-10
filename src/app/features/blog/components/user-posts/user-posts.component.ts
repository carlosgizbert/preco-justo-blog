import { TitleCasePipe, AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, combineLatest, map, switchMap, catchError, of, delay, startWith } from 'rxjs';

import { ContainerComponent } from '@/core/components/container/container.component';
import { HttpPostsService } from '@/features/blog/services/http/http-posts/http-posts.service';
import { UserPost } from '@/features/blog/models/interfaces/posts';
import { GetUserResponseDTO } from '@/features/blog/models/dtos/http/user';
import { HttpUsersService } from '@/features/blog/services/http/http-users/http-users.service';
import { UserHeaderComponent } from "./user-header/user-header.component";
import { UserPostsSkeletonComponent } from './user-posts-skeleton/user-posts-skeleton.component';

interface UserPostsState {
  userData: GetUserResponseDTO | null;
  posts: UserPost[] | null;
  isLoading: boolean;
  isError: boolean;
}

@Component({
  selector: 'app-user-posts',
  standalone: true,
  imports: [TitleCasePipe, AsyncPipe, RouterLink, ContainerComponent, UserHeaderComponent, UserPostsSkeletonComponent],
  templateUrl: './user-posts.component.html',
})
export class UserPostsComponent {
  private readonly httpPostsService = inject(HttpPostsService);
  private readonly httpUsersService = inject(HttpUsersService);
  private readonly route = inject(ActivatedRoute);

  readonly userId$ = this.route.paramMap.pipe(
    map(params => {
      const userIdParam = params.get('userId');
      return userIdParam ? Number(userIdParam) : null;
    })
  );

  readonly userPostsState$: Observable<UserPostsState> = this.userId$.pipe(
    switchMap(userId => {
      if (!userId) {
        return of({
          userData: null,
          posts: null,
          isLoading: false,
          isError: true
        });
      }

      const userData$ = this.httpUsersService.one({ userId }).pipe(
        delay(1000),
        catchError(() => of(null))
      );

      const posts$ = this.httpPostsService.byUser({ userId }).pipe(
        delay(1000),
        catchError(() => of([]))
      );

      return combineLatest([userData$, posts$]).pipe(
        map(([userData, posts]) => ({
          userData,
          posts: posts.length > 0 ? posts : null,
          isLoading: false,
          isError: !userData || !posts || posts.length === 0
        })),
        startWith({
          userData: null,
          posts: null,
          isLoading: true,
          isError: false
        })
      );
    })
  );
}
