import React, { useState, useCallback, useEffect } from 'react';

let toastId = 0;
const toasts = [];
const listeners = new Set();

function addToast(toast) {
  const id = ++toastId;
  const newToast = { ...toast, id };
  toasts.push(newToast);
  listeners.forEach(listener => listener([...toasts]));
  
  if (toast.duration !== Infinity) {
    setTimeout(() => {
      removeToast(id);
    }, toast.duration || 5000);
  }
  
  return id;
}

function removeToast(id) {
  const index = toasts.findIndex(t => t.id === id);
  if (index > -1) {
    toasts.splice(index, 1);
    listeners.forEach(listener => listener([...toasts]));
  }
}

export function useToast() {
  const [toastList, setToastList] = useState([]);

  useEffect(() => {
    const listener = (newToasts) => setToastList(newToasts);
    listeners.add(listener);
    setToastList([...toasts]);
    
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const toast = useCallback((options) => {
    return addToast({
      title: options.title || '',
      description: options.description || '',
      variant: options.variant || 'default',
      duration: options.duration || 5000,
    });
  }, []);

  return { toast, toasts: toastList };
}
