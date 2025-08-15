import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <mat-drawer-container class="drawer-container">
      <mat-drawer #drawer mode="side" opened>
        <!-- Drawer content goes here -->
        <nav>
          <a mat-button routerLink="/">Home</a>
          <a mat-button routerLink="/sensors">Sensors</a>
          <a mat-button routerLink="/control-panel">Control Panel</a>
        </nav>
      </mat-drawer>

      <mat-drawer-content>
        <!-- Main content -->
        <div class="header-bar">
          <button class="material-symbols-outlined" (click)="drawer.toggle()">
            menu
          </button>
        </div>
        <router-outlet></router-outlet>
      </mat-drawer-content>
    </mat-drawer-container>
  `,
  styles: [
    `
      .drawer-container {
        height: 100vh;
      }
      mat-drawer {
        width: 250px;
        padding: 1rem;
        background: rgb(70, 70, 70);
      }
      nav a {
        display: block;
        margin-bottom: 1rem;
        color: white;
      }
      .header-bar {
        background: rgb(70, 70, 70);
        color: white;
        padding: 1rem;
        height: 15px;
      }
      .material-symbols-outlined {
        background: transparent;
        color: white;
        border: none;
        fontsize: 24pt;
      }
      .material-symbols-outlined:hover {
        cursor: pointer;
      }
    `,
  ],
})
export class AppComponent {
  title = 'Smart Greenhouse';
}
