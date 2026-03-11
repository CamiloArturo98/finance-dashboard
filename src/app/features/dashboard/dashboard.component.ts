import { Component, inject } from '@angular/core';
import { FinanceService } from '../../core/services/finance.service';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard.component',
  imports: [
    CurrencyPipe,
    DatePipe
  ],
  templateUrl: './dashboard.component.html',
})
export default class DashboardComponent {
  financeService = inject( FinanceService );

  savingsRate() {
    const { totalIncome, totalExpenses } = this.financeService.summary();
    if ( totalIncome === 0 ) return 0;
    return Math.round( ((totalIncome - totalExpenses) / totalIncome) * 100 )
  }

  getCategory( category: string ): string {
    const emojis: Record< string, string > = {
      Salary        : '💼'   ,
      Food          : '🏪'   ,
      Transport     : '🚌'   ,
      Entertainment : '🍿'   ,
      Health        : '🍎'   ,
      Other         : '📦'
    };
    return emojis[category] ?? '📦';
  }
}
