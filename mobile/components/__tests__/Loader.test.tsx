import React from 'react';
import { render } from '@testing-library/react-native';
import Loader from '../Loader';

describe('Loader', () => {
  it('renders an activity indicator', () => {
    const { UNSAFE_getByType } = render(<Loader />);
    const { ActivityIndicator } = require('react-native');
    expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
  });
});
