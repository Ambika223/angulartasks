import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-passcount',
  templateUrl: './passcount.component.html',
  styleUrls: ['./passcount.component.scss']
})
export class PasscountComponent implements OnInit {
  @Input() checkIndate!: number
  @Input() totalcount!: number
  constructor() { }

  ngOnInit(): void {
  }

}
