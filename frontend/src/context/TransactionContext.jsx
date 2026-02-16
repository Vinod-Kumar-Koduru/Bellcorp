import { createContext, useContext, useState } from 'react';
import api from '../api/axios';

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [filters, setFilters] = useState(() => {
        const saved = sessionStorage.getItem('filters');
        return saved ? JSON.parse(saved) : {
            search: '',
            category: 'All',
            startDate: '',
            endDate: '',
            minAmount: '',
            maxAmount: ''
        };
    });

    const fetchTransactions = async (reset = false) => {
        const currentPage = reset ? 1 : page;

        const { data } = await api.get('/transactions', {
            params: {
                page: currentPage,
                search: filters.search,
                category: filters.category,
                startDate: filters.startDate,
                endDate: filters.endDate,
                minAmount: filters.minAmount,
                maxAmount: filters.maxAmount
            }
        });

        if (reset) {
            setTransactions(data.data);
        } else {
            setTransactions((prev) => [...prev, ...data.data]);
        }

        setHasMore(currentPage < data.pages);
        setPage(currentPage + 1);
    };

    const updateFilters = (newFilters) => {
        setFilters(newFilters);
        sessionStorage.setItem('filters', JSON.stringify(newFilters));
    };

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                fetchTransactions,
                hasMore,
                filters,
                updateFilters,
                setTransactions
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
};

export const useTransactions = () => useContext(TransactionContext);
