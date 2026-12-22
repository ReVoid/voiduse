import { describe, test, expect } from 'vitest';

import { proxyRefs } from 'vue';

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
  ])('Converts an array of keys into an object of refs', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test.each([
    {
      payload: ['first name', 'Last Name'],
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Normalizes array keys to camelCase', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test.each([
    {
      payload: { firstName: 'John', lastName: 'Doe' },
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Converts an object into an object of refs', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test.each([
    {
      payload: { 'first name': 'John', 'Last Name': 'Doe' },
      expected: {
        firstName: ref(false),
        lastName: ref(false),
      },
    },
  ])('Normalizes object keys to camelCase', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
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
  ])('Ignores non-string keys', ({ payload, expected }) => {
    expect(proxyRefs(useToggleGroup(payload))).toEqual(proxyRefs(expected));
  });

  test('Activates a toggle when exactly one value is true', () => {
    const PAYLOAD = {
      isFoo: true,
      isBar: false,
      isBaz: false,
    };

    expect(proxyRefs(useToggleGroup(PAYLOAD))).toEqual(proxyRefs({
      isFoo: ref(true),
      isBar: ref(false),
      isBaz: ref(false),
    }));
  });

  test('Deactivates all other toggles when one is activated', () => {
    const { isFoo, isBar, isBaz } = useToggleGroup({
      isFoo: false,
      isBar: true,
      isBaz: false,
    });

    isFoo.value = true;

    expect(isFoo.value).toBe(true);
    expect(isBar.value).toBe(false);
    expect(isBaz.value).toBe(false);
  });
})
