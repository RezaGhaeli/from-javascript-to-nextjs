import { createContext } from 'react';

// Shares the quantity handler with every QtyControl, without passing it through MenuItem
export const OrderContext = createContext(null);
