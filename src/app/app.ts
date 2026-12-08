import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { EditGuard } from './services/edit-guard';
import { LoadingService } from './services/loading';
import { ErrorService } from './services/error';
import { PreferencesService } from './services/preferences';

@Component({
  selector: 'app-root',
  imports: [
  RouterLink,
  RouterOutlet,
  MatToolbarModule,
  MatSidenavModule,
  MatListModule,
  MatButtonModule,
  MatIconModule
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  editGuard = inject(EditGuard);
  loadingService = inject(LoadingService);
  errorService = inject(ErrorService);
  preferences = inject(PreferencesService);
  private breakpointObserver = inject(BreakpointObserver);

  isHandset = toSignal(
  this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map(result => result.matches)
  ),
  { initialValue: false }
);
  toggleEditing() {
    this.editGuard.toggleGuard();
  }

  dismissError() {
    this.errorService.clearError();
  }
}