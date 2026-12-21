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
    <p>Click any checkbox and the others will be unchecked themself</p>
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
    <p>Try objects too</p>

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
