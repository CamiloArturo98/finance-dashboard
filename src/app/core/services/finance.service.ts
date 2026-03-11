import { computed, Injectable, signal } from '@angular/core';
import { FinancialSummary, Transaction } from '../models/finance.models';

@Injectable({providedIn: 'root'})
export class FinanceService {

  private _transactions = signal<Transaction[]>([
    {
      id          : '1',
      description : 'Salary',
      amount      : 3000,
      type        : 'Income',
      category    : 'Salary',
      date        : new Date('2026-03-09')
    },

    {
      id          : '2',
      description : 'House`s shops',
      amount      : 1000,
      type        : 'Expense',
      category    : 'Food',
      date        : new Date('2026-03-10')
    },

    {
      id          : '3',
      description : 'HBO max',
      amount      : 20,
      type        : 'Expense',
      category    : 'Entertainment',
      date        : new Date('2026-03-12')
    }
  ]);

  readonly summary = computed<FinancialSummary>( () => {

    const transactions = this._transactions();

    const totalIncome = transactions
    .filter( transaction => transaction.type === 'Income' )
    .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalExpenses = transactions
    .filter(transaction => transaction.type === 'Expense')
    .reduce(( sum, transaction ) => sum + transaction.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      balance : totalIncome - totalExpenses
    };

  } );

  readonly transactions = this._transactions.asReadonly();

  addTransaction( transaction: Omit<Transaction, 'id'> ): void {
    const newTransaction: Transaction = {
      ...transaction,
      id : crypto.randomUUID()
    };
    this._transactions.update( currentTransaction => [...currentTransaction,newTransaction] );
  }

}
