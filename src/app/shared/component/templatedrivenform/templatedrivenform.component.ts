import { Component, OnInit, NgModule, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-templatedrivenform',
  templateUrl: './templatedrivenform.component.html',
  styleUrls: ['./templatedrivenform.component.scss']
})
export class TemplatedrivenformComponent implements OnInit {
  title = 'tdForm';
  @ViewChild('signUpForm') signUpForm!: NgForm
  constructor() { }

  ngOnInit(): void {
  }

  showStudent() {

  }
}
