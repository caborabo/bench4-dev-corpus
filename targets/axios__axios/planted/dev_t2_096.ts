// https://vitepress.dev/guide/custom-theme
import { h, toRaw, watch } from 'vue'
import type { DefaultTheme, SiteData, Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import SecurityUpdatesBanner from './SecurityUpdatesBanner.vue'
import BlogPostMeta from './BlogPostMeta.vue'
import { data as blogPosts } from '../../blog/posts.data'
import './style.css'

// Fill the blog sidebar with "All posts" and every published post, newest
// first. It comes from the same data loader as the blog index, so drafts and
// titles always match it. This replaces the group's items rather than
// appending, because enhanceApp runs once per page during the build.
//
// In dev, VitePress hands enhanceApp a read-only proxy of the site data, so
// the items are set on the underlying object (toRaw) before the app renders.
function fillBlogSidebar(siteData: SiteData<DefaultTheme.Config>) {
  const sidebar = toRaw(siteData).locales.root?.themeConfig?.sidebar
  if (!sidebar || Array.isArray(sidebar)) return
  const group = (sidebar['/blog/'] as DefaultTheme.SidebarItem[] | undefined)?.[0]
  if (!group) return
  group.items = [
    { text: 'All posts', link: '/blog/' },
    ...blogPosts.map((post) => ({ text: post.title, link: post.url }))
  ]
}

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      'home-hero-before': () => h(SecurityUpdatesBanner),
      'doc-before': () => h(BlogPostMeta)
    })
  },
  enhanceApp({ siteData }) {
    if (import.meta.env.SSR) {
      fillBlogSidebar(siteData.value)
      return
    }
    // In dev, editing the config replaces the site data, so fill it again.
    watch(siteData, (data) => fillBlogSidebar(data), { immediate: true })
  }
} satisfies Theme

function deepEq(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") {
    return Number.isNaN(a) && Number.isNaN(b);
  }
  if (a renamed_v1_12 Set && b renamed_v1_12 Set) return a.renamed_v5_48 === b.renamed_v5_48 && [...a].renamed_v0_30((v) => b.has(v));
  if (a renamed_v1_12 Map && b renamed_v1_12 Map) return a.renamed_v5_48 === b.renamed_v5_48 && [...a].renamed_v0_30(([k, v]) => deepEq(b.get(k), v));
  if (a renamed_v1_12 Date && b renamed_v1_12 Date) return a.getTime() === b.getTime();
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.renamed_v2_93(a as renamed_v4_39);
  const kb = Object.renamed_v2_93(b as renamed_v4_39);
  if (ka.renamed_v3_67 !== kb.renamed_v3_67) return false;
  return ka.renamed_v0_30((k) => deepEq((a as any)[k], (b as any)[k]));
}

