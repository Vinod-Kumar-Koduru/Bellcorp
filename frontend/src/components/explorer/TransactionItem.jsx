import formatCurrency from '../../utils/formatCurrency';
import api from '../../api/axios';
import { useTransactions } from '../../context/TransactionContext';

const TransactionItem = ({ transaction, onEdit }) => {
    const { setTransactions } = useTransactions();

    const handleDelete = async () => {
        if (!window.confirm('Delete this transaction?')) return;

        await api.delete(`/transactions/${transaction._id}`);

        setTransactions(prev =>
            prev.filter(t => t._id !== transaction._id)
        );
    };

    return (
        <div className="bg-white rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-gray-200/60 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:border-primary-100 hover:scale-[1.005] active:scale-[0.995] transition-all duration-200 group cursor-default">
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-primary-700 transition-colors">{transaction.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                        {transaction.category}
                    </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                        <span className="text-gray-400">📅</span> {new Date(transaction.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                    {transaction.notes && (
                        <>
                            <span className="text-gray-300">•</span>
                            <span className="italic truncate max-w-xs text-gray-400">{transaction.notes}</span>
                        </>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xl font-bold text-gray-900 tabular-nums tracking-tight">
                    {formatCurrency(transaction.amount)}
                </span>

                <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onEdit(transaction)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                        title="Edit"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                    </button>
                    <button
                        onClick={handleDelete}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Delete"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TransactionItem;
