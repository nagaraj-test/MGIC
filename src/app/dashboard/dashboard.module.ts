import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SharedModule } from '../shared/shared.module';
// import { MatCardModule } from "@angular/material/card";
import { MaterialModule } from '../shared/material/material.module';


@NgModule({
  declarations: [
    DashboardComponent,
    
  ],
  imports: [
    CommonModule,
    SharedModule,
    DashboardRoutingModule,
    MaterialModule
]
})
export class DashboardModule { }
