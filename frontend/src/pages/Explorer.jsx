import { useEffect, useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import TransactionItem from '../components/explorer/TransactionItem';
import TransactionFormModal from '../components/explorer/TransactionFormModal';
import FiltersBar from '../components/explorer/FiltersBar';

const Explorer = () => {
    const { transactions, fetchTransactions, hasMore } = useTransactions();

    useEffect(() => {
        fetchTransactions(true);
    }, []);

    useInfiniteScroll(fetchTransactions, hasMore);

    const [editingTransaction, setEditingTransaction] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleEdit = (transaction) => {
        setEditingTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingTransaction(null);
        setIsModalOpen(true);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <h2 className="text-3xl font-bold text-gray-800">Transaction Explorer</h2>
                <button
                    onClick={handleAdd}
                    className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
                >
                    <span className="text-xl leading-none font-bold">+</span> Add Transaction
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
                <FiltersBar />
            </div>

            <div className="space-y-4">
                {transactions.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
                        <div className="text-gray-400 text-6xl mb-4">🔍</div>
                        <p className="text-gray-500 text-lg font-medium">No transactions found</p>
                        <p className="text-gray-400 text-sm">Try adjusting your filters or add a new transaction.</p>
                    </div>
                ) : (
                    transactions.map((t) => (
                        <TransactionItem
                            key={t._id}
                            transaction={t}
                            onEdit={handleEdit}
                        />
                    ))
                )}
            </div>

            {!hasMore && transactions.length > 0 && (
                <div className="text-center py-8 text-gray-400 text-sm font-medium uppercase tracking-wide">
                    — End of list —
                </div>
            )}

            {hasMore && (
                <div className="text-center py-8">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary-500 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                    </div>
                </div>
            )}

            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setIsModalOpen(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                            <TransactionFormModal
                                onClose={() => setIsModalOpen(false)}
                                initialData={editingTransaction}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Explorer;
