import { Injectable, inject, signal, computed, DestroyRef } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Observable, startWith, catchError, of, map, combineLatest, shareReplay } from 'rxjs';

import { Post } from '@/features/blog/models/interfaces/posts';
import { HttpPostsService } from '@/features/blog/services/http/http-posts/http-posts.service';

export interface ApiState {
  posts: Post[];
  isLoading: boolean;
  isError: boolean;
}

export interface UiState {
  filteredPosts: Post[];
  currentPage: number;
  totalPages: number;
  isEmpty: boolean;
}

export interface PostsState {
  posts: Post[];
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
}

@Injectable()
export class PostsListService {
  private readonly httpPostsService = inject(HttpPostsService);
  private readonly destroyRef = inject(DestroyRef);

  readonly PAGE_SIZE = 6;

  private readonly allPosts = signal<Post[]>([]);
  private readonly filteredData = signal<Post[]>([]);
  readonly currentPage = signal(1);

  readonly totalPages = computed(() => Math.ceil(this.filteredData().length / this.PAGE_SIZE));

  readonly currentPageData = computed(() => {
    const filtered = this.filteredData();
    const start = (this.currentPage() - 1) * this.PAGE_SIZE;
    const end = start + this.PAGE_SIZE;
    return filtered.slice(start, end);
  });

  private readonly apiState$: Observable<ApiState> = this.httpPostsService.allWithAuthors().pipe(
    map((posts) => ({ posts, isLoading: false, isError: false })),
    startWith({ posts: [], isLoading: true, isError: false }),
    catchError((error) => {
      console.error('Erro ao carregar posts:', error);
      return of({ posts: [], isLoading: false, isError: true });
    }),
    shareReplay({ refCount: true, bufferSize: 1 })
  );

  private readonly uiState$: Observable<UiState> = combineLatest([
    toObservable(this.filteredData),
    toObservable(this.currentPage),
    toObservable(this.totalPages),
  ]).pipe(
    map(([filteredPosts, currentPage, totalPages]) => ({
      filteredPosts,
      currentPage,
      totalPages,
      isEmpty: filteredPosts.length === 0,
    }))
  );

  readonly postsState$: Observable<PostsState> = combineLatest([
    this.apiState$,
    this.uiState$,
  ]).pipe(
    map(([apiState, uiState]) => ({
      posts: uiState.filteredPosts,
      isLoading: apiState.isLoading,
      isError: apiState.isError,
      isEmpty: uiState.isEmpty && !apiState.isLoading && !apiState.isError,
    }))
  );

  constructor() {
    this.initializeDataSync();
  }

  private initializeDataSync(): void {
    this.apiState$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((apiState) => {
      if (!apiState.isLoading && !apiState.isError) {
        this.allPosts.set(apiState.posts);
        this.filteredData.set(apiState.posts);
        this.setPage(1);
      }
    });
  }

  search(searchTerm: string): void {
    if (!searchTerm) {
      this.filteredData.set(this.allPosts());
      this.setPage(1);
      return;
    }

    const filteredData = this.allPosts().filter((post) => {
      return (
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });

    this.filteredData.set(filteredData);
    this.setPage(1);
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.setPage(this.currentPage() + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.setPage(this.currentPage() - 1);
    }
  }

  private setPage(page: number): void {
    this.currentPage.set(page);
  }
}
