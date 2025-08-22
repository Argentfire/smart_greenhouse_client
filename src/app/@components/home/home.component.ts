import { Component } from '@angular/core';
import { NavigationService } from '../../@services/navigation.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  constructor(private navigationService: NavigationService) {
    this.navigationService.setCurrentView('Home');
  }
}
