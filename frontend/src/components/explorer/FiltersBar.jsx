import { useEffect, useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';

const FiltersBar = () => {
    const {
        filters,
        updateFilters,
        fetchTransactions
    } = useTransactions();

    const [localFilters, setLocalFilters] = useState(filters);

    /* ----------------------------------
       Debounce Search (Improves UX)
    ---------------------------------- */

    useEffect(() => {
        const delay = setTimeout(() => {
            updateFilters(localFilters);
            fetchTransactions(true);
        }, 500);

        return () => clearTimeout(delay);
    }, [localFilters.search]);

    /* ----------------------------------
       Immediate filter for dropdown/date
    ---------------------------------- */

    const handleChange = (e) => {
        const updated = {
            ...localFilters,
            [e.target.name]: e.target.value
        };

        setLocalFilters(updated);

        if (e.target.name !== 'search') {
            updateFilters(updated);
            fetchTransactions(true);
        }
    };

    /* ----------------------------------
       Reset Filters
    ---------------------------------- */

    const handleReset = () => {
        const resetFilters = {
            search: '',
            category: 'All',
            startDate: '',
            endDate: '',
            minAmount: '',
            maxAmount: ''
        };

        setLocalFilters(resetFilters);
        updateFilters(resetFilters);
        fetchTransactions(true);
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 items-center flex-wrap">
            {/* Search */}
            <div className="relative flex-grow w-full md:w-auto min-w-[200px]">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </div>
                <input
                    type="text"
                    name="search"
                    placeholder="Search transactions..."
                    value={localFilters.search || ''}
                    onChange={handleChange}
                    className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm"
                />
            </div>

            <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                {/* Category */}
                <select
                    name="category"
                    value={localFilters.category || 'All'}
                    onChange={handleChange}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white text-sm"
                >
                    <option value="All">All Categories</option>
                    <option value="Food">Food</option>
                    <option value="Rent">Rent</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Other">Other</option>
                </select>

                {/* Min Amount */}
                <input
                    type="number"
                    name="minAmount"
                    placeholder="Min $"
                    value={localFilters.minAmount || ''}
                    onChange={handleChange}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
                />

                {/* Max Amount */}
                <input
                    type="number"
                    name="maxAmount"
                    placeholder="Max $"
                    value={localFilters.maxAmount || ''}
                    onChange={handleChange}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
                />
            </div>

            <div className="flex gap-2 w-full md:w-auto items-center">
                {/* Start Date */}
                <input
                    type="date"
                    name="startDate"
                    value={localFilters.startDate || ''}
                    onChange={handleChange}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm text-gray-600"
                />
                <span className="text-gray-400">-</span>
                {/* End Date */}
                <input
                    type="date"
                    name="endDate"
                    value={localFilters.endDate || ''}
                    onChange={handleChange}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm text-gray-600"
                />
            </div>

            {/* Reset Button */}
            <button
                onClick={handleReset}
                className="ml-auto md:ml-0 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
                Reset Matches
            </button>
        </div>
    );
};

export default FiltersBar;
