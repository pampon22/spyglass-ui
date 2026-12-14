import { Goal } from './goal.model';

describe('Goal', () => {
  it('should create an instance', () => {
    expect(new Goal('Emergency fund', 100, 25, new Date(2026, 0, 1), '')).toBeTruthy();
  });
});
