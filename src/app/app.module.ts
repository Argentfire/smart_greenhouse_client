import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AngularMaterialModule } from './@modules/angular-material.module';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from './@components/navigation/navigation.component';
import { HomeComponent } from './@components/home/home.component';
import { SensorsComponent } from './@components/sensors/sensors.component';

@NgModule({
  bootstrap: [AppComponent],
  declarations: [AppComponent, HomeComponent, NavigationComponent],
  imports: [
    AppRoutingModule,
    AngularMaterialModule,
    CommonModule,
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    FormsModule,
    ToastrModule.forRoot(),
    MatIconModule,
  ],
  providers: [],
})
export class AppModule {}
