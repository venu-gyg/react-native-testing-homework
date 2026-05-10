import React from 'react';
import renderer, { act } from 'react-test-renderer';
import Search from '../SearchInput';

describe('SearchInput - Snapshot', () => {
  it('matches snapshot', async () => {
    let tree: renderer.ReactTestRenderer;
    await act(async () => {
      tree = renderer.create(<Search value="" onSearch={jest.fn()} />);
    });
    expect(tree!.toJSON()).toMatchSnapshot();
  });

  it('matches snapshot with value', async () => {
    let tree: renderer.ReactTestRenderer;
    await act(async () => {
      tree = renderer.create(<Search value="test query" onSearch={jest.fn()} />);
    });
    expect(tree!.toJSON()).toMatchSnapshot();
  });
});
