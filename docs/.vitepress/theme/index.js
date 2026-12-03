// 自定义主题入口（Git 与版本控制）
// ------------------------------------------------------------
// 本站此前没有 theme 目录，直接用 VitePress 默认主题。
// 现在补一个入口，只做两件事：
//   1) 引入自绘目录式首页的样式 home.css，以及 custom.css（墨绿品牌色）
//   2) 注册 CourseIndex 组件，供 docs/index.md 使用
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import './home.css'
import CourseIndex from './components/CourseIndex.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CourseIndex', CourseIndex)
  }
}