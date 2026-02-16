import { useEffect } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { calculateSummary } from '../utils/calculateSummary';
import SummaryCard from '../components/dashboard/SummaryCard';

const Dashboard = () => {
    const { transactions, fetchTransactions } = useTransactions();

    useEffect(() => {
        if (transactions.length === 0) {
            fetchTransactions(true);
        }
    }, []);

    const { total, byCategory } = calculateSummary(transactions);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 animate-fade-in">Financial Overview</h2>

            <div className="mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <SummaryCard title="Total Expenses" value={total} color="indigo" />
            </div>

            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="bg-primary-100 p-1 rounded text-primary-600 text-sm">📊</span> Category Breakdown
                </h3>

                {Object.keys(byCategory).length === 0 ? (
                    <p className="text-gray-500 italic">No transactions available</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {Object.entries(byCategory).map(([category, amount], index) => (
                            <div key={category} className="animate-scale-in" style={{ animationDelay: `${0.2 + (index * 0.05)}s` }}>
                                <SummaryCard
                                    title={category}
                                    value={amount}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="mt-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="bg-primary-100 p-1 rounded text-primary-600 text-sm">🕒</span> Recent Transactions
                </h3>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {transactions.slice(0, 5).map((t, i) => (
                        <div key={t._id} className="border-b border-gray-50 p-4 flex justify-between items-center hover:bg-gray-50 transition-colors last:border-0">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-sm">
                                    {t.category.charAt(0)}
                                </div>
                                <div>
                                    <strong className="text-gray-900 block">{t.title}</strong>
                                    <span className="text-sm text-gray-500">
                                        {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </span>
                                </div>
                            </div>
                            <div className="font-bold text-gray-900 tabular-nums">
                                {formatCurrency(t.amount)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
