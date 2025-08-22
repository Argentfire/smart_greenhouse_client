import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationService } from '../../@services/navigation.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent implements OnInit, OnDestroy {
  currentView?: string;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private navigationService: NavigationService
  ) {
    this.currentView = '';
  }
  ngOnInit() {
    this.navigationService.currentView.subscribe((view) => {
      this.currentView = view;
    });

    // this.navigationService.getCurrentView().subscribe(view => {
    //   debugger
    // });
  }

  ngOnDestroy(): void {
  }
}
