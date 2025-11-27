import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  as: Component = 'button',
  ...props
}) => {
  const baseStyles = "font-semibold rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-DEFAULT";
  let variantStyles = "";
  let sizeStyles = "";

  switch (variant) {
    case 'primary':
      variantStyles = "bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-glow focus:ring-primary btn-shimmer";
      break;
    case 'premium':
      variantStyles = "bg-gradient-to-r from-secondary to-secondary-dark text-white hover:shadow-glow-gold focus:ring-secondary btn-shimmer";
      break;
    case 'secondary':
      variantStyles = "bg-gradient-to-r from-secondary-light to-secondary text-white hover:shadow-glow-gold focus:ring-secondary btn-shimmer";
      break;
    case 'accent':
      variantStyles = "bg-gradient-to-r from-accent-light to-accent text-white hover:shadow-glow focus:ring-accent btn-shimmer";
      break;
    case 'outline':
      variantStyles = "border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary";
      break;
    case 'ghost':
      variantStyles = "text-text-DEFAULT hover:bg-white/10 focus:ring-primary";
      break;
    default:
      variantStyles = "bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-glow focus:ring-primary btn-shimmer";
  }

  switch (size) {
    case 'sm':
      sizeStyles = "px-3 py-1.5 text-sm";
      break;
    case 'md':
      sizeStyles = "px-5 py-2.5 text-base";
      break;
    case 'lg':
      sizeStyles = "px-7 py-3.5 text-lg";
      break;
    default:
      sizeStyles = "px-5 py-2.5 text-base";
  }

  const MotionComponent = motion[Component] || motion.button;

  return (
    <MotionComponent
      whileHover={!disabled && !isLoading ? { scale: 1.03, y: -2 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.97 } : {}}
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className} ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="h-5 w-5 mr-3"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </motion.svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </MotionComponent>
  );
};

export default Button;