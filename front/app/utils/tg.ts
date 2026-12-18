/**
 * Tradução global: use em services, utils e composables, onde `useI18n()`
 * não pode ser chamado. Em componentes, use `$t` / `useI18n()`.
 */
export function tg(key: string, params: Record<string, unknown> = {}): string {
    return useNuxtApp().$i18n.t(key, params)
}
