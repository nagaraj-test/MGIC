import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar/sidebar.component';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog/confirmation-dialog.component';
import { CurrencyFormatPipe } from './pipes/currency-format.pipe';
import { SnackbarComponent } from './components/snackbar/snackbar.component';



@NgModule({
  declarations: [
    NavbarComponent,
    SidebarComponent,
    ConfirmationDialogComponent,
    CurrencyFormatPipe,
    SnackbarComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
