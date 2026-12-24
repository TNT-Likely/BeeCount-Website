import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '蜜蜂记账',
  tagline: '简洁、安全、可控的个人记账工具',
  favicon: 'img/favicon.ico',

  url: 'https://count.beejz.com',
  baseUrl: '/',

  organizationName: 'TNT-Likely',
  projectName: 'BeeCount',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {
        label: '简体中文',
        htmlLang: 'zh-Hans',
      },
      en: {
        label: 'English',
        htmlLang: 'en',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/TNT-Likely/BeeCount-Website/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // App 内嵌(embed)模式:App 的「使用帮助」WebView 打开文档站时带
    // ?embed=1&theme=dark|light&primary=RRGGBB。内联脚本必须在 Docusaurus
    // 启动前执行(preBody),否则暗黑主题首屏闪白。
    // - embed 标记存 sessionStorage:query 只在首次加载存在,SPA 内部导航靠
    //   <html data-bee-embed> 属性维持(不用 class:hydration 会重写 className),硬刷新/直链靠 sessionStorage 还原
    // - theme 写 localStorage['theme'](Docusaurus colorMode 的存储键)
    // - primary 设置 --ifm-color-primary 及衍生明暗档(对齐 App 主题色)
    // 对应隐藏规则见 src/css/custom.css 的 html[data-bee-embed] 段。
    function beeEmbedPlugin() {
      return {
        name: 'bee-embed-mode',
        injectHtmlTags() {
          return {
            preBodyTags: [
              {
                tagName: 'script',
                innerHTML: `(function(){try{
var q=new URLSearchParams(location.search);
if(q.get('embed')==='1'){sessionStorage.setItem('bee-embed','1');}
if(sessionStorage.getItem('bee-embed')==='1'){document.documentElement.setAttribute('data-bee-embed','1');}
var t=q.get('theme');
if(t==='dark'||t==='light'){localStorage.setItem('theme',t);document.documentElement.setAttribute('data-theme',t);}
var p=q.get('primary');
if(p&&/^[0-9a-fA-F]{6}$/.test(p)){sessionStorage.setItem('bee-primary',p);}
var sp=sessionStorage.getItem('bee-primary');
if(sp){
  var n=parseInt(sp,16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  var mix=function(c,t2,k){return Math.round(c+(t2-c)*k);};
  var rgb=function(k,t2){return 'rgb('+mix(r,t2,k)+','+mix(g,t2,k)+','+mix(b,t2,k)+')';};
  var s=document.documentElement.style;
  s.setProperty('--ifm-color-primary','#'+sp);
  s.setProperty('--ifm-color-primary-dark',rgb(0.1,0));
  s.setProperty('--ifm-color-primary-darker',rgb(0.15,0));
  s.setProperty('--ifm-color-primary-darkest',rgb(0.3,0));
  s.setProperty('--ifm-color-primary-light',rgb(0.1,255));
  s.setProperty('--ifm-color-primary-lighter',rgb(0.15,255));
  s.setProperty('--ifm-color-primary-lightest',rgb(0.3,255));
}
}catch(e){}})();`,
              },
            ],
          };
        },
      };
    },
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["en", "zh"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        docsRouteBasePath: "/docs",
        indexBlog: false,
      },
    ],
  ],

  themeConfig: {
    // og:image 由 src/theme/Root.tsx 根据 locale 动态注入(中英两版)
    navbar: {
      title: '蜜蜂记账',
      logo: {
        alt: 'BeeCount Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档',
        },
        {
          to: '/docs/mcp',
          label: 'MCP',
          position: 'left',
        },
        // {to: '/blog', label: '博客', position: 'left'},
        {
          to: '/business',
          label: '商务合作',
          position: 'left',
        },
        {
          to: '/donate',
          label: '捐赠',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/TNT-Likely/BeeCount',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '社区',
          items: [
            {
              label: '商务合作',
              to: '/business',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/TNT-Likely/BeeCount',
            },
            {
              label: '小红书 @蜜蜂记账',
              href: 'https://xhslink.com/m/8K1ekg7EFOq',
            },
            {
              label: '抖音 @蜜蜂记账',
              href: 'https://v.douyin.com/YG7tUweYYyQ/',
            },
          ],
        },
        {
          title: '相关产品',
          items: [
            {
              html: `<a href="https://assets.beejz.com" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.875rem 1rem; background: rgba(255, 154, 60, 0.08); border: 1px solid rgba(255, 154, 60, 0.2); border-radius: 10px; text-decoration: none; margin-top: 0.5rem;">
                <span style="font-size: 1.75rem; line-height: 1;">💼</span>
                <span>
                  <span style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap; font-weight: 600; color: #FF9A3C; margin-bottom: 0.25rem;">
                    <span class="footer-i18n-zh">蜜蜂家当 BeeAssets</span>
                    <span class="footer-i18n-en">BeeAssets</span>
                    <span style="font-size: 0.7em; font-weight: 600; padding: 0.1rem 0.4rem; border-radius: 999px; background: rgba(255, 154, 60, 0.18); border: 1px solid rgba(255, 154, 60, 0.35); color: #FF9A3C; line-height: 1.2;">
                      <span class="footer-i18n-zh">开源</span><span class="footer-i18n-en">Open Source</span>
                    </span>
                  </span>
                  <span class="footer-i18n-zh" style="display: block; font-size: 0.8em; color: rgba(255,255,255,0.6); line-height: 1.4;">开源个人资产管理工具<br/>多币种 · 本地加密 · 净值追踪</span>
                  <span class="footer-i18n-en" style="display: block; font-size: 0.8em; color: rgba(255,255,255,0.6); line-height: 1.4;">Open-source personal asset tracker<br/>Multi-currency · Local encrypted · Net worth</span>
                </span>
              </a>`,
            },
            {
              html: `<a href="https://dns.beejz.com" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.875rem 1rem; background: rgba(248, 201, 28, 0.08); border: 1px solid rgba(248, 201, 28, 0.2); border-radius: 10px; text-decoration: none; margin-top: 0.5rem;">
                <span style="font-size: 1.75rem; line-height: 1;">🐝</span>
                <span>
                  <span style="display: block; font-weight: 600; color: #F8C91C; margin-bottom: 0.25rem;">蜜蜂域名 BeeDNS</span>
                  <span style="display: block; font-size: 0.8em; color: rgba(255,255,255,0.6); line-height: 1.4;">简洁高效的 DNS 管理工具<br/>支持阿里云 DNS</span>
                </span>
              </a>`,
            },
            {
              html: `<a href="https://ziqu.beejz.com" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.875rem 1rem; background: rgba(45, 140, 111, 0.08); border: 1px solid rgba(45, 140, 111, 0.2); border-radius: 10px; text-decoration: none; margin-top: 0.5rem;">
                <span style="font-size: 1.75rem; line-height: 1;">🀄</span>
                <span>
                  <span style="display: block; font-weight: 600; color: #2d8c6f; margin-bottom: 0.25rem;">字趣 Ziqu</span>
                  <span style="display: block; font-size: 0.8em; color: rgba(255,255,255,0.6); line-height: 1.4;">好玩的中文汉字成语小游戏<br/>成语Wordle · 成语接龙 · 诗词填空</span>
                </span>
              </a>`,
            },
          ],
        },
        {
          title: '友情链接',
          items: [
            {
              label: '果核剥壳',
              href: 'https://www.ghxi.com/',
            },
            {
              label: 'B站 @星之墨辰',
              href: 'https://m.bilibili.com/space/501149848',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} 蜜蜂记账 BeeCount`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
