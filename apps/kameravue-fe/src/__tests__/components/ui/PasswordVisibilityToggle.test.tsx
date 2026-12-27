import { render, screen, fireEvent } from '@testing-library/react';
import { PasswordVisibilityToggle } from '../../../components/ui/PasswordVisibilityToggle';

describe('PasswordVisibilityToggle', () => {
  it('renders with the provided testId and calls onToggle on click', () => {
    const onToggle = jest.fn();
    render(
      <PasswordVisibilityToggle
        visible={false}
        onToggle={onToggle}
        testId="password-toggle-button"
      />
    );
    const button = screen.getByTestId('password-toggle-button');
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('shows the Hide password title when visible is true', () => {
    render(<PasswordVisibilityToggle visible={true} onToggle={() => {}} />);
    expect(screen.getByTitle('Hide password')).toBeInTheDocument();
  });

  it('shows the Show password title when visible is false', () => {
    render(<PasswordVisibilityToggle visible={false} onToggle={() => {}} />);
    expect(screen.getByTitle('Show password')).toBeInTheDocument();
  });

  it('renders without a data-testid when testId is omitted', () => {
    render(<PasswordVisibilityToggle visible={false} onToggle={() => {}} />);
    const button = screen.getByTitle('Show password');
    expect(button).not.toHaveAttribute('data-testid');
  });
});
