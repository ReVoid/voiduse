<script setup lang="ts">
import {
  UseLoading,
  UsePagination,
  UseDefault,
  UseValidation,
  UseSize,
  UseLocale,
  UseTimeZone,
  UseList,
  UseToggleGroup,
} from './demos';
</script>

<template>
  <article>
    <h2>useLoading</h2>
    <UseLoading />
  </article>

  <article>
    <h2>usePagination</h2>
    <UsePagination />
  </article>

  <article>
    <h2>useDefault</h2>
    <UseDefault />
  </article>

  <article>
    <h2>useValidation</h2>
    <UseValidation />
  </article>

  <article>
    <h2>useSize</h2>
    <UseSize />
  </article>

  <article>
    <h2>useLocale</h2>
    <UseLocale />
  </article>

  <article>
    <h2>useTimeZone</h2>
    <UseTimeZone />
  </article>

  <article>
    <h2>useList</h2>
    <UseList />
  </article>

  <article>
    <h2>useToggleGroup</h2>
    <UseToggleGroup />
  </article>
</template>
