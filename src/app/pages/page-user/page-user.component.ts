import { Component } from '@angular/core';
import { ListUsersComponent } from '../../components/list-users/list-users.component';
import { CreateOrUpdateUserComponent } from '../../components/create-or-update-user/create-or-update-user.component';

@Component({
  selector: 'app-page-user',
  imports: [ListUsersComponent, CreateOrUpdateUserComponent],
  templateUrl: './page-user.component.html',
  styleUrl: './page-user.component.css'
})
export class PageUserComponent {

}
