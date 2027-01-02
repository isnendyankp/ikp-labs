/**
 * useControlledDisclosure Hook
 *
 * Shared open/close state for dismissible UI elements (dropdowns, popovers)
 * that support both controlled mode (parent owns `isOpen`/`onOpenChange`) and
 * uncontrolled mode (internal `useState`), plus click-outside and
 * Escape-to-close behavior.
 *
 * Composes `useClickOutside` internally, and ignores clicks on an optional
 * external `triggerRef` so a trigger button elsewhere in the tree can toggle
 * the dropdown without the click-outside handler immediately closing it.
 *
 * @example
 * ```tsx
 * const { isOpen, toggle, close, ref } = useControlledDisclosure({
 *   isOpen: controlledIsOpen,
 *   onOpenChange,
 *   triggerRef,
 * });
 *
 * return (
 *   <div ref={ref}>
 *     <button onClick={toggle}>Open</button>
 *     {isOpen && <Menu onSelect={close} />}
 *   </div>
 * );
 * ```
 */

import { useCallback, useEffect, useRef, useState, RefObject } from 'react';
import { useClickOutside } from './useClickOutside';

interface UseControlledDisclosureOptions {
  /** Controlled open state (optional). If provided, the hook becomes controlled. */
  isOpen?: boolean;
  /** Callback when open state changes (required for controlled mode). */
  onOpenChange?: (open: boolean) => void;
  /**
   * Ref to an external trigger button. Clicks on it are ignored by the
   * click-outside handler so the button's own toggle logic isn't immediately
   * undone.
   */
  triggerRef?: RefObject<HTMLElement | null>;
}

interface UseControlledDisclosureReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  ref: RefObject<HTMLDivElement | null>;
}

export function useControlledDisclosure({
  isOpen: controlledIsOpen,
  onOpenChange,
  triggerRef,
}: UseControlledDisclosureOptions = {}): UseControlledDisclosureReturn {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen =
    controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const ref = useRef<HTMLDivElement>(null);

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledIsOpen !== undefined) {
        onOpenChange?.(next);
      } else {
        setInternalIsOpen(next);
      }
    },
    [controlledIsOpen, onOpenChange]
  );

  const open = useCallback(() => setOpen(true), [setOpen]);
  const close = useCallback(() => setOpen(false), [setOpen]);
  const toggle = useCallback(() => setOpen(!isOpen), [setOpen, isOpen]);

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (!isOpen) return;
      // Ignore clicks on the trigger button (let the button handle toggle)
      if (triggerRef?.current?.contains(event.target as Node)) return;
      close();
    },
    [isOpen, triggerRef, close]
  );

  useClickOutside(ref, handleClickOutside);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, close]);

  return { isOpen, open, close, toggle, ref };
}
