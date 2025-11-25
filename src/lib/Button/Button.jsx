import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, disabled, onClick, brand, ...props }) => {
  return (
    <button
      className={`${styles.button} ${brand === 'pme' ? styles.pme : ''} ${disabled ? styles.disabled : ''}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
