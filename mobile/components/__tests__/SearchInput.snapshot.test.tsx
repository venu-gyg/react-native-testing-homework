import React from 'react';
import renderer from 'react-test-renderer';
import Search from '../SearchInput';

describe('SearchInput - Snapshot', () => {
  it('matches snapshot', () => {
    const tree = renderer
      .create(<Search value="" onSearch={jest.fn()} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with value', () => {
    const tree = renderer
      .create(<Search value="test query" onSearch={jest.fn()} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
