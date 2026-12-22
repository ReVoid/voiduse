<script setup lang="ts">
import { useToggleGroup } from '@/composables';

const { isFoo, isBar } = useToggleGroup(['isFoo', 'isBar']);

const { firstName, lastName } = useToggleGroup({
  firstName: 'John',
  lastName: 'Doe',
});
</script>

<template>
  <article>
    <p>Checking one box automatically unchecks the others.</p>
    <label>
      <span>isFoo</span>
      <input type="checkbox" v-model="isFoo" />
    </label>

    <label>
      <span>isBar</span>
      <input type="checkbox" v-model="isBar" />
    </label>
  </article>

  <article>
    <p>You can also initialize a toggle group from an object.</p>

    <label>
      <span>firstName</span>
      <input type="checkbox" v-model="firstName" />
    </label>
    <label>
      <span>lastName</span>
      <input type="checkbox" v-model="lastName" />
    </label>
  </article>
</template>
