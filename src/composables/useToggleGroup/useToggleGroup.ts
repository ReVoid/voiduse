import { ref, type MaybeRefOrGetter, computed, toValue, type Ref } from 'vue';

import {
  isArray,
  isPlainObject,
  isNonEmptyStringAndNotWhitespace,
  isNumericString, isBoolean,
} from '@sindresorhus/is';

import { camelCase } from 'lodash-es';

import type { UseToggleGroupReturn } from './useToggleGroup.types';

// TODO: Document the public API.
export function useToggleGroup<const T extends readonly unknown[]>(keys: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends object>(schema: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends readonly unknown[] | object>(payload: T): UseToggleGroupReturn<T> {
  const value = toValue(payload);

  // Set the initial active toggle only if exactly one value is true.
  const active = ref<string | undefined>((() => {
      if (isPlainObject(value)) {
        const keys = Object.entries(value)
          .filter(([, value]) => isBoolean(value) && value)
          .map(([key]) => key);

        if (keys.length === 1) {
          return keys.at(0);
        }
      }

      return undefined;
    })(),
  );

  let state: UseToggleGroupReturn<T> = {};

  // TODO: Extract the reusable logic.
  if (isArray(value)) {
    state = value
      .filter(isNonEmptyStringAndNotWhitespace)
      .filter((i) => !isNumericString(i))
      .reduce((accum, key) => {
        return {
          ...accum,
          [camelCase(key)]: useToggle(key, active),
        };
      }, state);
  } else if (isPlainObject(value)) {
    state = Object
      .keys(value)
      .filter(isNonEmptyStringAndNotWhitespace)
      .filter((i) => !isNumericString(i))
      .reduce((accum, key) => {
        return {
          ...accum,
          [camelCase(key)]: useToggle(key, active),
        };
      }, state);
  } else {
    throw new Error('Argument out of range');
  }

  return state;
}

// A local utility to reuse logic. Don't export it!
function useToggle(name: string, source: Ref<string | undefined>) {
  return computed<boolean>({
    get() {
      return source.value === name;
    },
    set(v) {
      if (v) {
        source.value = name;
        return;
      }

      if (source.value === name) {
        source.value = undefined;
        return;
      }
    }
  });
}
