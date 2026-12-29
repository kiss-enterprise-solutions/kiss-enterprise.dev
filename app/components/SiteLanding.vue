<script setup lang="ts">
import { copy, contactForm, github, type Locale } from "~/data/site";
import {
  getRequisiteRows,
  requisitesCopy,
  requisitesPath,
} from "~/data/requisites";

const props = defineProps<{ locale: Locale }>();
const t = computed(() => copy[props.locale]);
const menuOpen = ref(false);
const businessRows = computed(() => getRequisiteRows(props.locale));
const footerRequisites = computed(() =>
  businessRows.value.filter((row) =>
    ["legalName", "inn", "ogrnip"].includes(row.key),
  ),
);
const anchors = ["services", "approach", "projects", "about"];
const siteUrl = "https://kiss-enterprise.dev";
const canonical = computed(() =>
  props.locale === "ru" ? siteUrl + "/" : siteUrl + "/en/",
);

useHead(() => ({
  htmlAttrs: { lang: props.locale },
  link: [
    { rel: "canonical", href: canonical.value },
    { rel: "alternate", hreflang: "ru", href: siteUrl + "/" },
    { rel: "alternate", hreflang: "en", href: siteUrl + "/en/" },
    { rel: "alternate", hreflang: "x-default", href: siteUrl + "/" },
  ],
}));
useSeoMeta({
  title: () => t.value.title,
  description: () => t.value.description,
  ogTitle: () => t.value.title,
  ogDescription: () => t.value.description,
  ogUrl: () => canonical.value,
  ogType: "website",
  ogSiteName: "KISS Enterprise Solutions",
  ogImage: siteUrl + "/web-app-manifest-512x512.png",
  ogLocale: () => (props.locale === "ru" ? "ru_RU" : "en_US"),
  twitterCard: "summary",
});
</script>

<template>
  <a class="visually-hidden-focusable skip-link" href="#main">{{ t.skip }}</a>
  <header class="site-header sticky-top">
    <nav
      class="container navbar navbar-expand-lg py-3"
      :aria-label="t.navLabel"
    >
      <NuxtLink
        :to="locale === 'ru' ? '/' : '/en/'"
        class="navbar-brand brand-lockup"
      >
        <img src="/logo.svg" width="38" height="44" alt="" />
        <span><strong>KISS</strong><small>Enterprise Solutions</small></span>
      </NuxtLink>
      <button
        class="navbar-toggler"
        type="button"
        :aria-label="t.menu"
        aria-controls="site-nav"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div
        id="site-nav"
        class="collapse navbar-collapse"
        :class="{ show: menuOpen }"
      >
        <ul class="navbar-nav ms-lg-auto align-items-lg-center gap-lg-3">
          <li v-for="(label, i) in t.nav" :key="anchors[i]" class="nav-item">
            <a
              class="nav-link"
              :href="'#' + anchors[i]"
              @click="menuOpen = false"
              >{{ label }}</a
            >
          </li>
          <li class="nav-item">
            <NuxtLink
              class="nav-link lang-link"
              :to="t.localePath"
              :lang="locale === 'ru' ? 'en' : 'ru'"
              >{{ t.language }}</NuxtLink
            >
          </li>
          <li class="nav-item">
            <a
              class="btn btn-primary px-4"
              href="#contact"
              @click="menuOpen = false"
              >{{ t.contact }}</a
            >
          </li>
        </ul>
      </div>
    </nav>
  </header>

  <main id="main">
    <section class="hero-section">
      <div class="container py-5">
        <div class="row align-items-center g-5 hero-row">
          <div class="col-lg-7">
            <p class="eyebrow mb-3">{{ t.eyebrow }}</p>
            <h1 class="hero-title mb-4">{{ t.headline }}</h1>
            <p class="hero-lead mb-4">{{ t.lead }}</p>
            <div class="d-flex flex-wrap gap-3">
              <a class="btn btn-primary btn-lg" href="#contact"
                >{{ t.contact }}
                <i class="bi bi-arrow-up-right ms-2" aria-hidden="true"></i
              ></a>
              <a class="btn btn-outline-light btn-lg" href="#services">{{
                t.servicesLink
              }}</a>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="brand-panel">
              <div class="brand-panel-inner">
                <img
                  src="/logo.svg"
                  alt="KISS Enterprise Solutions"
                  width="210"
                  height="241"
                />
                <div class="brand-panel-wordmark">
                  KISS<span>Enterprise Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="assurance-strip row g-3">
          <div v-for="item in t.assurance" :key="item" class="col-md-4">
            <i class="bi bi-check-circle me-2" aria-hidden="true"></i>{{ item }}
          </div>
        </div>
      </div>
    </section>

    <section id="services" class="section-space container">
      <div class="section-intro">
        <h2>{{ t.servicesTitle }}</h2>
        <p>{{ t.servicesIntro }}</p>
      </div>
      <div class="row g-3 g-lg-4">
        <div
          v-for="service in t.services"
          :key="service.title"
          class="col-md-6 col-xl-4"
        >
          <article class="service-card h-100">
            <i
              :class="'bi bi-' + service.icon"
              class="service-icon"
              aria-hidden="true"
            ></i>
            <h3>{{ service.title }}</h3>
            <p>{{ service.desc }}</p>
            <a class="service-link" href="#contact"
              >{{ t.contact }}
              <i class="bi bi-arrow-right" aria-hidden="true"></i
            ></a>
          </article>
        </div>
        <div class="col-md-6 col-xl-4">
          <div class="service-card service-cta h-100">
            <h3>{{ t.ctaTitle }}</h3>
            <p>{{ t.ctaDesc }}</p>
            <a class="btn btn-light align-self-start" href="#contact">{{
              t.contact
            }}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="problem-section section-space">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-4">
            <h2 class="section-title">{{ t.problemsTitle }}</h2>
          </div>
          <div class="col-lg-8">
            <div v-for="item in t.problems" :key="item[0]" class="problem-row">
              <i class="bi bi-arrow-return-right" aria-hidden="true"></i>
              <div>
                <h3>{{ item[0] }}</h3>
                <p>{{ item[1] }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="approach" class="section-space container">
      <div class="row g-5">
        <div class="col-lg-5">
          <h2 class="section-title">{{ t.approachTitle }}</h2>
          <p class="section-lead">{{ t.approachIntro }}</p>
        </div>
        <div class="col-lg-7">
          <div class="row g-4">
            <div v-for="item in t.values" :key="item[0]" class="col-sm-6">
              <div class="value-item">
                <h3>{{ item[0] }}</h3>
                <p>{{ item[1] }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr class="section-divider" />
      <h2 class="section-title mb-4">{{ t.processTitle }}</h2>
      <ol class="row g-4 list-unstyled process-list mb-0">
        <li
          v-for="(step, i) in t.steps"
          :key="step[0]"
          class="col-sm-6 col-lg-4"
        >
          <div class="step-item">
            <span class="step-number">{{
              String(i + 1).padStart(2, "0")
            }}</span>
            <div>
              <h3>{{ step[0] }}</h3>
              <p>{{ step[1] }}</p>
            </div>
          </div>
        </li>
      </ol>
    </section>

    <section class="section-space format-section">
      <div class="container">
        <div class="section-intro">
          <h2>{{ t.formatsTitle }}</h2>
          <p>{{ t.estimate }}</p>
        </div>
        <div class="row g-3">
          <div v-for="item in t.formats" :key="item[0]" class="col-md-4">
            <article class="format-card h-100">
              <h3>{{ item[0] }}</h3>
              <p>{{ item[1] }}</p>
              <a class="service-link" href="#contact"
                >{{ t.contact }}
                <i class="bi bi-arrow-right" aria-hidden="true"></i
              ></a>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="container section-space">
      <h2 class="section-title mb-4">{{ t.projectsTitle }}</h2>
      <div class="row g-4">
        <div class="col-lg-7">
          <article class="project-card h-100">
            <div class="project-icon">
              <i class="bi bi-diagram-2" aria-hidden="true"></i>
            </div>
            <p class="project-label">{{ t.researchLabel }}</p>
            <h3>{{ t.researchTitle }}</h3>
            <p>{{ t.researchDesc }}</p>
          </article>
        </div>
        <div class="col-lg-5">
          <article class="project-card project-open h-100">
            <div class="project-icon">
              <i class="bi bi-github" aria-hidden="true"></i>
            </div>
            <h3>{{ t.openTitle }}</h3>
            <p>{{ t.openDesc }}</p>
            <a class="service-link" :href="github"
              >{{ t.githubLink }}
              <i class="bi bi-arrow-up-right" aria-hidden="true"></i
            ></a>
          </article>
        </div>
      </div>
    </section>

    <section id="about" class="about-section section-space">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-7">
            <h2 class="section-title">{{ t.aboutTitle }}</h2>
            <p class="section-lead">{{ t.aboutDesc }}</p>
          </div>
          <div class="col-lg-5">
            <div class="about-card">
              <img src="/logo.svg" alt="" width="62" height="72" />
              <div>
                <h3>{{ t.aboutCardTitle }}</h3>
                <p>{{ t.aboutCardText }}</p>
              </div>
            </div>
          </div>
        </div>
        <hr class="section-divider" />
        <div class="row align-items-center g-3">
          <div class="col-lg-4">
            <h3>{{ t.stackTitle }}</h3>
            <p class="mb-0">{{ t.stackDesc }}</p>
          </div>
          <div class="col-lg-8">
            <ul class="stack-list list-unstyled mb-0">
              <li
                v-for="tech in [
                  'TypeScript',
                  'Vue',
                  'Nuxt',
                  'NestJS',
                  'PostgreSQL',
                  'Linux',
                  'Docker',
                  'Podman',
                ]"
                :key="tech"
              >
                {{ tech }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="container section-space">
      <div class="row g-5">
        <div class="col-lg-4">
          <h2 class="section-title">{{ t.faqTitle }}</h2>
        </div>
        <div class="col-lg-8">
          <details v-for="item in t.faq" :key="item[0]" class="faq-item">
            <summary>{{ item[0] }}</summary>
            <p>{{ item[1] }}</p>
          </details>
        </div>
      </div>
    </section>

    <section id="contact" class="container pb-5">
      <div class="contact-panel">
        <div>
          <h2>{{ t.ctaTitle }}</h2>
          <p>{{ t.ctaDesc }}</p>
        </div>
        <div class="contact-action">
          <a
            class="btn btn-light btn-lg"
            :href="contactForm"
            target="_blank"
            rel="noopener noreferrer"
            >{{ t.formButton }}
            <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a
          ><small>{{ t.formNote }}</small>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container py-4">
      <div class="row g-4 align-items-start">
        <div class="col-lg-5">
          <div class="brand-lockup footer-brand">
            <img src="/logo.svg" alt="" width="36" height="42" /><span
              ><strong>KISS</strong><small>Enterprise Solutions</small></span
            >
          </div>
          <p class="mt-3 mb-0">{{ t.footer }}</p>
          <dl v-if="footerRequisites.length" class="mt-3 mb-0 small">
            <div
              v-for="row in footerRequisites"
              :key="row.key"
              class="d-flex flex-wrap gap-1"
            >
              <dt>{{ row.label }}:</dt>
              <dd class="mb-1 text-break">{{ row.value }}</dd>
            </div>
          </dl>
        </div>
        <div class="col-lg-7">
          <nav class="footer-links" :aria-label="t.footerNav">
            <a
              v-for="(label, i) in t.nav"
              :key="anchors[i]"
              :href="'#' + anchors[i]"
              >{{ label }}</a
            ><a href="#contact">{{ t.contact }}</a
            ><a :href="github">GitHub</a>
            <NuxtLink v-if="businessRows.length" :to="requisitesPath(locale)">{{
              requisitesCopy[locale].title
            }}</NuxtLink>
          </nav>
        </div>
      </div>
      <hr />
      <small>© {{ new Date().getFullYear() }} KISS Enterprise Solutions</small>
    </div>
  </footer>
</template>
