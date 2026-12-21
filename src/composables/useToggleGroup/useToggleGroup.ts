import {
  ref,
  type MaybeRefOrGetter,
  toValue,
} from 'vue';

import {
  isArray,
  isObject,
  isNonEmptyStringAndNotWhitespace,
  isNumericString,
  isBoolean,
} from '@sindresorhus/is';

import { camelCase } from 'lodash-es';

import type { UseToggleGroupReturn } from './useToggleGroup.types';

// TODO: Add docs
export function useToggleGroup<const T extends readonly unknown[]>(keys: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends object>(schema: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends readonly unknown[] | object>(payload: T): UseToggleGroupReturn<T> {
  const value = toValue(payload);

  if (isArray(value)) {
    return value
      .filter(isNonEmptyStringAndNotWhitespace)
      .filter((i) => !isNumericString(i))
      .reduce((accum, key) => {
        return {
        ...accum,
        [camelCase(key)]: ref<boolean>(false),
      };
    }, {});
  }

  if (isObject(value)) {
    const isBooleanOnce: boolean = Object
      .values(value)
      .filter(isBoolean)
      .reduce((count, value) => {
        return value ? ++count : count
      }, 0) === 1;

    // TODO: Get rid of as statement
    return Object.keys(value)
      .filter(isNonEmptyStringAndNotWhitespace)
      .filter((i) => !isNumericString(i))
      .reduce((accum, key) => {
        return {
          ...accum,
          [camelCase(key)]: ref<boolean>(isBooleanOnce ? (value as Record<string, boolean>)[key] : false),
        };
      }, {});
  }

  throw new Error('Argument out of range');
}
