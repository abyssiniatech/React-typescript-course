import React from 'react'
import { useCounterStore } from './Zustand_store'

const Counter: React.FC = () => {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div style={styles.container}>
      <h2>🧮 Zustand Counter</h2>
      <p style={styles.count}>{count}</p>
      <div style={styles.buttons}>
        <button style={styles.btn} onClick={decrement}>-</button>
        <button style={styles.btn} onClick={reset}>Reset</button>
        <button style={styles.btn} onClick={increment}>+</button>
      </div>
    </div>
  )
}

export default Counter

// Inline style (for simplicity)
const styles = {
  container: { textAlign: 'center', marginTop: '40px' },
  count: { fontSize: '3rem', fontWeight: 'bold' },
  buttons: { display: 'flex', justifyContent: 'center', gap: '10px' },
  btn: {
    padding: '10px 20px',
    fontSize: '1.2rem',
    borderRadius: '8px',
    cursor: 'pointer',
  },
} as const
