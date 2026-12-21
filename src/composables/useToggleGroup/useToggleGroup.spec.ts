import { describe, test, expect } from 'vitest';

import { useToggleGroup } from './useToggleGroup';

import { ref } from 'vue';

describe('useToggleGroup', () => {
  test.each([
    {
      payload: ['firstName', 'lastName'],
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Converts an array of keys to ref object', ({ payload, expected }) => {
    expect(useToggleGroup(payload)).toEqual(expected);
  });

  test.each([
    {
      payload: ['first name', 'Last Name'],
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Converts an array of non-normalized keys to ref object', ({ payload, expected }) => {
    expect(useToggleGroup(payload)).toEqual(expected);
  });

  test.each([
    {
      payload: { firstName: 'John', lastName: 'Doe' },
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Converts an object to ref object', ({ payload, expected }) => {
    expect(useToggleGroup(payload)).toEqual(expected);
  });

  test.each([
    {
      payload: { 'first name': 'John', 'Last Name': 'Doe' },
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Converts an object with non-normalized keys to ref object', ({ payload, expected }) => {
    expect(useToggleGroup(payload)).toEqual(expected);
  });

  test.each([
    {
      payload: [
        'firstName',
        Symbol('lastName'),
        0,
        undefined,
        null,
      ],
      expected: {
        firstName: ref(false),
      },
    },
    {
      payload: {
        firstName: 'John',
        [Symbol('lastName')]: 'Doe',
        [0]: 0,
        ['1']: 1,
      },
      expected: {
        firstName: ref(false),
      },
    },
  ])('Omits non-string keys', ({ payload, expected }) => {
    expect(useToggleGroup(payload)).toEqual(expected);
  });

  test('Sets the only boolean value as initial value', () => {
    const PAYLOAD = {
      isFoo: true,
      isBar: false,
      isBaz: false,
    };

    expect(useToggleGroup(PAYLOAD)).toEqual({
      isFoo: ref(true),
      isBar: ref(false),
      isBaz: ref(false),
    });
  });
})
