import React, { createContext, useContext, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const AccordionContext = createContext();

export function Accordion({ type = 'single', collapsible = true, defaultValue, className, children, ...props }) {
  const [value, setValue] = useState(defaultValue || (type === 'single' ? '' : []));

  const handleValueChange = (itemValue) => {
    if (type === 'single') {
      setValue(value === itemValue && collapsible ? '' : itemValue);
    } else {
      setValue(prev => 
        prev.includes(itemValue) 
          ? prev.filter(v => v !== itemValue)
          : [...prev, itemValue]
      );
    }
  };

  return (
    <AccordionContext.Provider value={{ value, type, onValueChange: handleValueChange }}>
      <div className={cn('space-y-2', className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

const ItemContext = createContext();

export function AccordionItem({ value, className, children, ...props }) {
  return (
    <ItemContext.Provider value={value}>
      <div className={cn('border-b border-gray-200', className)} {...props}>
        {children}
      </div>
    </ItemContext.Provider>
  );
}

export function AccordionTrigger({ children, className, ...props }) {
  const { value, type, onValueChange } = useContext(AccordionContext);
  const itemValue = useContext(ItemContext) || '';
  const isOpen = type === 'single' 
    ? value === itemValue 
    : Array.isArray(value) && value.includes(itemValue);

  return (
    <button
      type="button"
      className={cn(
        'flex w-full items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
        className
      )}
      onClick={() => onValueChange(itemValue)}
      data-state={isOpen ? 'open' : 'closed'}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </button>
  );
}

export function AccordionContent({ children, className, ...props }) {
  const { value, type } = useContext(AccordionContext);
  const itemValue = useContext(ItemContext) || '';
  const isOpen = type === 'single' 
    ? value === itemValue 
    : Array.isArray(value) && value.includes(itemValue);

  return (
    <div
      className={cn(
        'overflow-hidden text-sm transition-all',
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      )}
      data-state={isOpen ? 'open' : 'closed'}
    >
      <div className={cn('pb-4 pt-0', className)} {...props}>
        {children}
      </div>
    </div>
  );
}
