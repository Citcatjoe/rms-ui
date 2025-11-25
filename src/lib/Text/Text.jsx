import React from 'react';
import styles from './Text.module.css';

const Text = ({ children, brand, ...props }) => {
  return (
    <p 
      className={`${styles.text} ${brand === 'pme' ? styles.pme : ''}`} 
      {...props}
    >
      {children}
    </p>
  );
};

export default Text;
