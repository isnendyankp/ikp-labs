'use client';

interface PasswordVisibilityToggleProps {
  visible: boolean;
  onToggle: () => void;
  testId?: string;
}

export function PasswordVisibilityToggle({
  visible,
  onToggle,
  testId,
}: PasswordVisibilityToggleProps) {
  return (
    <button
      type="button"
      data-testid={testId}
      className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-400 hover:text-gray-600"
      onClick={onToggle}
      title={visible ? 'Hide password' : 'Show password'}
    >
      {visible ? (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.187 6.187m7.032 7.032l3.71 3.71M9.878 9.878L6.187 6.187m0 0L3 3m18 18l-3-3"
          />
        </svg>
      ) : (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      )}
    </button>
  );
}
