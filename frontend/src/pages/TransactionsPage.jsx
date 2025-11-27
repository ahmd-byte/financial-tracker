import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Button from '../components/Button';

const TransactionsPage = () => {
    const [transactions] = useState([
        { id: 1, name: 'Salary', amount: 2500, type: 'income', date: '2024-11-20', category: 'Salary' },
        { id: 2, name: 'Grocery', amount: -45.50, type: 'expense', date: '2024-11-19', category: 'Food' },
        { id: 3, name: 'Netflix', amount: -15.99, type: 'expense', date: '2024-11-18', category: 'Entertainment' },
        { id: 4, name: 'Gas', amount: -60, type: 'expense', date: '2024-11-17', category: 'Transport' },
        { id: 5, name: 'Freelance Work', amount: 500, type: 'income', date: '2024-11-16', category: 'Income' },
    ]);
    const [filter, setFilter] = useState('all');
    const [expandedId, setExpandedId] = useState(null);

    const chartData = [
        { date: 'Nov 16', balance: 2500 },
        { date: 'Nov 17', balance: 2440 },
        { date: 'Nov 18', balance: 2424 },
        { date: 'Nov 19', balance: 2378 },
        { date: 'Nov 20', balance: 4878 },
    ];

    const filteredTransactions = transactions.filter(t =>
        filter === 'all' ? true : t.type === filter
    );

    const stats = {
        totalIncome: transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
        totalExpense: Math.abs(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)),
    };

    return (
        <div className="min-h-screen">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-5xl font-bold text-gradient-premium mb-3">Transactions</h1>
                <p className="text-text-muted text-lg">Track and manage all your financial transactions</p>
            </motion.div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="card-premium p-6 rounded-xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-primary opacity-20"></div>
                    <div className="relative z-10">
                        <p className="text-text-muted text-sm uppercase tracking-wide mb-2">Total Income</p>
                        <p className="text-4xl font-bold text-primary-light">+${stats.totalIncome.toFixed(2)}</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="card-premium p-6 rounded-xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary-light to-secondary opacity-20"></div>
                    <div className="relative z-10">
                        <p className="text-text-muted text-sm uppercase tracking-wide mb-2">Total Expense</p>
                        <p className="text-4xl font-bold text-secondary">-${stats.totalExpense.toFixed(2)}</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="card-premium p-6 rounded-xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-light to-accent opacity-20"></div>
                    <div className="relative z-10">
                        <p className="text-text-muted text-sm uppercase tracking-wide mb-2">Net Balance</p>
                        <p className="text-4xl font-bold text-white">${(stats.totalIncome - stats.totalExpense).toFixed(2)}</p>
                    </div>
                </motion.div>
            </div>

            {/* Balance Chart */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="premium-glass p-6 rounded-xl mb-8"
            >
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                    <span className="mr-2">📈</span>
                    Balance Trend
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="date" stroke="#94A3B8" />
                        <YAxis stroke="#94A3B8" />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                                border: '1px solid rgba(245, 158, 11, 0.3)',
                                borderRadius: '8px',
                                color: '#F8FAFC'
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="balance"
                            stroke="#34D399"
                            strokeWidth={3}
                            dot={{ fill: '#F59E0B', r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Filter Buttons */}
            <div className="flex gap-3 mb-6 flex-wrap">
                {['all', 'income', 'expense'].map(type => (
                    <Button
                        key={type}
                        onClick={() => setFilter(type)}
                        className="px-6 py-2 rounded-full"
                        variant={filter === type ? 'primary' : 'outline'}
                    >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Button>
                ))}
            </div>

            {/* Transactions List */}
            <div className="space-y-3">
                <AnimatePresence>
                    {filteredTransactions.map((transaction, index) => (
                        <motion.div
                            key={transaction.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, x: 10 }}
                            onClick={() => setExpandedId(expandedId === transaction.id ? null : transaction.id)}
                            className="card-premium p-5 rounded-lg cursor-pointer"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <p className="font-semibold text-white text-lg">{transaction.name}</p>
                                    <p className="text-text-muted text-sm">{transaction.date}</p>
                                </div>
                                <p className={`text-2xl font-bold ${transaction.type === 'income'
                                        ? 'text-primary-light'
                                        : 'text-secondary'
                                    }`}>
                                    {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                                </p>
                            </div>
                            <AnimatePresence>
                                {expandedId === transaction.id && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mt-4 pt-4 border-t border-white/10"
                                    >
                                        <p className="text-sm text-text-muted">
                                            <span className="font-semibold text-white">Category:</span> {transaction.category}
                                        </p>
                                        <p className="text-sm mt-2 text-text-muted">
                                            <span className="font-semibold text-white">Type:</span> {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default TransactionsPage;