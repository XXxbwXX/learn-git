<script setup>
// 自绘目录式首页
// ------------------------------------------------------------
// 首页不再用 VitePress 默认的 hero + features 卡片网格，改成「课程目录」。
// 所有文案与章节数据都放在各站 config.mjs 的 themeConfig.course 里，
// 组件本身六个站共用一份，改版时只改配置不动组件。
import { computed } from 'vue'
import { useData } from 'vitepress'

const { theme } = useData()
const course = computed(() => theme.value.course || { chapters: [] })
const unit = computed(() => course.value.unit || '篇')
</script>

<template>
  <div class="ci" :class="course.variant ? 'ci--' + course.variant : ''">
    <component :is="course.greet" v-if="course.greet" class="ci__greet" />

    <header class="ci__head">
      <div class="ci__head-main">
        <p class="ci__eyebrow" v-if="course.eyebrow">{{ course.eyebrow }}</p>
        <h1 class="ci__title">{{ course.title }}</h1>
        <p class="ci__lead">{{ course.lead }}</p>
        <div class="ci__actions" v-if="course.actions && course.actions.length">
          <a
            v-for="(a, i) in course.actions"
            :key="a.link"
            class="ci__btn"
            :class="{ 'ci__btn--primary': i === 0 }"
            :href="a.link"
          >{{ a.text }}</a>
        </div>
      </div>

      <div class="ci__art" v-if="course.art">
        <component :is="course.art.component" v-if="course.art.component" :size="course.art.size" />
        <img v-else :src="course.art.src" :alt="course.art.alt || ''" />
      </div>
    </header>

    <section class="ci__catalog">
      <h2 class="ci__catalog-title">{{ course.catalogTitle || '课程目录' }}</h2>
      <ol class="ci__grid">
        <li class="ci__card" v-for="c in course.chapters" :key="c.num + c.title">
          <div class="ci__card-head">
            <span class="ci__num">{{ c.num }}</span>
            <h3 class="ci__card-title">{{ c.title }}</h3>
            <span class="ci__count">{{ c.lessons.length }} {{ unit }}</span>
          </div>
          <p class="ci__desc">{{ c.desc }}</p>
          <ul class="ci__list" v-if="c.lessons.length === 1">
            <li><a :href="c.lessons[0].link">{{ c.lessons[0].title }}</a></li>
          </ul>
          <details class="ci__more" v-else>
            <summary>本章 {{ c.lessons.length }} {{ unit }}</summary>
            <ul class="ci__list">
              <li v-for="l in c.lessons" :key="l.link"><a :href="l.link">{{ l.title }}</a></li>
            </ul>
          </details>
          <a class="ci__enter" v-if="c.lessons.length > 1" :href="c.link">{{ c.linkText || '进入本章' }}</a>
        </li>
      </ol>
    </section>

    <footer class="ci__foot" v-if="course.sisters && course.sisters.length">
      <span class="ci__foot-label">姊妹站</span>
      <a v-for="s in course.sisters" :key="s.link" :href="s.link">{{ s.text }}</a>
    </footer>
  </div>
</template>
