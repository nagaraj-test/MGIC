import { Component, OnInit } from '@angular/core';
import{ Loan } from 'src/app/core/models/loan';
import { LoanService } from 'src/app/core/service/loan.service';

@Component({
  selector: 'app-loan-detail',
  templateUrl: './loan-detail.component.html',
  styleUrls: ['./loan-detail.component.css']
})


export class LoanDetailComponent implements OnInit {

  constructor(private loanservice :LoanService) { }

  listOfLoans:Loan[]=[];
  ngOnInit(): void {
    this.listOfLoans=this.loanservice.getCustomerLoans();

    
  }

}
