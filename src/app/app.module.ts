import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';

import { TemplatedrivenformComponent } from './shared/component/templatedrivenform/templatedrivenform.component';
import { AppRoutingModule } from './app.routing';
import { ReactiveformComponent } from './shared/component/reactiveform/reactiveform.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassengerModule } from './shared/component/passenger/passenger/passenger.module';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,

    TemplatedrivenformComponent,
    ReactiveformComponent,
    GetConfirmComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    PassengerModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
