
import React, { useState } from 'react';
import { IngredientEntry, Page } from './types';
import { PlusCircleIcon, TableCellsIcon, ArrowLeftIcon, ArrowRightIcon } from './components/Icons';

// Form Component
const IngredientFormComponent: React.FC<{
    addEntry: (entry: Omit<IngredientEntry, 'id'>) => void;
    navigateToTable: () => void;
    entryCount: number;
}> = ({ addEntry, navigateToTable, entryCount }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validation
        if (!name.trim() || !amount.trim()) {
            setError('All fields are required.');
            return;
        }
        
        setError(null);
        addEntry({ name, amount });
        
        // Reset form
        setName('');
        setAmount('');
    };

    return (
        <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Enter Ingredient Details</h2>
                <button
                    onClick={navigateToTable}
                    className="flex items-center gap-x-2 bg-slate-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-600 transition-colors transform active:scale-95"
                >
                    <span>View Ingredients ({entryCount})</span>
                    <ArrowRightIcon className="w-5 h-5" />
                </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Ingredient Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., All-Purpose Flour"
                        className="w-full bg-slate-900/80 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                    />
                </div>
                 <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-slate-300 mb-2">Amount</label>
                    <input
                        type="text"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="e.g., 2 cups"
                        className="w-full bg-slate-900/80 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                    />
                </div>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <div className="pt-2">
                     <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-x-2 bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-500 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500"
                    >
                        <PlusCircleIcon className="w-6 h-6" />
                        Add Ingredient
                    </button>
                </div>
            </form>
        </div>
    );
};

// Table Component
const IngredientTableComponent: React.FC<{
    entries: IngredientEntry[];
    navigateToForm: () => void;
}> = ({ entries, navigateToForm }) => {
    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Ingredient List</h2>
                <button
                    onClick={navigateToForm}
                    className="flex items-center gap-x-2 bg-slate-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-600 transition-colors transform active:scale-95"
                >
                    <ArrowLeftIcon className="w-5 h-5" />
                    <span>Back to Form</span>
                </button>
            </div>
            <div className="bg-slate-900/60 border border-slate-700 rounded-lg overflow-hidden">
                {entries.length > 0 ? (
                    <table className="w-full text-left">
                        <thead className="bg-slate-800">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-slate-300 uppercase tracking-wider">Ingredient</th>
                                <th className="p-4 text-sm font-semibold text-slate-300 uppercase tracking-wider">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {entries.map((entry) => (
                                <tr key={entry.id} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="p-4 text-slate-200">{entry.name}</td>
                                    <td className="p-4 text-slate-200">{entry.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="text-center p-12">
                         <TableCellsIcon className="w-12 h-12 mx-auto text-slate-500 mb-4" />
                         <h3 className="text-lg font-semibold text-slate-300">No Ingredients Yet</h3>
                         <p className="text-slate-500 mt-1">Ingredients you add from the form will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};


// Main App Component
const App: React.FC = () => {
    const [page, setPage] = useState<Page>('form');
    const [entries, setEntries] = useState<IngredientEntry[]>([]);

    const addEntry = (entry: Omit<IngredientEntry, 'id'>) => {
        setEntries(prevEntries => [...prevEntries, { ...entry, id: Date.now() }]);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
            <div className="w-full max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">Recipe Ingredient Collector</h1>
                    <p className="mt-2 text-lg text-slate-400">A simple tool to list ingredients for your recipe.</p>
                </header>

                <main className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-700">
                    {page === 'form' ? (
                        <IngredientFormComponent 
                            addEntry={addEntry} 
                            navigateToTable={() => setPage('table')} 
                            entryCount={entries.length} 
                        />
                    ) : (
                        <IngredientTableComponent 
                            entries={entries} 
                            navigateToForm={() => setPage('form')} 
                        />
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;
