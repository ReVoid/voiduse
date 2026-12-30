<script setup lang="ts">
import { useToggleGroup } from './index';

const { isFoo, isBar } = useToggleGroup(['isFoo', 'isBar']);

const {
  isPending,
  isError,
  isCompleted,
} = useToggleGroup({
  isPending: true,
  isError: false,
  isCompleted: false,
});
</script>

<template>
  <article>
    <h2>useToggleGroup</h2>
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
    <p>Switch to any status</p>

    <label>
      <span>isPending</span>
      <input type="checkbox" v-model="isPending" />
    </label>
    <label>
      <span>isError</span>
      <input type="checkbox" v-model="isError" />
    </label>

    <label>
      <span>isCompleted</span>
      <input type="checkbox" v-model="isCompleted" />
    </label>
  </article>
</template>
