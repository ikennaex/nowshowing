// components/TransactionsPanel.jsx
import React from 'react';
import TransactionRow from './TransactionRow';

export default function TransactionsPanel({ transactions = [] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-hairline bg-panel">
      <div className="flex items-center justify-between border-b border-hairline px-[18px] py-3.5">
        <h2 className="font-display text-sm font-semibold text-slate-100">Recent Transactions</h2>
        <span className="font-mono text-xs text-muted">{transactions.length}</span>
      </div>
      <div className="max-h-[520px] overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="px-[18px] py-8 text-center text-sm text-muted">No transactions yet.</div>
        ) : (
          transactions.map((tx) => <TransactionRow key={tx._id} tx={tx} />)
        )}
      </div>
    </div>
  );
}
