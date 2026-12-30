<script setup lang="ts">
import {
  useValidation,
} from './index';

const { form, isValid, isLoading, validation, reset, validate, submit } = useValidation(
  { firstName: '', lastName: '', age: 30, max: 70 },
  {
    firstName: [
      (value) => value.trim().length >= 1 || 'This field is required',
      (value) => value.trim().length >= 3 || `You entered ${3 - value.length} less then 3 characters`,
      (value) =>
        new Promise((resolve) =>
          setTimeout(() => {
            const isValid: boolean = value.trim().length <= 6;
            resolve(isValid ? true : `You entered ${6 - value.length} more than 6 characters`);
          }, 3000),
        ),
    ],
    lastName: [(value) => value.trim().length >= 1 || 'This field is also required'],
    age: [(value, form) => value <= form.max || `You entered ${value} which is more than ${form.max}`],
    max: [() => true], // TODO: Add optional type ;)
  },
);

function onSubmit(): void {
  const payload = submit();

  if (isValid.value) {
    const output = [payload.firstName, payload.lastName].join(' ');
    return console.log(`${output} has been successfully submitted`);
  }

  return console.error('Something went wrong');
}
</script>

<template>
  <article>
    <h2>useValidation</h2>

    <form novalidate @submit.prevent>
      <h3>Form isValid: {{ isValid }}</h3>

      <p v-if="isLoading">Validating...</p>

      <div>
        <label>
          <span>Firstname</span>
          <input v-model="form.firstName" :class="{ valid: validation.firstName.isValid }" />
        </label>
        <p :class="{ invalid: validation.firstName.isInvalid }">
          {{ validation.firstName.isPending ? 'Pending...' : validation.firstName.message }}
        </p>
      </div>
      <div>
        <label>
          <span>Lastname</span>
          <input v-model="form.lastName" :class="{ valid: validation.lastName.isValid }" />
        </label>
        <p :class="{ invalid: validation.lastName.isInvalid }">
          {{ validation.lastName.isPending ? 'Pending...' : validation.lastName.message }}
        </p>
      </div>

      <div>
        <label>
          <span>Age</span>
          <input v-model.number="form.age" :class="{ valid: validation.age.isValid }" />
          <input v-model.number="form.max" type="number" />
        </label>
        <p :class="{ invalid: validation.age.isInvalid }">
          {{ validation.lastName.isPending ? 'Pending...' : validation.age.message }}
        </p>
      </div>
      <div>
        <button @click="reset">Reset</button>
        <button @click="validate">Validate</button>
        <button @click="onSubmit">Submit</button>
      </div>
    </form>
  </article>

</template>

<style lang="scss">
input.valid {
  border: 1px solid green;
}

input.invalid {
  color: red;
}

p.valid {
  color: green;
}

p.invalid {
  color: red;
}
</style>
