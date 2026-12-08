
import {
  Component,
  ElementRef,
  OnInit,
  OnDestroy,
  afterNextRender,
  inject,
  input,
  effect,
  viewChild
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormControl,
  FormGroupDirective,
  NgForm
} from '@angular/forms';

import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ErrorStateMatcher } from '@angular/material/core';


import { Player as PlayerService } from '../services/player';
import { Player } from '../player';

import {
  noWhitespaceValidator,
  nameTeamValidator
} from '../validators/player-validators';

class TeamErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(
    control: FormControl | null,
    form: FormGroupDirective | NgForm | null
  ): boolean {
    const interacted = control?.touched || form?.submitted;

    return !!(
      interacted &&
      (
        control?.invalid ||
        control?.parent?.hasError('sameNameTeam') 
      )
    );
  }
  }

@Component({
  selector: 'app-player-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './player-form.html',
  styleUrl: './player-form.css'
})
export class PlayerForm implements OnInit, OnDestroy {
  id = input<string>();

  private fb = inject(FormBuilder);
  private playerService = inject(PlayerService);
  private router = inject(Router);

  teamErrorMatcher = new TeamErrorStateMatcher();


  playerNameInput =
    viewChild<ElementRef<HTMLInputElement>>('playerNameInput');

  isEditMode = false;
  private loadedPlayerId: string | null = null;

  playerForm = this.fb.nonNullable.group(
    {
      strPlayer: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          noWhitespaceValidator
        ]
      ],
      strNumber: [''],
      strPosition: ['Forward', Validators.required],
      strTeam: ['', Validators.required],
      strNationality: [''],
      strThumb: ['']
    },
    {
      validators: nameTeamValidator
    }
  );

  constructor() {
    effect(() => {
      const playerId = this.id();

      if (!playerId || this.loadedPlayerId === playerId) {
        return;
      }

      const existingPlayer =
        this.playerService.getPlayer(playerId);

      if (!existingPlayer) {
        return;
      }

      this.isEditMode = true;
      this.loadedPlayerId = playerId;

      this.playerForm.patchValue({
        strPlayer: existingPlayer.strPlayer,
        strNumber: existingPlayer.strNumber ?? '',
        strPosition: existingPlayer.strPosition ?? 'Forward',
        strTeam: existingPlayer.strTeam,
        strNationality: existingPlayer.strNationality ?? '',
        strThumb: existingPlayer.strThumb ?? ''
      });
    });

    afterNextRender(() => {
      this.playerNameInput()?.nativeElement.focus();
      console.log('Player name input focused');
    });
  }

  ngOnInit(): void {
    console.log('Player Form initialized');
  }

  ngOnDestroy(): void {
    console.log('Player Form destroyed');
  }

  onSubmit() {
    if (this.playerForm.invalid) {
      this.playerForm.markAllAsTouched();
      return;
    }

    const values = this.playerForm.getRawValue();

    const player: Player = {
      idPlayer: this.isEditMode
        ? this.id()!
        : crypto.randomUUID(),
      strPlayer: values.strPlayer,
      strNumber: values.strNumber || null,
      strPosition: values.strPosition || null,
      strTeam: values.strTeam,
      strNationality: values.strNationality || null,
      strThumb: values.strThumb || null
    };

    if (this.isEditMode) {
      this.playerService.updatePlayer(this.id()!, player);
      this.router.navigate(['/players', player.idPlayer]);
    } else {
      this.playerService.addPlayer(player);
      this.playerForm.reset();
      this.router.navigate(['/players']);
    }
  }
}
