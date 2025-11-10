import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaimFormComponent } from './claim-form/claim-form.component';
import { ClaimListComponent } from './claim-list/claim-list.component';



@NgModule({
  declarations: [
    ClaimFormComponent,
    ClaimListComponent
  ],
  imports: [
    CommonModule
  ]
})
export class ClaimsModule { }
