export interface Transaction {
  id          : string;
  description : string;
  amount      : number;
  type        : 'Income' | 'Expense';
  category    : TransactionCategory;
  date        : Date;
}

export type TransactionCategory =

  | 'Salary'
  | 'Food'
  | 'Transport'
  | 'Entertainment'
  | 'Health'
  | 'Other';

export interface FinancialSummary {
  totalIncome   : number;
  totalExpenses : number;
  balance       : number;
}
