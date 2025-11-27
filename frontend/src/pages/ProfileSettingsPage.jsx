import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../components/Button';

const ProfileSettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [editMode, setEditMode] = useState(false);
    const { register, handleSubmit } = useForm({
        defaultValues: {
            firstName: 'Ahmad',
            lastName: 'Syafi',
            email: 'ahmad@example.com',
            phone: '+1234567890',
        },
    });

    const [profile, setProfile] = useState({
        firstName: 'Ahmad',
        lastName: 'Syafi',
        email: 'ahmad@example.com',
        phone: '+1234567890',
        joinDate: 'January 2024',
        avatar: '👤',
    });

    const settings = [
        { label: 'Currency', icon: '💱', options: ['USD', 'EUR', 'GBP', 'INR'], current: 'USD' },
        { label: 'Theme', icon: '🎨', options: ['Dark', 'Light', 'Auto'], current: 'Dark' },
        { label: 'Notifications', icon: '🔔', options: ['On', 'Off'], current: 'On' },
    ];

    const onSubmit = (data) => {
        setProfile({ ...profile, ...data });
        setEditMode(false);
        toast.success('Profile updated successfully!');
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: '👤' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
        { id: 'security', label: 'Security', icon: '🔒' },
    ];

    return (
        <div className="min-h-screen">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-5xl font-bold text-gradient-premium mb-3">Profile & Settings</h1>
                <p className="text-text-muted text-lg">Manage your account and application preferences</p>
            </motion.div>

            {/* Tab Navigation */}
            <div className="flex gap-2 mb-8 premium-glass p-1 rounded-xl w-fit">
                {tabs.map((tab) => (
                    <motion.button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${activeTab === tab.id
                                ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-glow'
                                : 'text-text-muted hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <span>{tab.icon}</span>
                        {tab.label}
                    </motion.button>
                ))}
            </div>

            {/* Profile Tab */}
            <AnimatePresence mode="wait">
                {activeTab === 'profile' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6"
                    >
                        {/* Profile Card */}
                        <motion.div
                            whileHover={{ scale: 1.02, y: -5 }}
                            className="card-premium p-8 rounded-xl relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-primary opacity-20"></div>
                            <div className="relative z-10 flex items-center gap-6 mb-6">
                                <div className="text-7xl">{profile.avatar}</div>
                                <div>
                                    <h2 className="text-3xl font-bold text-white">{profile.firstName} {profile.lastName}</h2>
                                    <p className="text-text-muted">Joined {profile.joinDate}</p>
                                </div>
                            </div>
                            <Button
                                onClick={() => setEditMode(!editMode)}
                                variant="premium"
                            >
                                {editMode ? 'Cancel' : 'Edit Profile'}
                            </Button>
                        </motion.div>

                        {/* Edit Form or Info */}
                        <AnimatePresence mode="wait">
                            {editMode ? (
                                <motion.form
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onSubmit={handleSubmit(onSubmit)}
                                    className="premium-glass p-6 rounded-xl space-y-4"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input
                                            {...register('firstName')}
                                            placeholder="First Name"
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium"
                                        />
                                        <input
                                            {...register('lastName')}
                                            placeholder="Last Name"
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium"
                                        />
                                    </div>
                                    <input
                                        {...register('email')}
                                        type="email"
                                        placeholder="Email"
                                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium"
                                    />
                                    <input
                                        {...register('phone')}
                                        placeholder="Phone"
                                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium"
                                    />
                                    <Button type="submit" className="w-full" variant="premium" size="lg">
                                        Save Changes
                                    </Button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                    {[
                                        { label: 'Email', value: profile.email, icon: '📧' },
                                        { label: 'Phone', value: profile.phone, icon: '📱' },
                                    ].map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ scale: 1.03, y: -5 }}
                                            className="card-premium p-6 rounded-xl"
                                        >
                                            <p className="text-text-muted text-sm flex items-center gap-2 mb-2">
                                                <span className="text-xl">{item.icon}</span>
                                                {item.label}
                                            </p>
                                            <p className="text-white font-semibold text-lg">{item.value}</p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-4"
                    >
                        {settings.map((setting, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.02, x: 10 }}
                                className="card-premium p-6 rounded-xl flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="text-4xl">{setting.icon}</div>
                                    <p className="font-semibold text-white text-lg">{setting.label}</p>
                                </div>
                                <select
                                    defaultValue={setting.current}
                                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                                >
                                    {setting.options.map((opt) => (
                                        <option key={opt} value={opt} className="bg-background-paper">
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-4"
                    >
                        {[
                            { title: 'Change Password', desc: 'Update your password regularly', icon: '🔐', gradient: 'from-primary-light to-primary' },
                            { title: 'Two-Factor Authentication', desc: 'Add an extra layer of security', icon: '🔑', gradient: 'from-secondary-light to-secondary' },
                            { title: 'Login History', desc: 'View recent login activities', icon: '📋', gradient: 'from-accent-light to-accent' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.02, x: 10 }}
                                className="card-premium p-6 rounded-xl cursor-pointer relative overflow-hidden"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-10`}></div>
                                <div className="relative z-10 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="text-4xl">{item.icon}</div>
                                        <div>
                                            <p className="font-semibold text-lg text-white">{item.title}</p>
                                            <p className="text-text-muted text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                    <Button variant="premium">
                                        Manage
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProfileSettingsPage;