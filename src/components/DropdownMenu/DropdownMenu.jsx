import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import './DropdownMenu.css';

function DropdownMenu({ items, triggerContent, triggerLabel }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  function focusMenuItem(index) {
    window.setTimeout(() => {
      const menuItems = menuRef.current?.querySelectorAll('[role="menuitem"]');
      menuItems?.[index]?.focus();
    }, 0);
  }

  function handleTriggerKeyDown(event) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }

    event.preventDefault();
    setIsOpen(true);
    focusMenuItem(event.key === 'ArrowDown' ? 0 : items.length - 1);
  }

  function handleMenuKeyDown(event) {
    const menuItems = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') ?? []);
    const currentIndex = menuItems.indexOf(document.activeElement);

    if (event.key === 'Escape') {
      setIsOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (!menuItems.length || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      return;
    }

    event.preventDefault();
    let nextIndex = currentIndex;

    if (event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % menuItems.length;
    }

    if (event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + menuItems.length) % menuItems.length;
    }

    if (event.key === 'Home') {
      nextIndex = 0;
    }

    if (event.key === 'End') {
      nextIndex = menuItems.length - 1;
    }

    menuItems[nextIndex].focus();
  }

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handlePointerDown(event) {
      if (!menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="dropdown-menu" ref={menuRef}>
      <button
        className="dropdown-menu__trigger"
        ref={triggerRef}
        type="button"
        aria-label={triggerLabel}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        onKeyDown={handleTriggerKeyDown}
      >
        {triggerContent}
        <span className="dropdown-menu__chevron" aria-hidden="true">
          <Icon name="chevron" size={14} />
        </span>
      </button>

      {isOpen && (
        <div className="dropdown-menu__content" role="menu" onKeyDown={handleMenuKeyDown}>
          {items.map((item) => (
            <Link
              className="dropdown-menu__item"
              key={item.to}
              role="menuitem"
              to={item.to}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default DropdownMenu;
