import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const config = defineConfig({
    title: 'whirred.io',
    description: 'Engineering notes, experiments, and discoveries from building software.',
    lang: 'en-US',
    cleanUrls: true,
    appearance: 'dark',
    lastUpdated: true,
    head: [
        ['meta', { name: 'theme-color', content: '#0f172a' }],
        [
            'script',
            {},
            "(() => { try { const key = 'vitepress-theme-appearance'; if (!localStorage.getItem(key)) localStorage.setItem(key, 'dark'); } catch (_) {} })();"
        ]
    ],
    themeConfig: {
        siteTitle: 'whirred.io',
        aside: false,
        search: { provider: 'local' },
        nav: [
            { text: 'Topics', link: '/engineering' },
            { text: 'Articles', link: '/articles/' },
            { text: 'Projects', link: '/projects/' },
            { text: 'Ecosystem', link: '/projects/ecosystem' }
        ],
        sidebar: {
            '/projects/': [
                { text: 'Projects', items: [{ text: 'All Projects', link: '/projects/' }, { text: 'Ecosystem', link: '/projects/ecosystem' }] },
                { text: "Games and simulation", collapsed: false, items: [{ text: "Fairlanes", link: '/projects/fairlanes' }, { text: "Vectorburn", link: '/projects/vectorburn' }, { text: "Hyperverse", link: '/projects/hyperverse' }, { text: "Dross Engine", link: '/projects/dross-engine' }, { text: "Teenyverse", link: '/projects/teenyverse' }] },
                { text: "Systems and infrastructure", items: [{ text: "Moonshot OS", link: '/projects/moonshot-os' }, { text: "Devastation", link: '/projects/devastation' }] },
                { text: "Historical projects", items: [{ text: "Blackbeard and Rackam", link: '/projects/blackbeard-rackam' }, { text: "Coelacanth", link: '/projects/coelacanth' }, { text: "MNBME", link: '/projects/mnbme' }] },
                { text: "Development infrastructure", collapsed: false, items: [{ text: "Mobilis", link: '/projects/mobilis' }, { text: "Manyfold", link: '/projects/manyfold' }, { text: "Manyfold Chibi Fantasy", link: '/projects/manyfold-chibi-fantasy' }, { text: "Manyfold Fantasy Environments", link: '/projects/manyfold-fantasy-environments' }, { text: "Manyfold Fantasy Creatures", link: '/projects/manyfold-fantasy-creatures' }, { text: "Marlinspike (Vue-inspired C++/WASM)", link: '/projects/marlinspike' }, { text: "Pyspire", link: '/projects/pyspire' }, { text: "Storyteller", link: '/projects/storyteller' }, { text: "Scruffy Lives", link: '/projects/scruffy' }, { text: "Feral", link: '/projects/feral' }, { text: "CMake::AST (Cast)", link: '/projects/cmake-ast' }, { text: "Devknife", link: '/projects/devknife' }, { text: "SMLmaker", link: '/projects/smlmaker' }, { text: "Faultline", link: '/projects/faultline' }] },
                { text: "Applications and libraries", collapsed: false, items: [{ text: "Melstars", link: '/projects/melstars-boot-animation' }, { text: "Meldritch", link: '/projects/meldritch' }, { text: "Orinoco", link: '/projects/orinoco' }, { text: "Gremlin", link: '/projects/gremlin' }, { text: "Rubellum", link: '/projects/rubellum' }, { text: "Datawires", link: '/projects/datawires' }, { text: "RetroUI Rails", link: '/projects/retroui-rails' }, { text: "RetroUI Marlinspike", link: '/projects/retroui-marlinspike' }] }
            ],
            '/articles/': [
            {
                text: 'Articles',
                items: [
                    { text: 'All Articles', link: '/articles/' },
                    { text: 'Syracuse III', link: '/articles/syracuse-iii' },
                    { text: 'GraphQL at Scale', link: '/articles/series/IAM-System-Demo/graphql-at-scale-first-draft' },
                    {
                        text: 'Migration Demos',
                        items: [
                            { text: 'Python to Go: Strangler Fig Demo', link: '/articles/strangler-fig-demo' }
                        ]
                    },
                    {
                        text: 'GraphQL Auth Explosion Case Study',
                        collapsed: false,
                        items: [
                            { text: 'Start Here', link: '/articles/series/IAM-System-Demo/iam-system-demo-from-scaffold-to-scale' },
                            { text: 'Series Home', link: '/articles/series/IAM-System-Demo/iam-system-demo' },
                            { text: 'Overview', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-case-study' },
                            { text: 'Part 1: Recursive SQL', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-part-1-cte' },
                            { text: 'Part 2: Multiple Object Retrieval', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-part-2-multiple-object-retrieval' },
                            { text: 'Part 3: Multiple Object Authorization', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-part-3-multiple-object-authorization' },
                            { text: 'Part 4: Redis Cache', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-part-4-redis-cache-per-service' },
                            { text: 'Part 5: Smart APIs', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-part-5-smart-apis' },
                            { text: 'Part 6: GraphQL and Dataloader', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-part-6-graphql-and-dataloader' },
                            { text: 'Conclusion', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-conclusion' },
                            { text: 'Future Explorations', link: '/articles/series/IAM-System-Demo/graphql-auth-explosion-future-explorations' }
                        ]
                    },
                    {
                        text: 'Developer Affordances',
                        collapsed: false,
                        items: [
                            { text: 'Scaffold: Distributed Platform', link: '/articles/series/IAM-System-Demo/dev-affordances-distributed-platform-in-10-minutes' },
                            { text: 'ActiveResource Default Implementation', link: '/articles/series/IAM-System-Demo/dev-affordances-activeresource-default-implementation' },
                            { text: 'Explicit Authorization Boundaries', link: '/articles/series/IAM-System-Demo/dev-affordances-explicit-authorization-boundaries' },
                            { text: 'Cross-Service Resource Gems', link: '/articles/series/IAM-System-Demo/dev-affordances-cross-service-resource-gems' },
                            { text: 'Creating a Million Users', link: '/articles/series/IAM-System-Demo/dev-affordances-creating-a-million-users' },
                            { text: 'Devcontainers for Local Systems', link: '/articles/series/IAM-System-Demo/devcontainers-for-local-distributed-systems' },
                            { text: 'Foreman Process Orchestration', link: '/articles/series/IAM-System-Demo/foreman-for-local-process-orchestration' }
                        ]
                    },
                    {
                        text: 'Engineering Essays',
                        collapsed: false,
                        items: [
                            { text: 'Finer Points of Exception Handling', link: '/articles/finer-points-exception-handling' },
                            { text: "The Database Doesn't Have to Look Like the Data", link: '/articles/syracuse-database-doesnt-have-to-look-like-data' }
                        ]
                    }
                ]
            }
            ]
        }
    },
    markdown: {
        theme: {
            light: 'github-light',
            dark: 'github-dark'
        },
        lineNumbers: true
    },
    mermaid: {
        theme: 'dark',
        sequence: {
            noteMargin: 24
        }
    }
})

export default withMermaid(config)
