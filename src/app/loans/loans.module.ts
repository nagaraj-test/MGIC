import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoansRoutingModule } from './loans-routing.module';
import { LoanListComponent } from './loan-list/loan-list.component';
import { LoanFormComponent } from './loan-form/loan-form.component';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';
import { MaterialModule } from '../shared/material/material.module';


@NgModule({
  declarations: [
    LoanListComponent,
    LoanFormComponent,
    LoanDetailComponent
  ],
  imports: [
    CommonModule,
    LoansRoutingModule,
    MaterialModule
  ]
})
export class LoansModule { }
