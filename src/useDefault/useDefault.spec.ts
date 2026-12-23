import {
  describe,
  test,
  expect,
} from 'vitest';

import { ref } from 'vue';

import { useDefault } from './useDefault.ts';

describe('useDefault', () => {
  test.each([
    {
      payload: 0,
      expected: 0,
    },
    {
      payload: -1,
      expected: -1,
    },
    {
      payload: 'Homer Simpson',
      expected: 'Homer Simpson',
    },
    {
      payload: [] as string[],
      expected: [] as string[],
    },
    {
      payload: { name: 'Marge Simpson', age: 34 },
      expected: { name: 'Marge Simpson', age: 34 },
    },
  ])('Initialize with value: $payload', ({ payload, expected }) => {
    type Value =
      | string
      | number
      | string[]
      | { name: string; age: number };

    const { item } = useDefault<Value>(payload);

    expect(item.value).toEqual(expected);
  });

  test.each([
    {
      initial: 0,
      payload: 1,
      expected: false,
    },
    {
      initial: 0,
      payload: 0,
      expected: true,
    },
    {
      initial: 'Unknown',
      payload: 'Homer Simpson',
      expected: false,
    },
    {
      initial: 'Unknown',
      payload: 'Unknown',
      expected: true,
    },
    {
      initial: [] as string[],
      payload: ['Something new'],
      expected: false,
    },
    {
      initial: [] as string[],
      payload: [] as string[],
      expected: true,
    },
    {
      initial: { name: 'Unknown', age: -1 },
      payload: { name: 'Lisa Simpson', age: 8 },
      expected: false,
    },
    {
      initial: { name: 'Unknown', age: -1 },
      payload: { name: 'Unknown', age: -1 },
      expected: true,
    },
  ])('Check if current value equals to default value: $initial = $payload', ({ initial, payload, expected }) => {
    type Value =
      | string
      | number
      | string[]
      | { name: string; age: number };

    const { item, isDefault } = useDefault<Value>(initial);

    expect(isDefault.value).toBe(true);

    item.value = payload;

    expect(item.value).toStrictEqual(payload);
    expect(isDefault.value).toBe(expected);
  });

  test('Update with complex payload', () => {
    const DEFAULT_VALUE = {
      name: 'Unknown',
      salary: 0,
    };

    const { item } = useDefault(DEFAULT_VALUE);

    const PAYLOAD = {
      name: "Homer Simpson",
      salary: 5000,
    };

    item.value = PAYLOAD;

    expect(item.value).toEqual(PAYLOAD);
  });

  test('Update with primitive payload', () => {
    const DEFAULT_VALUE: number = 0;

    const { item } = useDefault(DEFAULT_VALUE);

    const PAYLOAD = 5000;

    item.value = PAYLOAD;

    expect(item.value).toEqual(PAYLOAD);
  });

  test('Update with partial payload', () => {
    const DEFAULT_VALUE = {
      name: 'Unknown',
      salary: 0,
    };

    const { item } = useDefault(DEFAULT_VALUE);

    item.value = { name: 'Homer Simpson' };

    expect(item.value).toEqual({ name: 'Homer Simpson', salary: 0 });

    item.value = { salary: 5000 };

    expect(item.value).toEqual({ name: 'Homer Simpson', salary: 5000 });
  });

  test('Keeps the default keys when an update contains extra keys', () => {
    const {
      item,
    } = useDefault({
      name: 'Unknown',
      age: 0,
    });

    const PAYLOAD = {
      name: 'Lisa Simpson',
      salary: 5000,
    };

    item.value = PAYLOAD;

    expect(item.value).toEqual({
      name: 'Lisa Simpson',
      age: 0,
    });
  });

  test('Reactive default value should affect the state', () => {
    type Person = {
      name: string;
      age: number;
    };

    const defaultValue = ref<Person>({
      name: 'Unknown',
      age: 0,
    });

    const {
      isDefault,
    } = useDefault(defaultValue);

    expect(isDefault.value).toEqual(true);

    defaultValue.value = {
      name: 'Homer Simpson',
      age: 36,
    };

    expect(isDefault.value).toEqual(false);
  });

  test.each([
    {
      payload: { name: 'Homer Simpson', salary: undefined },
      expected: { name: 'Homer Simpson', salary: 0 },
    },
    {
      payload: { name: 'Homer Simpson', salary: null },
      expected: { name: 'Homer Simpson', salary: 0 },
    },
  ])('Update with partial payload containing blank value: $payload.salary', ({ payload, expected }) => {
    const DEFAULT_VALUE = {
      name: 'Unknown',
      salary: 0,
    };

    const { item } = useDefault(DEFAULT_VALUE);

    item.value = { salary: 5000 };

    item.value = payload;

    expect(item.value).toEqual(expected);
  });

  test('Update with nested complex payload', () => {
    type Node = {
      name: string;
      children?: Node[] | null | undefined;
    };

    const DEFAULT_VALUE: Required<Node> = {
      name: 'Unknown',
      children: [],
    };

    const { item } = useDefault(DEFAULT_VALUE);

    item.value = {
      name: "Homer Simpson",
      children: [
        { name: "Bart Simpson" },
        { name: "Lisa Simpson" },
      ],
    };

    const EXPECTED: Node = {
      name: 'Homer Simpson',
      children: [
        { name: 'Bart Simpson' },
        { name: 'Lisa Simpson' },
      ],
    };

    expect(item.value).toEqual(EXPECTED);
  });

  test('Reset to default value', () => {
    type Person = {
      name: string;
      age: number;
      pets: string[];
    }

    const DEFAULT_VALUE: Person = {
      name: 'Unknown',
      age: 0,
      pets: [],
    };

    const PAYLOAD: Person = {
      name: 'John',
      age: 35,
      pets: ['Dog', 'Cat'],
    };

    const {
      item,
      reset,
    } = useDefault(DEFAULT_VALUE);

    item.value = PAYLOAD;

    expect(item.value).toEqual(PAYLOAD);

    reset();

    expect(item.value).toEqual(DEFAULT_VALUE);
  });

  test('Reset to default array value', () => {
    const DEFAULT_VALUE = ['The', 'Simpsons'];

    const PAYLOAD = ['Simpsons'];

    const { item, reset } = useDefault(DEFAULT_VALUE);

    item.value = PAYLOAD;

    expect(item.value).toEqual(PAYLOAD);

    reset();

    expect(item.value).toEqual(DEFAULT_VALUE);
  });

  test('Keeps the default array intact when the current array is mutated', () => {
    const defaults = ['The'];
    const { item, isDefault, reset } = useDefault(defaults);

    item.value.push('Simpsons');

    expect(defaults).toEqual(['The']);
    expect(isDefault.value).toBe(false);

    reset();
    expect(item.value).toEqual(['The']);
    expect(isDefault.value).toBe(true);

    item.value.push('Simpsons');
    expect(defaults).toEqual(['The']);
  });

  test('Uses the latest ref default for comparison and reset', () => {
    const defaults = ref({ name: 'Unknown', age: 0 });
    const { item, isDefault, update, reset } = useDefault(defaults);

    expect(isDefault.value).toBe(true);

    update(ref({ name: 'Lisa Simpson', age: 8 }));

    expect(item.value).toEqual({ name: 'Lisa Simpson', age: 8 });
    expect(isDefault.value).toBe(false);

    defaults.value = { name: 'Lisa Simpson', age: 8 };

    expect(isDefault.value).toBe(true);

    update({ age: 10 });

    reset();

    expect(item.value).toEqual({ name: 'Lisa Simpson', age: 8 });
    expect(isDefault.value).toBe(true);
  });

  test('Uses the latest getter default for comparison, updates and reset', () => {
    const defaultAge = ref(0);
    const { item, isDefault, reset } = useDefault(() => ({
      name: 'Unknown',
      age: defaultAge.value,
    }));

    expect(item.value).toEqual({ name: 'Unknown', age: 0 });
    expect(isDefault.value).toBe(true);

    defaultAge.value = 8;
    expect(isDefault.value).toBe(false);

    item.value = { name: 'Lisa Simpson', age: null };
    expect(item.value).toEqual({ name: 'Lisa Simpson', age: 8 });

    reset();
    expect(item.value).toEqual({ name: 'Unknown', age: 8 });
    expect(isDefault.value).toBe(true);
  });

  test('Restores a function property as a value', () => {
    const handler = () => 'Default handler';
    const { item } = useDefault({ handler });

    item.value = { handler: () => 'Custom handler' };
    item.value = { handler: null };

    expect(item.value.handler).toBe(handler);
  });

  test('Restores an undefined default', () => {
    const DEFAULT: { name: string | undefined } = { name: undefined };

    const {
      item,
    } = useDefault(DEFAULT);

    item.value = { name: 'Lisa Simpson' };
    item.value = { name: null };

    expect(item.value).toStrictEqual(DEFAULT);
  });
});
