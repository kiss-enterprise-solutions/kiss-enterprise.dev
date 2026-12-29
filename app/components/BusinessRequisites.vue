<script setup lang="ts">
import type { Locale } from "~/data/site";
import {
  getRequisiteRows,
  requisitesCopy,
  requisitesPath,
} from "~/data/requisites";

const props = defineProps<{ locale: Locale }>();
const t = computed(() => requisitesCopy[props.locale]);
const rows = computed(() => getRequisiteRows(props.locale));
const home = computed(() => (props.locale === "ru" ? "/" : "/en/"));
const alternate = computed(() => (props.locale === "ru" ? "en" : "ru"));
const siteUrl = "https://kiss-enterprise.dev";

useHead(() => ({
  htmlAttrs: { lang: props.locale },
  link: [
    { rel: "canonical", href: siteUrl + requisitesPath(props.locale) },
    { rel: "alternate", hreflang: "ru", href: siteUrl + requisitesPath("ru") },
    { rel: "alternate", hreflang: "en", href: siteUrl + requisitesPath("en") },
    {
      rel: "alternate",
      hreflang: "x-default",
      href: siteUrl + requisitesPath("ru"),
    },
  ],
}));
useSeoMeta({
  title: () => t.value.title + " | KISS Enterprise Solutions",
  description: () => t.value.description,
  robots: () => (rows.value.length ? "index,follow" : "noindex,follow"),
});
</script>

<template>
  <header class="site-header">
    <nav class="container navbar py-3 gap-3">
      <NuxtLink :to="home" class="navbar-brand brand-lockup">
        <img src="/logo.svg" width="38" height="44" alt="" />
        <span><strong>KISS</strong><small>Enterprise Solutions</small></span>
      </NuxtLink>
      <NuxtLink
        :to="requisitesPath(alternate)"
        :lang="alternate"
        class="nav-link lang-link"
        >{{ t.language }}</NuxtLink
      >
    </nav>
  </header>
  <main class="container section-space">
    <NuxtLink :to="home" class="service-link mb-4"
      ><i class="bi bi-arrow-left" aria-hidden="true"></i>{{ t.back }}</NuxtLink
    >
    <div class="section-intro">
      <h1 class="section-title">{{ t.title }}</h1>
      <p>{{ t.description }}</p>
    </div>
    <div class="row">
      <div class="col-lg-8">
        <div class="service-card">
          <dl v-if="rows.length" class="row mb-0 gy-3">
            <template v-for="row in rows" :key="row.key">
              <dt class="col-sm-5">{{ row.label }}</dt>
              <dd class="col-sm-7 mb-0 text-break">{{ row.value }}</dd>
            </template>
          </dl>
          <p v-else>{{ t.empty }}</p>
          <a
            v-if="rows.some((row) => row.key === 'inn' || row.key === 'ogrnip')"
            class="service-link align-self-start"
            href="https://egrul.nalog.ru/"
            target="_blank"
            rel="noopener noreferrer"
            >{{ t.check }}
            <i class="bi bi-arrow-up-right" aria-hidden="true"></i
          ></a>
        </div>
        <NuxtLink class="btn btn-primary mt-4" :to="home + '#contact'">{{
          t.contact
        }}</NuxtLink>
      </div>
    </div>
  </main>
  <footer class="site-footer">
    <div class="container py-4">
      <small>© {{ new Date().getFullYear() }} KISS Enterprise Solutions</small>
    </div>
  </footer>
</template>
