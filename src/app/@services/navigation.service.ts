import { Injectable, OnInit } from '@angular/core';
import { BehaviorSubject,Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  private _currentView = new BehaviorSubject<string>('');
  currentView = this._currentView.asObservable();
  constructor() {}

  private currentViewSubject = new BehaviorSubject<string>('');

  // Public observable stream (read-only)
  currentView$: Observable<string> = this.currentViewSubject.asObservable();

  // Update the current view
  setCurrentView(view: string): void {
    this.currentViewSubject.next(view);
    this._currentView.next(view);
  }

  getCurrentView(): Observable<string> {
    return this.currentView;
  }
}
