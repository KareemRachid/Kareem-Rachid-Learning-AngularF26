
import { Component, inject, signal, computed } from '@angular/core';
import {
  PlayerListItem,
  PlayerEvent
} from '../player-list-item/player-list-item';
import { Player as PlayerService } from '../services/player';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { httpResource } from '@angular/common/http';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { Router } from '@angular/router';
import { Player, PlayerApiResponse } from '../player';
import { APP_CONFIG } from '../config/app-config';
@Component({
  imports: [
  PlayerListItem,
  MatProgressSpinnerModule,
  MatPaginatorModule,
  MatAutocompleteModule,
  MatFormFieldModule,
  MatInputModule
],
  selector: 'app-player-list',
  styleUrl: './player-list.css',
  templateUrl: './player-list.html'
})
export class PlayerList {
  private playerService = inject(PlayerService);
  private router = inject(Router);
private config = inject(APP_CONFIG);

searchTerm = signal('');

debouncedSearch = toSignal(
  toObservable(this.searchTerm).pipe(
    debounceTime(300),
    distinctUntilChanged()
  ),
  { initialValue: '' }
);

searchResource = httpResource<PlayerApiResponse>(() => {
  const term = this.debouncedSearch().trim();

  if (term.length < 2) {
    return undefined;
  }
  return `${this.config.apiBaseUrl}/searchplayers.php?p=${encodeURIComponent(term)}`;
});

suggestions = computed(() => {
  if (!this.searchResource.hasValue()) {
    return [];
  }

  return this.searchResource.value()?.player ?? [];
});

  players = this.playerService.players;
  loading = this.playerService.loading;
  error = this.playerService.error;

  realMadridPlayerCount = this.playerService.realMadridPlayerCount;

  pageIndex = signal(0);
  pageSize = signal(5);

  pagedPlayers = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();

    return this.players().slice(start, end);
});
  selectPlayer(player: Player) {
  this.playerService.cacheSearchPlayer(player);
  this.searchTerm.set('');
  this.router.navigate(['/players', player.idPlayer]);
}
  handlePageEvent(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
}

  handlePlayerEvent(event: PlayerEvent) {
    this.playerService.removePlayer(event.id);

    const lastPage = Math.max(
    0,
    Math.ceil(this.players().length / this.pageSize()) - 1
  );
  if (this.pageIndex() > lastPage) {
    this.pageIndex.set(lastPage);
  }
}
}
