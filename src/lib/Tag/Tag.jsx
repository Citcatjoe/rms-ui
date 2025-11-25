import React from 'react';
import styles from './Tag.module.css';

const Tag = ({ children, brand, ...props }) => {
  return (
    <span 
      className={`${styles.tag} ${brand === 'pme' ? styles.pme : ''}`} 
      {...props}
    >
      {children}
    </span>
  );
};

export default Tag;
