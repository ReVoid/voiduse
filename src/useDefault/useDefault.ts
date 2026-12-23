import {
  ref,
  toValue,
  computed,
  type Ref,
  type MaybeRefOrGetter,
} from 'vue';

import {
  isPlainObject,
  isArray,
} from '@sindresorhus/is';

import {
  cloneDeep,
  isEqual,
  mergeWith,
} from 'lodash-es';

type ConsistentOutput<T> = T extends Record<string, unknown>
  ? Required<T>
  : NonNullable<T>;

type UpdatePayload<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [Key in keyof T]?: T[Key] | null | undefined }
    : T;

function clone<T>(source: MaybeRefOrGetter<T>): T {
  const value = toValue(source);

  return isArray(value) || isPlainObject(value)
    ? cloneDeep(value)
    : value;
}

/**
 * Safe value with default fallback and flexible API.
 * Object updates use the keys of the default object.
 *
 * Implements [Null Object Pattern]{@link https://refactoring.guru/introduce-null-object}.
 *
 * @example
 * ```ts
 * // Putting default values
 * const { item, reset } = useDefault({ name: 'Unknown', salary: 0 });
 *
 * // Changing normally
 * item.value = { name: 'John', salary: 1000 };
 *
 * // Changing with no explicit values
 * item.value = { name: 'Jack' }; // { name: 'Jack', salary: 1000 }
 *
 * // Changing with blank values
 * item.value = { name: 'Jane', salary: undefined }; // { name: 'Jane', salary: 0 }
 *
 * // Resetting
 * reset(); // { name: 'Unknown', salary: 0 }
 * ```
 */
// TODO: Implement value argument as first argument.
export function useDefault<T>(defaultValue: MaybeRefOrGetter<ConsistentOutput<T>>) {
  const _item = ref(clone(defaultValue)) as Ref<ConsistentOutput<T>>;

  /**
   * Consistent value with default fallback.
   *
   * @example
   * ```ts
   * // Putting default values
   * const { item, reset } = useDefault({ name: 'Unknown', salary: 0 });
   *
   * // Changing normally
   * item.value = { name: 'John', salary: 1000 };
   *
   * // Changing with no explicit values
   * item.value = { name: 'Jack' }; // { name: 'Jack', salary: 1000 }
   *
   * // Changing with blank values
   * item.value = { name: 'Jane', salary: undefined }; // { name: 'Jane', salary: 0 }
   * ```
   */
  const item = computed<ConsistentOutput<T>, UpdatePayload<T>>({
    get() {
      return _item.value;
    },
    set(payload) {
      update(payload);
    },
  });

  /**
   * Checks if the value is equal to the default one.
   *
   * @example
   * ```ts
   * const { item, isDefault } = useDefault({ name: 'Unknown', salary: 0 });
   *
   * item.value = { name: 'John Doe', salary: 7000 };
   *
   * isDefault.value; // false
   *
   * item.value = { name: 'Unknown', salary: 0 };
   *
   * isDefault.value; // true
   * ```
   */
  const isDefault = computed<boolean>(() => {
    return isEqual(item.value, toValue(defaultValue));
  });

  /**
   * Helper to avoid `computed` {@link https://github.com/vuejs/language-tools/issues/5793 issue} in `template` section.
   *
   * Do not use it within the `<script>` section.
   * @example
   * ```vue
   * <script setup lang="ts">
   *   const { update } = useDefault({ name: 'Unknown', salary: 0 });
   *
   *   const payload = { name: 'John' };
   * </script>
   *
   * <template>
   *   <!-- { name: 'John', salary: 0 } -->
   *   <button @click="update(payload)">
   *     Update
   *   </button>
   * </template>
   * ```
   */
  function update(payload: MaybeRefOrGetter<UpdatePayload<T>>): void {
    const changes = toValue(payload);
    const defaults = toValue(defaultValue);

    if (isPlainObject(changes) && isPlainObject(defaults)) {
      const current = _item.value;
      const currentFields: Record<string, unknown> = isPlainObject(current) ? current : {};

      // When the customizer returns undefined, mergeWith falls back to the source value.
      const fields = Object.fromEntries(Object.keys(defaults).map((key) => [key, undefined]));
      const output = mergeWith({ ...fields }, fields, (_, __, key) => {
        const hasChange = Object.prototype.propertyIsEnumerable.call(changes, key);

        if (!hasChange && Object.hasOwn(currentFields, key)) {
          return currentFields[key];
        }

        const value = hasChange ? changes[key] : undefined;
        return value ?? clone(() => defaults[key]);
      });

      _item.value = output as ConsistentOutput<T>;
      return;
    }

    _item.value = changes as ConsistentOutput<T>;
  }

  /**
   * Resets the value to the default one.
   *
   * @example
   * ```ts
   * const { item, reset } = useDefault({ name: 'Unknown', salary: 0 });
   *
   * item.value = { name: 'John', salary: 1000 };
   *
   * reset(); // { name: 'Unknown', salary: 0 }
   * ```
   */
  function reset(): void {
    _item.value = clone(defaultValue);
  }

  return {
    item,
    isDefault,
    reset,
    update,
  };
}
