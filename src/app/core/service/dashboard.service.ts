import { Injectable } from '@angular/core';
import{ Dashboard } from '../models/dashboard';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor() { }

  getDashBoardData() :{values:Dashboard} {

    // Logic to fetch dashboard data from an API or database
    return  {
      values: {
        totalLoans: 12,
        activeClaims: 5,
        pendingPremiums: 3
      },
       
    };
  }
}
