import React, { createContext, useContext, useMemo, useState } from 'react';

// --- TIPOS ---
export type TransactionType = 'income' | 'expense';
export type FrequencyType = 'weekly' | 'biweekly' | 'monthly';

export interface Transaction {
  id: string;
  description?: string;
  tag: string;
  amount: number;
  type: TransactionType;
  date: number;
}

export interface RecurringConfig {
  id: string;
  name: string; // Ej: "Nómina Principal"
  amount: number;
  frequency: FrequencyType;
  tag: string;
}

// --- INTERFAZ DEL CONTEXTO ---
interface TransactionContextType {
  transactions: Transaction[];
  balance: number;
  recurringIncomes: RecurringConfig[];
  addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  addRecurringConfig: (config: Omit<RecurringConfig, 'id'>) => void;
  applyRecurringIncome: (configId: string) => void; // Función mágica para "Cobrar Nómina"
}

const TransactionContext = createContext<TransactionContextType>({} as TransactionContextType);

// --- PROVIDER ---
export const TransactionProvider = ({ children }: { children: React.ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [recurringIncomes, setRecurringIncomes] = useState<RecurringConfig[]>([]);

  // Saldo calculado automáticamente (Computed Property)
  const balance = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      return curr.type === 'income' ? acc + curr.amount : acc - curr.amount;
    }, 0);
  }, [transactions]);

  // Agregar transacción normal
  const addTransaction = (tx: Omit<Transaction, 'id' | 'date'>) => {
    const newTx: Transaction = {
      ...tx,
      id: Date.now().toString(),
      date: Date.now(),
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Guardar configuración de nómina (Ej: "Gano 5000 cada quincena")
  const addRecurringConfig = (config: Omit<RecurringConfig, 'id'>) => {
    const newConfig = { ...config, id: Date.now().toString() };
    setRecurringIncomes(prev => [...prev, newConfig]);
  };

  // Ejecutar el ingreso (El botón de "Ya me pagaron")
  const applyRecurringIncome = (configId: string) => {
    const config = recurringIncomes.find(c => c.id === configId);
    if (!config) return;

    addTransaction({
      description: config.name,
      amount: config.amount,
      tag: config.tag,
      type: 'income'
    });
  };

  return (
    <TransactionContext.Provider value={{ 
      transactions, 
      balance, 
      recurringIncomes, 
      addTransaction, 
      addRecurringConfig,
      applyRecurringIncome 
    }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => useContext(TransactionContext);