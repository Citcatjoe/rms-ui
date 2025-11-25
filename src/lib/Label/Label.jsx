import React from 'react';
import styles from './Label.module.css';

const Label = ({ children, brand, ...props }) => {
  return (
    <span 
      className={`${styles.label} ${brand === 'pme' ? styles.pme : ''}`} 
      {...props}
    >
      {children}
    </span>
  );
};

export default Label;
