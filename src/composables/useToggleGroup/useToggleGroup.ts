import {
  ref,
  type Ref,
  type MaybeRefOrGetter,
  toValue,
} from 'vue';

import {
  isArray,
  isObject,
  isString,
} from '@sindresorhus/is';

import type {
  ArrayValues,
  KeyAsString,
  CamelCase,
} from 'type-fest';


type KeysRaw<T> =
  T extends readonly unknown[]
    ? ArrayValues<T>
    : T extends object
      ? keyof T
      : never;

type Keys<T> =
  KeysRaw<T> extends infer K
    ? CamelCase<Extract<K, string>>
    : never;

type KR = KeysRaw<{'foo bar': 10, zaz: boolean, 100: number }>;
type XX = Keys<{'foo bar': 10, zaz: boolean, 100: number }>;


export function useToggleGroup<const T extends readonly unknown[]>(keys: MaybeRefOrGetter<T>): Record<CamelCase<Extract<ArrayValues<Extract<T, readonly unknown[]>>, string>>, Ref<boolean>>;

export function useToggleGroup<const T extends object>(schema: MaybeRefOrGetter<T>): Record<CamelCase<KeyAsString<T>>, Ref<boolean>>;

export function useToggleGroup<const T extends readonly unknown[] | object>(payload: T): Record<CamelCase<Extract<ArrayValues<Extract<T, readonly unknown[]>>, string>>, Ref<boolean>> | Record<CamelCase<KeyAsString<T>>, Ref<boolean>> {
  const value = toValue(payload);

  if (isArray(value)) {
    return value
      .filter(isString)
      .reduce((accum, key) => {
        return {
          ...accum,
          [key]: ref<boolean>(false),
        };
    }, {});
  }

  if (isObject(value)) {
    return Object.keys(value)
      .filter(isString)
      .reduce((accum, key) => {
        return {
          ...accum,
          [key]: ref<boolean>(false),
        };
      }, {});
  }

  throw new Error("Argument out of range");
}
