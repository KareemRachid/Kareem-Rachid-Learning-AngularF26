
import { Component, inject, signal, computed } from '@angular/core';
import {
  PlayerListItem,
  PlayerEvent
} from '../player-list-item/player-list-item';
import { Player as PlayerService } from '../services/player';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [PlayerListItem, MatProgressSpinnerModule, MatPaginatorModule],
  selector: 'app-player-list',
  styleUrl: './player-list.css',
  templateUrl: './player-list.html'
})
export class PlayerList {
  private playerService = inject(PlayerService);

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
