import { Directive, input, output, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'askConfirmation()'
  }
})
export class Confirm {
  question = input('Are you sure?', {
    alias: 'appConfirm'
  });

  confirmed = output<void>();
  private dialog = inject(MatDialog);

  askConfirmation() {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: { message: this.question() }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.confirmed.emit();
      }
    });
  }
}