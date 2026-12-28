import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/document-library/',
  title: 'wfj blog',
  description: 'wfj的笔记',
  vite: {
    assetsInclude: ['**/*.awebp']
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      {
        text: '开发',
        items: [
          { text: '前端基础', link: '/开发/前端基础/html/H5开发FAQ' },
          { text: '前端进阶', link: '/开发/前端进阶/vue3/Vue3开发注意事项' },
          { text: '前端工程化', link: '/开发/前端工程化/开发/git使用' },
          {
            text: '程序员储备',
            link: '/开发/程序员储备/正则/学习正则表达式'
          },
          { text: '面试', link: '/开发/面试/前端面试资源汇总' }
        ]
      },
      {
        text: '生活',
        items: [
          { text: '心理学', link: '/生活/心理学/需求层次理论' },
          { text: '积累', link: '/生活/积累/良句' },
          { text: '提升', link: '/生活/提升/坚持运动的理由' },
          { text: '工具', link: '/生活/工具/提前还款计算' }
        ]
      },
      { text: '书籍', link: '/书籍/' }
    ],

    // 每个大章节一个键：进入该章节任意文章时，左侧栏始终显示整节全貌
    sidebar: {
      '/开发/前端基础/': [
        {
          text: 'html',
          items: [
            { text: 'H5开发FAQ', link: '/开发/前端基础/html/H5开发FAQ' }
          ]
        },
        {
          text: 'css',
          items: [
            { text: '盒模型及BFC', link: '/开发/前端基础/css/盒模型及BFC' },
            { text: 'H5开发常用', link: '/开发/前端基础/css/H5开发常用' },
            { text: '面试题', link: '/开发/前端基础/css/面试题' },
            { text: '有趣的css', link: '/开发/前端基础/css/有趣的css' },
            {
              text: '自适应和响应式布局',
              link: '/开发/前端基础/css/自适应和响应式布局'
            }
          ]
        },
        {
          text: 'js',
          items: [
            {
              text: '基础',
              items: [
                {
                  text: '数据类型的判断',
                  link: '/开发/前端基础/js/基础/数据类型/数据类型的判断'
                },
                {
                  text: '数据类型的转换',
                  link: '/开发/前端基础/js/基础/数据类型/数据类型的转换'
                },
                { text: '闭包', link: '/开发/前端基础/js/基础/闭包' },
                { text: '事件循环', link: '/开发/前端基础/js/基础/事件循环' },
                { text: '原型链', link: '/开发/前端基础/js/基础/原型链' },
                { text: 'this指向', link: '/开发/前端基础/js/基础/this指向' }
              ]
            },
            {
              text: '封装',
              items: [
                {
                  text: '防抖与节流',
                  link: '/开发/前端基础/js/封装/防抖与节流/'
                },
                { text: '深拷贝', link: '/开发/前端基础/js/封装/深拷贝' },
                {
                  text: '数组扁平化',
                  link: '/开发/前端基础/js/封装/数组扁平化'
                },
                { text: '代码片段', link: '/开发/前端基础/js/封装/代码片段' }
              ]
            },
            {
              text: 'ES6',
              items: [
                {
                  text: 'ESM和CommonJS',
                  link: '/开发/前端基础/js/es6/esm/ESM和CommonJS'
                },
                {
                  text: 'Promise介绍和实现',
                  link: '/开发/前端基础/js/es6/promise/介绍和实现'
                },
                { text: '类', link: '/开发/前端基础/js/es6/类' },
                { text: '新特性', link: '/开发/前端基础/js/es6/新特性' }
              ]
            }
          ]
        },
        {
          text: '代码规范',
          items: [
            { text: '变量命名', link: '/开发/前端基础/代码规范/变量命名' }
          ]
        },
        {
          text: '适配',
          items: [
            { text: '页面适配', link: '/开发/前端基础/适配/页面适配' },
            { text: 'PC适配', link: '/开发/前端基础/适配/PC适配' },
            { text: '移动端适配', link: '/开发/前端基础/适配/移动端适配' }
          ]
        },
        {
          text: '浏览器',
          items: [
            {
              text: '谷歌浏览器开发者工具',
              link: '/开发/前端基础/浏览器/谷歌浏览器开发者工具'
            },
            {
              text: '浏览器渲染机制',
              link: '/开发/前端基础/浏览器/浏览器渲染机制'
            },
            { text: 'BOM', link: '/开发/前端基础/浏览器/BOM' },
            { text: 'DOM事件总结', link: '/开发/前端基础/浏览器/DOM事件总结' },
            {
              text: 'V8引擎的垃圾回收',
              link: '/开发/前端基础/浏览器/V8引擎的垃圾回收'
            }
          ]
        }
      ],
      '/开发/前端进阶/': [
        {
          text: 'vue3',
          items: [
            {
              text: '基础',
              items: [
                {
                  text: 'Vue3开发注意事项',
                  link: '/开发/前端进阶/vue3/Vue3开发注意事项'
                },
                {
                  text: 'Vue3快速上手',
                  link: '/开发/前端进阶/vue3/Vue3快速上手'
                }
              ]
            },
            {
              text: '设计和原理',
              items: [
                {
                  text: 'computed实现',
                  link: '/开发/前端进阶/vue3/设计和原理/computed实现'
                },
                {
                  text: 'Vue3做了哪些优化',
                  link: '/开发/前端进阶/vue3/设计和原理/Vue3做了哪些优化'
                },
                {
                  text: 'reactive',
                  items: [
                    {
                      text: '响应系统的设计',
                      link: '/开发/前端进阶/vue3/设计和原理/reactive/响应系统的设计'
                    },
                    {
                      text: 'proxy的工作原理',
                      link: '/开发/前端进阶/vue3/设计和原理/reactive/proxy的工作原理'
                    },
                    {
                      text: 'ref原始值的响应式',
                      link: '/开发/前端进阶/vue3/设计和原理/reactive/ref原始值的响应式'
                    }
                  ]
                },
                {
                  text: 'renderer',
                  items: [
                    {
                      text: '初始化组件实例过程',
                      link: '/开发/前端进阶/vue3/设计和原理/renderer/初始化组件实例过程'
                    },
                    {
                      text: '渲染器的设计',
                      link: '/开发/前端进阶/vue3/设计和原理/renderer/渲染器的设计'
                    },
                    {
                      text: '组件渲染成DOM的过程',
                      link: '/开发/前端进阶/vue3/设计和原理/renderer/组件渲染成DOM的过程'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          text: 'vue2',
          items: [
            {
              text: '异步更新和nextTick',
              link: '/开发/前端进阶/vue2/异步更新和nextTick'
            },
            {
              text: 'Vue-Cli使用说明',
              link: '/开发/前端进阶/vue2/Vue-Cli使用说明'
            },
            { text: 'Vue高级特性', link: '/开发/前端进阶/vue2/Vue高级特性' },
            {
              text: 'Vue和React横向对比',
              link: '/开发/前端进阶/vue2/Vue和React横向对比'
            },
            { text: 'vue原理', link: '/开发/前端进阶/vue2/vue原理' },
            {
              text: 'Vue中的渲染函数&JSX',
              link: '/开发/前端进阶/vue2/Vue中的渲染函数&JSX'
            },
            {
              text: 'Vue中key的作用',
              link: '/开发/前端进阶/vue2/Vue中key的作用'
            },
            { text: 'Vue组件', link: '/开发/前端进阶/vue2/Vue组件' }
          ]
        },
        {
          text: 'ts',
          items: [
            { text: '介绍', link: '/开发/前端进阶/ts/介绍' },
            { text: '类型', link: '/开发/前端进阶/ts/类型' },
            { text: '类型工具', link: '/开发/前端进阶/ts/类型工具' },
            { text: '实战', link: '/开发/前端进阶/ts/实战' },
            { text: '常用配置', link: '/开发/前端进阶/ts/常用配置' },
            { text: '编写声明文件', link: '/开发/前端进阶/ts/编写声明文件' }
          ]
        },
        {
          text: 'nuxt',
          items: [
            {
              text: 'nuxt服务端渲染',
              link: '/开发/前端进阶/nuxt/nuxt服务端渲染'
            }
          ]
        },
        {
          text: '性能优化',
          items: [
            {
              text: '如何提升用户体验',
              link: '/开发/前端进阶/性能优化/如何提升用户体验'
            },
            { text: '性能优化', link: '/开发/前端进阶/性能优化/性能优化' },
            {
              text: 'webpack性能优化常用工具',
              link: '/开发/前端进阶/性能优化/webpack性能优化常用工具'
            },
            {
              text: 'webpack打包优化',
              link: '/开发/前端进阶/性能优化/webpack打包优化'
            }
          ]
        },
        {
          text: '前端架构',
          items: [
            {
              text: '对BFF的理解',
              link: '/开发/前端进阶/前端架构/对BFF的理解'
            },
            {
              text: '函数式编程',
              link: '/开发/前端进阶/前端架构/函数式编程'
            },
            {
              text: '跨平台方案',
              link: '/开发/前端进阶/前端架构/跨平台方案'
            },
            {
              text: '大仓库',
              items: [
                { text: 'lerna', link: '/开发/前端进阶/前端架构/大仓库/lerna' }
              ]
            }
          ]
        },
        {
          text: '网络请求',
          items: [
            {
              text: 'http',
              items: [
                {
                  text: 'http协议',
                  link: '/开发/前端进阶/网络请求/http/http协议'
                }
              ]
            },
            {
              text: '本地域名映射',
              link: '/开发/前端进阶/网络请求/本地域名映射'
            },
            {
              text: '跨域解决方案',
              link: '/开发/前端进阶/网络请求/跨域解决方案'
            },
            {
              text: '跨域资源共享cors',
              link: '/开发/前端进阶/网络请求/跨域资源共享cors'
            }
          ]
        },
        {
          text: '前端业务',
          items: [
            { text: '权限控制', link: '/开发/前端进阶/前端业务/权限控制' },
            {
              text: '压缩文件并下载',
              link: '/开发/前端进阶/前端业务/压缩文件并下载'
            },
            {
              text: '各种业务解决方案',
              link: '/开发/前端进阶/前端业务/各种业务解决方案'
            },
            {
              text: '系统选择文件弹窗',
              link: '/开发/前端进阶/前端业务/系统选择文件弹窗/'
            },
            {
              text: 'exceljs 导出表格数据为excel',
              link: 'https://github.com/wenfujie/demo/tree/main/use-download-excel'
            }
          ]
        },
        {
          text: '安全',
          items: [
            { text: '加密和签名', link: '/开发/前端进阶/安全/加密和签名' },
            {
              text: 'CSP内容安全策略',
              link: '/开发/前端进阶/安全/CSP内容安全策略'
            },
            { text: 'CSRF和XSS', link: '/开发/前端进阶/安全/CSRF和XSS' }
          ]
        },
        {
          text: '动画',
          items: [
            { text: 'css动画', link: '/开发/前端进阶/动画/css动画' }
          ]
        },
        {
          text: '库',
          items: [
            {
              text: 'lodash常用函数',
              link: '/开发/前端进阶/库/lodash常用函数'
            },
            {
              text: 'VueUse快速上手',
              link: '/开发/前端进阶/库/VueUse快速上手'
            }
          ]
        },
        {
          text: '手写代码',
          items: [
            {
              text: '写代码小技巧',
              link: '/开发/前端进阶/手写代码/写代码小技巧'
            },
            {
              text: 'js小技巧',
              link: '/开发/前端进阶/手写代码/js小技巧'
            }
          ]
        }
      ],
      '/开发/前端工程化/': [
        {
          text: '开发',
          items: [
            {
              text: 'git使用',
              link: '/开发/前端工程化/开发/git使用'
            },
            { text: 'npm使用', link: '/开发/前端工程化/开发/npm使用' },
            { text: 'pnpm介绍', link: '/开发/前端工程化/开发/pnpm介绍' },
            {
              text: 'vscode快捷键和终端指令',
              link: '/开发/前端工程化/开发/vscode快捷键和终端指令'
            },
            {
              text: '常用vscode插件',
              link: '/开发/前端工程化/开发/常用vscode插件'
            },
            {
              text: '脚手架',
              items: [
                {
                  text: '搭建脚手架',
                  link: '/开发/前端工程化/开发/脚手架/搭建脚手架'
                },
                {
                  text: 'commander使用',
                  link: '/开发/前端工程化/开发/脚手架/commander使用'
                }
              ]
            },
            {
              text: '代码规范',
              items: [
                {
                  text: 'eslint+prettier',
                  link: '/开发/前端工程化/开发/代码规范/eslint+prettier'
                },
                {
                  text: 'husky约束commit规范',
                  link: '/开发/前端工程化/开发/代码规范/husky约束commit规范'
                }
              ]
            }
          ]
        },
        {
          text: '构建',
          items: [
            {
              text: 'babel+polyfill浏览器兼容',
              link: '/开发/前端工程化/构建/babel+polyfill浏览器兼容'
            },
            { text: 'babel7', link: '/开发/前端工程化/构建/babel7' },
            {
              text: 'vite',
              items: [
                { text: '插件', link: '/开发/前端工程化/构建/vite/插件' },
                {
                  text: '构建拆包',
                  link: '/开发/前端工程化/构建/vite/构建拆包'
                },
                {
                  text: '什么是预构建',
                  link: '/开发/前端工程化/构建/vite/什么是预构建'
                },
                {
                  text: 'plugin-legacy插件',
                  link: '/开发/前端工程化/构建/vite/plugin-legacy插件'
                },
                {
                  text: '如何做到冷启动、热更快',
                  link: '/开发/前端工程化/构建/vite/如何做到冷启动、热更快'
                }
              ]
            },
            {
              text: 'webpack',
              items: [
                {
                  text: '介绍',
                  link: '/开发/前端工程化/构建/webpack/介绍'
                },
                {
                  text: '热更新原理',
                  link: '/开发/前端工程化/构建/webpack/热更新原理'
                },
                {
                  text: 'Loader',
                  link: '/开发/前端工程化/构建/webpack/Loader'
                }
              ]
            }
          ]
        },
        {
          text: '测试',
          items: [
            { text: '端到端测试', link: '/开发/前端工程化/测试/端到端测试' }
          ]
        },
        {
          text: '部署',
          items: [
            {
              text: 'Docker使用说明',
              link: '/开发/前端工程化/部署/Docker使用说明'
            },
            {
              text: 'gitlab-ci',
              link: '/开发/前端工程化/部署/gitlab-ci'
            },
            { text: 'nginx指南', link: '/开发/前端工程化/部署/nginx指南' },
            {
              text: 'node自动化部署',
              link: '/开发/前端工程化/部署/node自动化部署'
            },
            {
              text: 'github-pages',
              link: '/开发/前端工程化/部署/github-pages'
            }
          ]
        }
      ],
      '/开发/程序员储备/': [
        {
          text: '正则',
          items: [
            {
              text: '学习正则表达式',
              link: '/开发/程序员储备/正则/学习正则表达式'
            },
            {
              text: '正则mini书笔记',
              link: '/开发/程序员储备/正则/正则mini书笔记'
            }
          ]
        },
        {
          text: '设计模式',
          items: [
            {
              text: '设计模式',
              link: '/开发/程序员储备/设计模式/设计模式'
            }
          ]
        },
        {
          text: '架构',
          items: [
            {
              text: '洋葱圈架构',
              link: '/开发/程序员储备/设计模式/洋葱圈架构'
            }
          ]
        },
        {
          text: '算法',
          items: [
            { text: '基础算法', link: '/开发/程序员储备/算法/基础算法' },
            { text: '算法深入', link: '/开发/程序员储备/算法/算法深入' }
          ]
        },
        {
          text: '开发语言',
          items: [
            {
              text: 'shell脚本编写',
              link: '/开发/程序员储备/开发语言/shell脚本编写'
            },
            {
              text: 'MarkDown',
              items: [
                {
                  text: 'markdown语法',
                  link: '/开发/程序员储备/开发语言/MarkDown/markdown语法'
                },
                {
                  text: 'markdown转html',
                  link: '/开发/程序员储备/开发语言/MarkDown/markdown转html'
                }
              ]
            }
          ]
        }
      ],
      '/开发/面试/': [
        { text: '前端面试资源汇总', link: '/开发/面试/前端面试资源汇总' },
        { text: '与面试官的较量', link: '/开发/面试/与面试官的较量' },
        { text: '做好面试官', link: '/开发/面试/做好面试官' },
        { text: 'html面试题', link: '/开发/面试/html面试题' },
        { text: '学习规划', link: '/开发/面试/学习规划' }
      ],
      '/生活/': [
        {
          text: '心理学',
          items: [
            { text: '需求层次理论', link: '/生活/心理学/需求层次理论' }
          ]
        },
        {
          text: '积累',
          items: [{ text: '良句', link: '/生活/积累/良句' }]
        },
        {
          text: '提升',
          items: [
            {
              text: '坚持运动的理由',
              link: '/生活/提升/坚持运动的理由'
            }
          ]
        },
        {
          text: '工具',
          items: [
            { text: '提前还款计算', link: '/生活/工具/提前还款计算' },
            { text: '挑选指数基金的决策方法', link: '/生活/工具/挑选指数基金的决策方法' }
          ]
        }
      ],
      '/书籍/': [
        {
          text: '书籍',
          items: [
            { text: '如何阅读一本书', link: '/书籍/如何阅读一本书' },
            { text: '刻意练习', link: '/书籍/刻意练习' },
            { text: '金字塔原理', link: '/书籍/金字塔原理' },
            { text: '人生的智慧', link: '/书籍/人生的智慧' },
            { text: '亲密关系', link: '/书籍/亲密关系' },
            { text: '小狗钱钱', link: '/书籍/小狗钱钱' },
            { text: '穷爸爸富爸爸', link: '/书籍/穷爸爸富爸爸' },
            { text: '纳瓦尔宝典', link: '/书籍/纳瓦尔宝典' },
            { text: '投资中最简单的事', link: '/书籍/投资中最简单的事' },
            { text: '简单致富', link: '/书籍/简单致富' },
            { text: '新摄影笔记', link: '/书籍/新摄影笔记' },
            { text: '穷查理宝典', link: '/书籍/穷查理宝典' },
            { text: '指数基金投资指南', link: '/书籍/指数基金投资指南' },
            { text: '即兴演讲', link: '/书籍/即兴演讲' },
            { text: '软技能：代码之外的生存指南', link: '/书籍/软技能：代码之外的生存指南' },
            { text: '总有话说', link: '/书籍/总有话说' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wenfujie/document-library' }
    ],
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3],
      label: '大纲'
    }
  }
})
