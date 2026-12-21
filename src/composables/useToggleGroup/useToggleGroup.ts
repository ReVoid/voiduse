import {
  ref,
  type MaybeRefOrGetter,
  toValue,
} from 'vue';

import {
  isArray,
  isObject,
  isString,
} from '@sindresorhus/is';

import { camelCase } from 'lodash-es';

import type { UseToggleGroupReturn } from './useToggleGroup.types';

export function useToggleGroup<const T extends readonly unknown[]>(keys: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends object>(schema: MaybeRefOrGetter<T>): UseToggleGroupReturn<T>;

export function useToggleGroup<const T extends readonly unknown[] | object>(payload: T): UseToggleGroupReturn<T> {
  const value = toValue(payload);

  if (isArray(value)) {
    return value
      .filter(isString)
      .reduce((accum, key) => {
        return {
          ...accum,
          [camelCase(key)]: ref<boolean>(false),
        };
    }, {});
  }

  if (isObject(value)) {
    return Object
      .keys(value)
      .filter(isString)
      .reduce((accum, key) => {
        return {
          ...accum,
          [camelCase(key)]: ref<boolean>(false),
        };
      }, {});
  }

  throw new Error('Argument out of range');
}
