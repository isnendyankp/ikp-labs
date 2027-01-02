/**
 * Unit Tests for useControlledDisclosure Hook
 *
 * Testing Philosophy: NO MOCKING
 * - Uses real JSDOM environment and real event dispatch
 * - Tests hook behavior directly via renderHook
 */

import { act, renderHook } from '@testing-library/react';
import { useRef } from 'react';
import { useControlledDisclosure } from '../../hooks/useControlledDisclosure';

describe('useControlledDisclosure', () => {
  describe('uncontrolled mode', () => {
    it('starts closed by default', () => {
      const { result } = renderHook(() => useControlledDisclosure());
      expect(result.current.isOpen).toBe(false);
    });

    it('open() sets isOpen to true', () => {
      const { result } = renderHook(() => useControlledDisclosure());
      act(() => result.current.open());
      expect(result.current.isOpen).toBe(true);
    });

    it('close() sets isOpen to false', () => {
      const { result } = renderHook(() => useControlledDisclosure());
      act(() => result.current.open());
      act(() => result.current.close());
      expect(result.current.isOpen).toBe(false);
    });

    it('toggle() flips isOpen each call', () => {
      const { result } = renderHook(() => useControlledDisclosure());
      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(true);
      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe('controlled mode', () => {
    it('reflects the controlled isOpen prop instead of internal state', () => {
      const { result, rerender } = renderHook(
        ({ isOpen }) => useControlledDisclosure({ isOpen }),
        { initialProps: { isOpen: false } }
      );
      expect(result.current.isOpen).toBe(false);

      rerender({ isOpen: true });
      expect(result.current.isOpen).toBe(true);
    });

    it('calls onOpenChange instead of mutating internal state', () => {
      const onOpenChange = jest.fn();
      const { result } = renderHook(() =>
        useControlledDisclosure({ isOpen: false, onOpenChange })
      );

      act(() => result.current.open());

      expect(onOpenChange).toHaveBeenCalledWith(true);
      // Controlled mode: isOpen stays false until the parent passes the new value
      expect(result.current.isOpen).toBe(false);
    });

    it('toggle() in controlled mode calls onOpenChange with the inverse of isOpen', () => {
      const onOpenChange = jest.fn();
      const { result } = renderHook(() =>
        useControlledDisclosure({ isOpen: true, onOpenChange })
      );

      act(() => result.current.toggle());

      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  describe('click outside', () => {
    it('closes when open and a click lands outside the ref', () => {
      const { result } = renderHook(() => useControlledDisclosure());

      const div = document.createElement('div');
      document.body.appendChild(div);
      const outside = document.createElement('span');
      document.body.appendChild(outside);

      act(() => result.current.open());
      result.current.ref.current = div;

      act(() => {
        document.dispatchEvent(
          new MouseEvent('mousedown', { bubbles: true, cancelable: true })
        );
      });

      expect(result.current.isOpen).toBe(false);

      document.body.removeChild(div);
      document.body.removeChild(outside);
    });

    it('does not close when the click lands on the triggerRef element', () => {
      const { result } = renderHook(() => {
        const triggerRef = useRef<HTMLButtonElement>(null);
        return { ...useControlledDisclosure({ triggerRef }), triggerRef };
      });

      const div = document.createElement('div');
      document.body.appendChild(div);
      const button = document.createElement('button');
      document.body.appendChild(button);

      act(() => result.current.open());
      result.current.ref.current = div;
      result.current.triggerRef.current = button;

      act(() => {
        button.dispatchEvent(
          new MouseEvent('mousedown', { bubbles: true, cancelable: true })
        );
      });

      expect(result.current.isOpen).toBe(true);

      document.body.removeChild(div);
      document.body.removeChild(button);
    });

    it('does nothing when already closed', () => {
      const onOpenChange = jest.fn();
      renderHook(() =>
        useControlledDisclosure({ isOpen: false, onOpenChange })
      );

      act(() => {
        document.dispatchEvent(
          new MouseEvent('mousedown', { bubbles: true, cancelable: true })
        );
      });

      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });

  describe('escape key', () => {
    it('closes when open and Escape is pressed', () => {
      const { result } = renderHook(() => useControlledDisclosure());

      act(() => result.current.open());
      act(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      });

      expect(result.current.isOpen).toBe(false);
    });

    it('does nothing when already closed', () => {
      const onOpenChange = jest.fn();
      renderHook(() =>
        useControlledDisclosure({ isOpen: false, onOpenChange })
      );

      act(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      });

      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('calls onOpenChange(false) in controlled mode', () => {
      const onOpenChange = jest.fn();
      renderHook(() => useControlledDisclosure({ isOpen: true, onOpenChange }));

      act(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      });

      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });
});
