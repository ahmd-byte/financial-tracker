import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Button from '../../components/Button';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const password = watch('password', '');

  // Function to determine password strength
  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length > 7) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/\d/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;

    switch (strength) {
      case 0: return { text: 'Very Weak', color: 'text-red-400', value: 25, bgColor: 'bg-red-500' };
      case 1: return { text: 'Weak', color: 'text-orange-400', value: 50, bgColor: 'bg-orange-500' };
      case 2: return { text: 'Moderate', color: 'text-yellow-400', value: 75, bgColor: 'bg-yellow-500' };
      case 3: return { text: 'Good', color: 'text-primary-light', value: 90, bgColor: 'bg-primary' };
      case 4: return { text: 'Strong', color: 'text-primary-light font-bold', value: 100, bgColor: 'bg-primary-light' };
      default: return { text: '', color: '', value: 0, bgColor: '' };
    }
  };

  const passwordStrength = getPasswordStrength(password);

  const onSubmit = async (data) => {
    setIsLoading(true);
    console.log('Register attempt with:', data);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const success = Math.random() > 0.5;

    if (success) {
      toast.success('Registration successful! Please log in.');
      setTimeout(() => { navigate('/login'); }, 1000);
    } else {
      toast.error('Registration failed. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-mesh opacity-60"></div>
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 gradient-radial-premium opacity-40"
        style={{ backgroundSize: '200% 200%' }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Premium Glass Card */}
        <div className="premium-glass rounded-2xl p-8 shadow-premium">
          {/* Header Section */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block text-6xl mb-4"
            >
              💰
            </motion.div>
            <h2 className="text-4xl font-bold text-gradient-premium mb-2">Create Your Account</h2>
            <p className="text-text-muted">Start managing your finances today</p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-white">Full Name</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register('name', { required: 'Name is required' })}
                  className={`w-full px-4 py-3 rounded-lg bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'
                    } text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium`}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5 text-text-muted">
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z"></path>
                  </svg>
                </div>
              </div>
              {errors.name && (<p className="text-red-400 text-sm mt-1">{errors.name.message}</p>)}
            </div>

            {/* Email Field */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-white">Email</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="your@example.com"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className={`w-full px-4 py-3 rounded-lg bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'
                    } text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium`}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5 text-text-muted">
                    <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z"></path>
                    <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z"></path>
                  </svg>
                </div>
              </div>
              {errors.email && (<p className="text-red-400 text-sm mt-1">{errors.email.message}</p>)}
            </div>

            {/* Password Field */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-semibold text-white">Password</span>
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 8, message: 'Password must be at least 8 characters' },
                  })}
                  className={`w-full px-4 py-3 rounded-lg bg-white/5 border ${errors.password ? 'border-red-500' : 'border-white/10'
                    } text-white placeholder-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all input-premium`}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5 text-text-muted">
                    <path fillRule="evenodd" d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
              {errors.password && (<p className="text-red-400 text-sm mt-1">{errors.password.message}</p>)}

              {/* Password Strength Meter */}
              {password && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${passwordStrength.bgColor} transition-all duration-300`}
                      initial={{ width: 0 }}
                      animate={{ width: `${passwordStrength.value}%` }}
                    />
                  </div>
                  <p className={`text-xs mt-1 ${passwordStrength.color}`}>
                    Strength: {passwordStrength.text}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              isLoading={isSubmitting || isLoading}
              disabled={isSubmitting || isLoading}
              className="w-full mt-8"
              variant="premium"
              size="lg"
            >
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="px-4 text-text-muted text-sm">OR</span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-text-muted">
              Already have an account?{' '}
              <Link to="/login" className="text-secondary hover:text-secondary-light font-semibold transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;