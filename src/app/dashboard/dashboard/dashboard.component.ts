import { Component, OnInit } from '@angular/core';
import { DashboardService } from 'src/app/core/service/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(private dashboadservice : DashboardService) { }
   totalLoans!: number;
   activeClaims!: number;
   pendingPremiums!: number;
  ngOnInit(): void {
    console.log('Dashboard Component Loaded');
    const data = this.dashboadservice.getDashBoardData();
    this.totalLoans = data.values.totalLoans;
    this.activeClaims = data.values.activeClaims;
    this.pendingPremiums = data.values.pendingPremiums;
    console.log('Dashboard Data:', data);
  }

}
