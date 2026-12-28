import { describe, test, expect } from 'vitest';

import { proxyRefs } from 'vue';

import { useToggleGroup } from './useToggleGroup';

import { ref } from 'vue';

describe('useToggleGroup', () => {
  test.each([
    {
      payload: ['isPending', 'isError'],
      expected: {
        isPending: ref(false),
        isError: ref(false),
      },
    },
  ])('Converts an array of keys into an object of refs', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test.each([
    {
      payload: ['is pending', 'Is Error'],
      expected: {
        isPending: ref(false),
        isError: ref(false),
      },
    },
  ])('Normalizes array keys to camelCase', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test.each([
    {
      payload: {
        isPending: 'Pending',
        isError: 'Error',
      },
      expected: {
        isPending: ref(false),
        isError: ref(false),
      },
    },
    {
      payload: { 'is pending': 'Pending', 'Is Error': 'Error' },
      expected: {
        isPending: ref(false),
        isError: ref(false),
      },
    },
  ])('Normalizes object keys to camelCase', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test.each([
    {
      payload: [
        'isPending',
        Symbol('isError'),
        0,
        undefined,
        null,
      ],
      expected: {
        isPending: ref(false),
      },
    },
    {
      payload: {
        isPending: 'Pending',
        [Symbol('isError')]: 'Error',
        [0]: 0,
        ['1']: 1,
      },
      expected: {
        isPending: ref(false),
      },
    },
  ])('Ignores non-string keys', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test('Activates a toggle when exactly one value is true', () => {
    const PAYLOAD = {
      isPending: true,
      isError: false,
      isCompleted: false,
    };

    expect(proxyRefs(useToggleGroup(PAYLOAD))).toEqual(proxyRefs({
      isPending: ref(true),
      isError: ref(false),
      isCompleted: ref(false),
    }));
  });

  test.each([
    {
      payload: {
        isPending: true,
        isError: false,
        isCompleted: true,
      },
      expected: {
        isPending: ref(false),
        isError: ref(false),
        isCompleted: ref(false),
      }
    }
  ])('Leaves all toggles inactive when multiple values are true', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test('Deactivates all other toggles when one is activated', () => {
    const { isPending, isError, isCompleted } = useToggleGroup({
      isPending: true,
      isError: false,
      isCompleted: false,
    });

    isCompleted.value = true;

    expect(isPending.value).toBe(false);
    expect(isError.value).toBe(false);
    expect(isCompleted.value).toBe(true);
  });

  test('Leaves all toggles inactive when the active toggle is deactivated', () => {
    const { isPending, isError, isCompleted } = useToggleGroup({
      isPending: true,
      isError: false,
      isCompleted: false,
    });

    isPending.value = false;

    expect(isPending.value).toBe(false);
    expect(isError.value).toBe(false);
    expect(isCompleted.value).toBe(false);
  });
})
