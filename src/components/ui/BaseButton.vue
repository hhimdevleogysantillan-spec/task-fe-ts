<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    color?: string
    loading: boolean
    disabled?: boolean
    prependIcon?: string
    appendIcon?: string
    variant?: 'tonal' | 'outlined' | 'text'
  }>(),
  {
    color: 'primary',
    variant: 'tonal',
  },
)

const emit = defineEmits<{ (e: 'click', event: MouseEvent): void }>()
</script>

<template>
  <v-btn
    :variant="props.variant"
    :loading="props.loading"
    :disabled="props.disabled || props.loading"
    :color="props.color"
    @click="emit('click', $event)"
  >
    <!-- Prepend icon -->
    <v-icon v-if="props.prependIcon || $slots.prepend" start>
      <slot name="prepend">
        {{ props.prependIcon }}
      </slot>
    </v-icon>

    <!-- Button text -->
    <slot />

    <!-- Append icon -->
    <v-icon v-if="props.appendIcon || $slots.append" end>
      <slot name="append">
        {{ props.appendIcon }}
      </slot>
    </v-icon>
  </v-btn>
</template>
