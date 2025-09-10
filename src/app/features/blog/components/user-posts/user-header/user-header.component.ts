import { Component, Input } from '@angular/core';
import { GetUserResponseDTO } from '@/features/blog/models/dtos/http/user';

@Component({
  selector: 'app-user-header',
  templateUrl: './user-header.component.html',
})
export class UserHeaderComponent {
  @Input() userData: GetUserResponseDTO | null = null;
  @Input() isLoading: boolean = true;
}
