import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './@components/home/home.component';
import { SensorsComponent } from './@components/sensors/sensors.component';
import { SensorDetailsComponent } from './@components/sensors/sensor-details/sensor-details.component';
import { ControlPanelComponent } from './@components/controlPanel/control-panel/control-panel.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'sensors', component: SensorsComponent },
  { path: 'sensor-details', component: SensorDetailsComponent },
  { path: 'control-panel', component: ControlPanelComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
