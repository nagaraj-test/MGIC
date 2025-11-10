 
 export interface Loan {
  loanId: string;
  type: string;
  amount: number;
  interest: number;
  durationMonths: number;
  status: string;
  appliedOn: string;
}