import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/shared/model/passinterface';
import { PassserviceService } from 'src/app/shared/services/passservice.service';

@Component({
  selector: 'app-passdashboard',
  templateUrl: './passdashboard.component.html',
  styleUrls: ['./passdashboard.component.scss']
})
export class PassdashboardComponent implements OnInit {
  passArr: Ipassenger[] = []
  checkInArr: Ipassenger[] = []
  constructor(private _passenger: PassserviceService) { }

  ngOnInit(): void {
    this.loadPassengers()
    this.loadCheckedInPassengers()
  }

  loadPassengers() {
    this.passArr = this._passenger.getfetchArr()
  }

  loadCheckedInPassengers() {
    this.checkInArr = this.passArr.filter(pass => pass.checkedIn)
  }

  onRemove(id: number) {
    let getIndex = this.passArr.findIndex(p => p.id === id)
    if (getIndex !== -1) {
      this.passArr.splice(getIndex, 1)
    }
    this.loadCheckedInPassengers()
  }
}
