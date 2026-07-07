# 🎁 我们的故事 - 送给好朋友的回忆网站

> 一个温暖、私密的纪念网站，记录你们共同走过的时光。

---

## ✨ 功能一览

- 🔒 **密码入口** - 只有知道密码的人才能进入
- 📜 **时间线故事** - 按时间顺序展示你们的回忆
- 🎵 **背景音乐** - 添加一首有特殊意义的歌
- 📷 **照片/视频** - 嵌入珍贵的影像
- 💌 **隐藏信件** - 一封等待打开的情书
- 📅 **天数计数器** - 记录你们在一起的第几天
- ✨ **精美动画** - 滚动渐入、粒子效果、信封展开
- 📱 **响应式设计** - 手机/平板/电脑都能完美展示

---

## 🚀 快速开始

### 1. 准备素材

```
memory-site/
├── assets/
│   ├── photos/      ← 把你们的合照放入这里
│   ├── videos/      ← 把视频放入这里（可选）
│   └── music/       ← 把音乐文件放入这里
```

### 2. 配置信息

打开 `js/main.js`，修改最顶部的 `CONFIG` 对象：

```javascript
const CONFIG = {
  password: "20210915",              // 🔑 改成你们的密码
  hint: "我们第一次见面的那一天",      // 💡 密码提示
  startDate: "2021-09-15",            // 📅 重要日期（格式 YYYY-MM-DD）
  siteTitle: "我们的故事",            // 📝 网站标题
  siteSubtitle: "致 我最好的朋友",     // 📝 副标题
  siteDate: "EST. 2021",              // 📝 封面日期
  siteDesc: "有些回忆，值得被好好珍藏", // 📝 封面描述
};
```

### 3. 替换时间线内容

打开 `index.html`，找到 "时间线节点模板" 部分（有 📷 注释的地方）：

```html
<!-- 复制一个节点，修改日期、照片路径、文字 -->
<div class="timeline-node">
  <div class="timeline-dot"></div>
  <div class="timeline-card">
    <span class="timeline-date">2026 · 春</span>
    <div class="timeline-media">
      <img src="assets/photos/你们的合照.jpg" alt="回忆照片" class="timeline-img">
    </div>
    <p class="timeline-text">写下这段回忆的故事...</p>
  </div>
</div>
```

### 4. 替换信件内容

在 `index.html` 中找到 `<p class="letter-body-text" id="letter-content">`，

修改里面的文字即可。用 `<br>` 换行。

### 5. 本地预览

**方法一（最简单）：**
直接双击 `index.html` 文件，浏览器打开即可预览。

**方法二（推荐，更准确）：**
```bash
cd memory-site
python -m http.server 8080
# 然后浏览器打开 http://localhost:8080
```

---

## 🌐 部署上线（免费）

让别人通过链接访问：

### 方式 A：Vercel（推荐，最简单）

1. 把 `memory-site` 文件夹上传到 [GitHub](https://github.com)（新建仓库）
2. 去 [Vercel](https://vercel.com)，用 GitHub 登录
3. Import 你的仓库 → Deploy
4. 完成！得到一个免费链接，发给你的朋友

### 方式 B：Netlify（拖拽上传）

1. 去 [Netlify Drop](https://app.netlify.com/drop)
2. 把整个 `memory-site` 文件夹拖进去
3. 完成！自动给你一个链接

### 方式 C：直接分享

如果只是给朋友一个人看，可以把文件打包发给 TA，双击 `index.html` 就能看到（音乐和图片需要保留文件结构）。

---

## 💡 小提示

- **密码安全**：密码只在前端验证（存在 `localStorage`），适合朋友间分享，不要用于敏感内容
- **音乐格式**：推荐 MP3，体积适中兼容性好
- **图片优化**：建议宽度不超过 1200px，压缩后体积更小，加载更快
- **暗色入口**：密码屏是深色渐变背景，有星星粒子漂浮，氛围感很好

---

## 🎨 自定义配色

在 `css/style.css` 顶部 `:root` 中修改变量：

```css
:root {
  --bg-warm: #faf6f0;      /* 主背景色 */
  --accent: #e0a86c;       /* 强调色（金色） */
  --accent-dark: #c4874a;  /* 深强调色 */
  --text-dark: #4a3f35;    /* 主文字颜色 */
}
```

---

Made with ❤️ — 愿你们的友谊长存 ✨
