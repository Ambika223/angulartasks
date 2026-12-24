import { Component, OnInit, Input, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipassenger } from 'src/app/shared/model/passinterface';
import { PassserviceService } from 'src/app/shared/services/passservice.service';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {
  @Input() passData!: Ipassenger

  @ViewChild('fullname') fullname!: ElementRef
  @Output() emitRemovePassenger: EventEmitter<number> = new EventEmitter<number>()


  isInEditMode: boolean = false
  constructor(private _passService: PassserviceService,
    private _matDiallog: MatDialog,
    private _snackBar: SnackbarService

  ) { }

  ngOnInit(): void {
    this.getpassArr()
  }


  getpassArr() {
    this._passService.getfetchArr()
  }

  onRemove(id: number) {
    let config = new MatDialogConfig()
    config.width = "400px";
    config.disableClose = true
    let matRef = this._matDiallog.open(GetConfirmComponent, config)
    matRef.afterClosed().subscribe((res) => {
      if (res) {
        this.emitRemovePassenger.emit(id)
        this._snackBar.showSuccessMsg(`The passenger with id ${this.passData.id} is removed Successfully`)

      }
    })
  }

  updatePass() {
    let updatedObj: Ipassenger = {
      ...this.passData,
      fullname: this.fullname.nativeElement.value
    }
    // console.log(updatedObj)
    this._passService.updatePassenger(updatedObj)
    this.isInEditMode = false;
    this._snackBar.showSuccessMsg(`The passenger with id ${this.passData.id} is updated Successfully`)
  }
}

