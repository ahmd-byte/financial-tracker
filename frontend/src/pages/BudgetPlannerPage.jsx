import { useState } from 'react';
import { motion } from 'framer-motion';

const BudgetPlannerPage = () => {
    const [budgets] = useState([
        { id: 1, category: 'Food', budget: 500, spent: 320, gradient: 'from-primary-light to-primary', icon: '🍔' },
        { id: 2, category: 'Transport', budget: 300, spent: 240, gradient: 'from-secondary-light to-secondary', icon: '🚗' },
        { id: 3, category: 'Entertainment', budget: 200, spent: 85, gradient: 'from-accent-light to-accent', icon: '🎬' },
        { id: 4, category: 'Utilities', budget: 150, spent: 145, gradient: 'from-primary to-primary-light', icon: '💡' },
        { id: 5, category: 'Shopping', budget: 400, spent: 320, gradient: 'from-secondary to-secondary-light', icon: '🛍️' },
    ]);

    const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
    const totalRemaining = totalBudget - totalSpent;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
    };

    return (
        <div className="min-h-screen">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-5xl font-bold text-gradient-premium mb-3">Budget Planner</h1>
                <p className="text-text-muted text-lg">Set and track budgets across different categories</p>
            </motion.div>

            {/* Summary Cards */}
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
                        <p className="text-text-muted text-sm uppercase tracking-wide mb-2">Total Budget</p>
                        <p className="text-4xl font-bold text-white">${totalBudget.toFixed(2)}</p>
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
                        <p className="text-text-muted text-sm uppercase tracking-wide mb-2">Total Spent</p>
                        <p className="text-4xl font-bold text-secondary">${totalSpent.toFixed(2)}</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`card-premium p-6 rounded-xl relative overflow-hidden`}
                >
                    <div className={`absolute inset-0 bg-gradient-to-br ${totalRemaining >= 0 ? 'from-accent-light to-accent' : 'from-red-400 to-red-600'} opacity-20`}></div>
                    <div className="relative z-10">
                        <p className="text-text-muted text-sm uppercase tracking-wide mb-2">Remaining</p>
                        <p className={`text-4xl font-bold ${totalRemaining >= 0 ? 'text-accent-light' : 'text-red-400'}`}>
                            ${totalRemaining.toFixed(2)}
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Budget Cards */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {budgets.map((budget) => {
                    const percentage = (budget.spent / budget.budget) * 100;
                    const remaining = budget.budget - budget.spent;

                    return (
                        <motion.div
                            key={budget.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.03, y: -5 }}
                            className="card-premium p-6 rounded-xl relative overflow-hidden"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${budget.gradient} opacity-10`}></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-white font-bold text-xl">{budget.category}</p>
                                        <p className="text-text-muted text-sm">Budget: ${budget.budget}</p>
                                    </div>
                                    <div className="text-5xl">{budget.icon}</div>
                                </div>

                                {/* Premium Progress Bar */}
                                <div className="bg-white/10 rounded-full h-3 mb-4 overflow-hidden relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(percentage, 100)}%` }}
                                        transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                                        className={`h-full bg-gradient-to-r ${budget.gradient} rounded-full`}
                                    />
                                </div>

                                {/* Stats */}
                                <div className="flex justify-between text-white text-sm mb-2">
                                    <span>Spent: ${budget.spent.toFixed(2)}</span>
                                    <span className={`font-semibold ${remaining < 0 ? 'text-red-400' : 'text-primary-light'}`}>
                                        {remaining >= 0 ? 'Remaining' : 'Over'}: ${Math.abs(remaining).toFixed(2)}
                                    </span>
                                </div>

                                {/* Percentage */}
                                <div className="text-center">
                                    <p className="text-white font-bold text-2xl opacity-90">{percentage.toFixed(0)}%</p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
};

export default BudgetPlannerPage;