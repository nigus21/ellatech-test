import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Register a User
  const registerUser = (userData) => {
    const newUser = {
      ...userData,
      id: Date.now().toString(),
      registeredAt: new Date().toISOString(),
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser); // Automatically log in
    return { success: true, user: newUser };
  };

  // Update a User
  const updateUser = (updatedData) => {
    if (!currentUser) return { success: false };
    const updatedUser = { ...currentUser, ...updatedData };
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
    return { success: true };
  };

  // Register a Product
  const registerProduct = (productData) => {
    if (products.some(p => p.sku === productData.sku)) {
      return { success: false, error: 'Product SKU already exists' };
    }
    const newProduct = {
      ...productData,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString(),
    };
    setProducts([...products, newProduct]);
    addTransaction({
      type: 'PRODUCT_CREATED',
      sku: newProduct.sku,
      productName: newProduct.name,
      amount: newProduct.quantity,
      previousQuantity: 0,
      newQuantity: newProduct.quantity,
    });
    return { success: true, product: newProduct };
  };

  // Update a Product
  const updateProduct = (sku, updatedData) => {
    let success = false;
    setProducts(prev => prev.map(p => {
      if (p.sku === sku) {
        success = true;
        addTransaction({
          type: 'PRODUCT_UPDATED',
          sku: p.sku,
          productName: updatedData.name,
          amount: 0,
          previousQuantity: p.quantity,
          newQuantity: p.quantity,
        });
        return { ...p, ...updatedData, lastUpdated: new Date().toISOString() };
      }
      return p;
    }));
    return { success };
  };

  // Adjust Product Stock
  const adjustStock = (sku, amount) => {
    let error = null;
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        if (p.sku === sku) {
          const newQuantity = Number(p.quantity) + Number(amount);
          if (newQuantity < 0) {
            error = 'Stock cannot go negative';
            return p;
          }
          addTransaction({
            type: 'STOCK_ADJUSTMENT',
            sku: p.sku,
            productName: p.name,
            amount: amount,
            previousQuantity: p.quantity,
            newQuantity: newQuantity,
          });
          return { ...p, quantity: newQuantity, lastUpdated: new Date().toISOString() };
        }
        return p;
      });
    });
    if (error) return { success: false, error };
    return { success: true };
  };

  // Add Transaction
  const addTransaction = (transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      users,
      currentUser,
      products,
      transactions,
      registerUser,
      updateUser,
      registerProduct,
      updateProduct,
      adjustStock,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
