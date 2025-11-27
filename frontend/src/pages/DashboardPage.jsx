import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DashboardPage = () => {
    const [selectedCard, setSelectedCard] = useState(null);

    // Sample data for charts
    const incomeExpenseData = [
        { month: 'Jan', income: 4000, expense: 2400 },
        { month: 'Feb', income: 3000, expense: 1398 },
        { month: 'Mar', income: 2000, expense: 9800 },
        { month: 'Apr', income: 2780, expense: 3908 },
        { month: 'May', income: 1890, expense: 4800 },
        { month: 'Jun', income: 2390, expense: 3800 },
    ];

    const categoryData = [
        { name: 'Food', value: 400, color: '#34D399' },
        { name: 'Transport', value: 300, color: '#F59E0B' },
        { name: 'Entertainment', value: 300, color: '#10B981' },
        { name: 'Utilities', value: 200, color: '#FBBF24' },
    ];

    const stats = [
        {
            title: 'Total Income',
            amount: '$15,000',
            gradient: 'from-primary-light via-primary to-primary-dark',
            icon: '📈'
        },
        {
            title: 'Total Expense',
            amount: '$8,450',
            gradient: 'from-accent-light via-accent to-accent-dark',
            icon: '💸'
        },
        {
            title: 'Total Savings',
            amount: '$6,550',
            gradient: 'from-secondary-light via-secondary to-secondary-dark',
            icon: '🏦'
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 12,
            },
        },
    };

    return (
        <div className="min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-5xl font-bold text-gradient-premium mb-3">Financial Dashboard</h1>
                <p className="text-text-muted text-lg">Welcome back! Here's your financial overview</p>
            </motion.div>

            {/* Statistics Cards */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            >
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -5 }}
                        onClick={() => setSelectedCard(index)}
                        className={`card-premium p-6 rounded-xl cursor-pointer relative overflow-hidden`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-20`}></div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-text-muted text-sm font-medium uppercase tracking-wide">{stat.title}</p>
                                <div className="text-4xl">{stat.icon}</div>
                            </div>
                            <p className="text-4xl font-bold text-white mb-2">{stat.amount}</p>
                            {selectedCard === index && (
                                <motion.div
                                    layoutId="selectedIndicator"
                                    className="h-1 bg-gradient-to-r from-secondary-light to-secondary rounded-full mt-4"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Income vs Expense Chart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="premium-glass p-6 rounded-xl"
                >
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                        <span className="mr-2">📊</span>
                        Income vs Expense
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={incomeExpenseData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="month" stroke="#94A3B8" />
                            <YAxis stroke="#94A3B8" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                                    border: '1px solid rgba(245, 158, 11, 0.3)',
                                    borderRadius: '8px',
                                    color: '#F8FAFC'
                                }}
                            />
                            <Legend />
                            <Bar dataKey="income" fill="#34D399" radius={[8, 8, 0, 0]} />
                            <Bar dataKey="expense" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Expense by Category */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="premium-glass p-6 rounded-xl"
                >
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                        <span className="mr-2">🍕</span>
                        Expense by Category
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, value }) => `${name}: $${value}`}
                                outerRadius={90}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                                    border: '1px solid rgba(245, 158, 11, 0.3)',
                                    borderRadius: '8px',
                                    color: '#F8FAFC'
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* Recent Transactions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="premium-glass p-6 rounded-xl"
            >
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <span className="mr-2">📝</span>
                    Recent Transactions
                </h2>
                <div className="space-y-3">
                    {[
                        { name: 'Grocery Store', amount: '-$45.50', category: 'Food', isIncome: false },
                        { name: 'Salary Deposit', amount: '+$2,500', category: 'Income', isIncome: true },
                        { name: 'Netflix Subscription', amount: '-$15.99', category: 'Entertainment', isIncome: false },
                        { name: 'Electricity Bill', amount: '-$120', category: 'Utilities', isIncome: false },
                    ].map((transaction, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                            whileHover={{ x: 10, scale: 1.02 }}
                            className="card-premium flex items-center justify-between p-4 rounded-lg"
                        >
                            <div>
                                <p className="font-semibold text-white text-lg">{transaction.name}</p>
                                <p className="text-text-muted text-sm">{transaction.category}</p>
                            </div>
                            <p className={`text-xl font-bold ${transaction.isIncome
                                    ? 'text-primary-light'
                                    : 'text-secondary'
                                }`}>
                                {transaction.amount}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default DashboardPage;