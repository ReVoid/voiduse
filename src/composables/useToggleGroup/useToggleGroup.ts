import { ref, type MaybeRefOrGetter, computed, toValue, type Ref } from 'vue';

import {
  isArray,
  isPlainObject,
  isNonEmptyStringAndNotWhitespace,
  isNumericString,
} from '@sindresorhus/is';

import { camelCase } from 'lodash-es';

import type { UseToggleGroupReturn } from './useToggleGroup.types';

// TODO: Document the public API.
export function useToggleGroup<const T extends readonly unknown[]>(keys: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends object>(schema: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends readonly unknown[] | object>(payload: T): UseToggleGroupReturn<T> {
  const value = toValue(payload);

  const isKey = (v: unknown): v is string => {
    return isNonEmptyStringAndNotWhitespace(v) && !isNumericString(v);
  };

  const keys: string[] = (() => {
    const keys: string[] = [];

    if (isArray(value)) {
      return keys.concat(value.filter(isKey));
    }

    if (isPlainObject(value)) {
      return keys.concat(Object.keys(value).filter(isKey));
    }

    throw new Error('Argument out of range');
  })();

  // Set the initial active toggle only if exactly one valid key has a true value.
  const active = ref<string | undefined>(
    (() => {
      if (!isPlainObject(value)) {
        return undefined;
      }

      const checked = keys.filter((key) => value[key] === true);

      return checked.length === 1
        ? checked.at(0)
        : undefined;
    })(),
  );

  return keys.reduce((accum, k) => {
    return {
      ...accum,
      [camelCase(k)]: useToggle(k, active),
    };
  }, {});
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
