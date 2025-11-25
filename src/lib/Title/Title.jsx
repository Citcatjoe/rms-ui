import React from 'react';
import styles from './Title.module.css';

const Title = ({ level = 1, children, brand, ...props }) => {
  const Tag = `h${level}`;
  return (
    <Tag 
      className={`${styles.title} ${brand === 'pme' ? styles.pme : ''}`} 
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Title;
