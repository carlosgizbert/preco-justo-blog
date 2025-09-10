import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import { ContainerComponent } from '@/core/components/container/container.component';
import { PostsListService } from '@/features/blog/services/posts/posts-list/posts-list.service';

import { PostSkeletonComponent } from './post-skeleton/post-skeleton.component';
import { PostCardComponent } from './post-card/post-card.component';
import { PaginatorComponent } from './paginator/paginator.component';

@Component({
  standalone: true,
  selector: 'app-posts-list',
  imports: [
    ContainerComponent,
    PaginatorComponent,
    PostCardComponent,
    PostSkeletonComponent,
    AsyncPipe,
  ],
  providers: [PostsListService],
  templateUrl: './posts-list.component.html',
})
export class PostsListComponent {
  private readonly postsListService = inject(PostsListService);

  readonly postsState$ = this.postsListService.postsState$;
  readonly currentPageData = this.postsListService.currentPageData;
  readonly currentPage = this.postsListService.currentPage;
  readonly totalPages = this.postsListService.totalPages;

  search(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const searchTerm = inputElement.value;
    this.postsListService.search(searchTerm);
  }

  nextPage(): void {
    this.postsListService.nextPage();
  }

  prevPage(): void {
    this.postsListService.prevPage();
  }
}
