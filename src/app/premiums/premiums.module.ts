import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalculatePremiumComponent } from './calculate-premium/calculate-premium.component';
import { ClaimsComponent } from './claims/claims.component';



@NgModule({
  declarations: [
    CalculatePremiumComponent,
    ClaimsComponent
  ],
  imports: [
    CommonModule
  ]
})
export class PremiumsModule { }
