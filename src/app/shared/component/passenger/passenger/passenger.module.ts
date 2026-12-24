import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PassdashboardComponent } from '../passdashboard/passdashboard.component';
import { PassCardComponent } from '../pass-card/pass-card.component';
import { PasscountComponent } from '../passcount/passcount.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [
    PassdashboardComponent,
    PassCardComponent,
    PasscountComponent,

  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatSnackBarModule,
    MatDividerModule,
    MatIconModule

  ],
  exports: [
    PassdashboardComponent,
    MatButtonModule,

  ]
})
export class PassengerModule { }
