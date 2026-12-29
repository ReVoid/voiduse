import type { Ref } from 'vue';

import type {
  ArrayValues,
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

export type UseToggleGroupReturn<T> = Record<Keys<T>, Ref<boolean>>;
