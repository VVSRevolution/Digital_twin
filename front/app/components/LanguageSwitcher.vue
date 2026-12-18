<!-- components/LanguageSwitcher.vue -->
<template>
  <SelectButton
      :allowEmpty="false"
      :aria-label="$t('common.language')"
      :modelValue="locale"
      :options="locales"
      optionLabel="name"
      optionValue="code"
      size="small"
      @update:modelValue="setLocale"
  />
</template>

<script lang="ts" setup>
const {locale, locales, setLocale} = useI18n()
</script>
