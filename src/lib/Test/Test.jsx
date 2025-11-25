import React from 'react';
import styles from './Test.module.css';

const Test = ({ brand }) => {
  return <div className={`${styles.test} ${brand === 'pme' ? styles.pme : ''}`}></div>;
};

export default Test;
