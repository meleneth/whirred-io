import { h } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import O11yStackSelector from './components/O11yStackSelector.vue'
import StackPanel from './components/StackPanel.vue'
import { installDiagramLightbox } from './diagramLightbox'
import './style.css'

const theme: Theme = {
    extends: DefaultTheme,
    Layout: {
        setup() {
            const { frontmatter } = useData()
            return () => h(DefaultTheme.Layout, null, {
                'doc-before': () => {
                    const published = frontmatter.value.editorialStatus === 'published'
                    return h('span', {
                        class: 'VPBadge ' + (published ? 'tip' : 'warning'),
                        title: published ? 'Editorially approved' : 'Working material; not editorially approved'
                    }, published ? 'Published' : 'Draft')
                }
            })
        }
    },
    enhanceApp({ app }) {
        app.component('O11yStackSelector', O11yStackSelector)
        app.component('StackPanel', StackPanel)
        installDiagramLightbox()
    }
}

export default theme
