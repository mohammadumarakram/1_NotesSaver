import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

// Create the context
const PasteContext = createContext();

// Custom hook to use the paste context
export const usePaste = () => {
  const context = useContext(PasteContext);
  if (!context) {
    throw new Error('usePaste must be used within a PasteProvider');
  }
  return context;
};

// Provider component
export const PasteProvider = ({ children }) => {
  // Initialize state from localStorage or empty array
  const [pastes, setPastes] = useState(() => {
    const savedPastes = localStorage.getItem('pastes');
    return savedPastes ? JSON.parse(savedPastes) : [];
  });

  // Save to localStorage whenever pastes change
  useEffect(() => {
    localStorage.setItem('pastes', JSON.stringify(pastes));
  }, [pastes]);

  // Add a new paste
  const addPaste = (paste) => {
    setPastes((prevPastes) => [...prevPastes, paste]);
    toast.success('Paste Created Successfully');
  };

  // Update an existing paste
  const updatePaste = (updatedPaste) => {
    setPastes((prevPastes) => {
      const index = prevPastes.findIndex((item) => item._id === updatedPaste._id);
      
      if (index >= 0) {
        const newPastes = [...prevPastes];
        newPastes[index] = updatedPaste;
        toast.success('Paste Updated');
        return newPastes;
      }
      
      return prevPastes;
    });
  };

  // Delete a paste
  const deletePaste = (pasteId) => {
    setPastes((prevPastes) => {
      const index = prevPastes.findIndex((item) => item._id === pasteId);
      
      if (index >= 0) {
        const newPastes = [...prevPastes];
        newPastes.splice(index, 1);
        toast.success('Paste deleted');
        return newPastes;
      }
      
      return prevPastes;
    });
  };

  // Reset all pastes
  const resetAllPastes = () => {
    setPastes([]);
    localStorage.removeItem('pastes');
    toast.success('All pastes cleared');
  };

  // Context value
  const value = {
    pastes,
    addPaste,
    updatePaste,
    deletePaste,
    resetAllPastes,
  };

  return <PasteContext.Provider value={value}>{children}</PasteContext.Provider>;
};
