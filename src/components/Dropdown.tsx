import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DropdownItem {
  key: string;
  label: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

interface DropdownProps {
  menu: {
    items: DropdownItem[];
  };
  children: React.ReactNode;
  placement?: 'top' | 'bottom';
}

const Dropdown: React.FC<DropdownProps> = ({
  menu,
  children,
  placement = 'bottom'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.body.addEventListener('click', handleClickOutside);
    return () => {
      document.body.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={toggleDropdown} className="cursor-pointer">
        {children}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ 
              opacity: 0, 
              y: placement === 'bottom' ? 10 : -10 
            }}
            animate={{ 
              opacity: 1, 
              y: 0 
            }}
            exit={{ 
              opacity: 0, 
              y: placement === 'bottom' ? 10 : -10 
            }}
            transition={{ duration: 0.2 }}
            className={`absolute ${placement === 'bottom' ? 'bottom-0 transform translate-y-full mt-2' : 'top-0 transform -translate-y-full mb-2'} left-0 right-0 bg-gs-surface border border-gs-border rounded-lg shadow-lg z-20`}
          >
            <div className="py-1">
              {menu.items.map((item) => (
                <div
                  key={item.key}
                  className={`px-4 py-2 text-sm cursor-pointer ${item.disabled ? 'opacity-50 cursor-not-allowed' : item.danger ? 'text-red-400' : 'text-gs-dim hover:text-white hover:bg-gs-hover'} ${item.disabled ? '' : 'hover:bg-gs-hover'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!item.disabled && item.onClick) {
                      item.onClick();
                      setIsOpen(false);
                    }
                  }}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;