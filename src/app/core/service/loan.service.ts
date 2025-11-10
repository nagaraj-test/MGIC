import { Injectable } from '@angular/core';
import { Loan } from '../models/loan';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

  constructor() { }
  getCustomerLoans():Loan[] {
    return myloans;
  }

   
}

 

const myloans:Loan[]=
[
  {
    "loanId": "LN1001",
    "type": "Home Loan",
    "amount": 1850000,
    "interest": 8.2,
    "durationMonths": 240,
    "status": "Approved",
    "appliedOn": "2024-10-12T11:25:00Z"
  },
  {
    "loanId": "LN1002",
    "type": "Car Loan",
    "amount": 650000,
    "interest": 9.5,
    "durationMonths": 60,
    "status": "Pending",
    "appliedOn": "2024-11-01T09:10:00Z"
  },
  {
    "loanId": "LN1003",
    "type": "Personal Loan",
    "amount": 200000,
    "interest": 12.8,
    "durationMonths": 36,
    "status": "Rejected",
    "appliedOn": "2024-11-15T17:45:00Z"
  },
  {
    "loanId": "LN1004",
    "type": "Education Loan",
    "amount": 450000,
    "interest": 10.0,
    "durationMonths": 84,
    "status": "Approved",
    "appliedOn": "2024-09-20T14:50:00Z"
  },
  {
    "loanId": "LN1005",
    "type": "Home Loan",
    "amount": 2250000,
    "interest": 7.9,
    "durationMonths": 180,
    "status": "Approved",
    "appliedOn": "2024-12-05T08:40:00Z"
  },
  {
    "loanId": "LN1006",
    "type": "Business Loan",
    "amount": 1200000,
    "interest": 11.4,
    "durationMonths": 120,
    "status": "Pending",
    "appliedOn": "2024-12-18T16:15:00Z"
  },
  {
    "loanId": "LN1007",
    "type": "Personal Loan",
    "amount": 300000,
    "interest": 13.5,
    "durationMonths": 48,
    "status": "Approved",
    "appliedOn": "2025-01-03T10:00:00Z"
  },
  {
    "loanId": "LN1008",
    "type": "Car Loan",
    "amount": 720000,
    "interest": 9.8,
    "durationMonths": 72,
    "status": "Rejected",
    "appliedOn": "2025-01-06T12:30:00Z"
  },
  {
    "loanId": "LN1009",
    "type": "Home Loan",
    "amount": 1600000,
    "interest": 8.0,
    "durationMonths": 240,
    "status": "Pending",
    "appliedOn": "2024-12-28T09:55:00Z"
  },
  {
    "loanId": "LN1010",
    "type": "Personal Loan",
    "amount": 180000,
    "interest": 14.2,
    "durationMonths": 24,
    "status": "Approved",
    "appliedOn": "2025-01-10T15:20:00Z"
  },
  {
    "loanId": "LN1011",
    "type": "Education Loan",
    "amount": 380000,
    "interest": 9.9,
    "durationMonths": 96,
    "status": "Rejected",
    "appliedOn": "2024-10-30T10:35:00Z"
  },
  {
    "loanId": "LN1012",
    "type": "Business Loan",
    "amount": 900000,
    "interest": 10.8,
    "durationMonths": 84,
    "status": "Approved",
    "appliedOn": "2024-12-11T14:00:00Z"
  },
  {
    "loanId": "LN1013",
    "type": "Car Loan",
    "amount": 580000,
    "interest": 9.3,
    "durationMonths": 48,
    "status": "Pending",
    "appliedOn": "2025-01-12T11:45:00Z"
  },
  {
    "loanId": "LN1014",
    "type": "Home Loan",
    "amount": 2100000,
    "interest": 7.8,
    "durationMonths": 300,
    "status": "Approved",
    "appliedOn": "2024-11-25T13:00:00Z"
  },
  {
    "loanId": "LN1015",
    "type": "Personal Loan",
    "amount": 250000,
    "interest": 13.0,
    "durationMonths": 36,
    "status": "Pending",
    "appliedOn": "2025-01-14T09:05:00Z"
  }
]