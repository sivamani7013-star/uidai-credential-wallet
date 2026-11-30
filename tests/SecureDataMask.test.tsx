import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SecureDataMask from '../src/components/SecureDataMask';

describe('SecureDataMask Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('should display masked value initially', () => {
    render(
      <SecureDataMask
        value="4829-1637-2056"
        label="Aadhaar number"
      />
    );

    expect(screen.getByText('••••-••••-2056')).toBeTruthy();
  });

  test('should reveal full value when clicked', () => {
    render(
      <SecureDataMask
        value="4829-1637-2056"
        label="Aadhaar number"
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Tap to reveal Aadhaar number',
      })
    );

    expect(screen.getByText('4829-1637-2056')).toBeTruthy();
  });

  test('should mask value again after 10 seconds', () => {
    render(
      <SecureDataMask
        value="4829-1637-2056"
        label="Aadhaar number"
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Tap to reveal Aadhaar number',
      })
    );

    expect(screen.getByText('4829-1637-2056')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(screen.getByText('••••-••••-2056')).toBeTruthy();
  });
});