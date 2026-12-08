# 系统设计笔记

> PM林盐 的个人思考工作区

这里不是教程集合，而是我自己的**思考工作区**：把系统设计里反复遇到的问题、做过的取舍、验证过的判断，沉淀成可以回头查、可以拿去讲、可以继续改的笔记。

::: tip 写作原则
先写结论，再拆约束，最后给可执行动作。没有取舍分析的方案，不值得归档。
:::

## 从这里开始

<div class="card-grid">
  <a href="/methodology/" class="card">
    <h3>方法论</h3>
    <p>定义问题、识别约束、拆解系统的骨架；含模式库和笔记写作模板。</p>
  </a>
  <a href="/projects/" class="card">
    <h3>项目集</h3>
    <p>真实项目里的推演记录：结构冲突、模型取舍、被否掉的方案与验证标准。</p>
  </a>
  <a href="/library/" class="card">
    <h3>资料库</h3>
    <p>视觉规范、待验证问题与速查清单。按关键词回来查，不需要线性阅读。</p>
  </a>
</div>

## 核心工作流

系统设计不是画一张漂亮的架构图，而是一个不断收敛的闭环：

<svg viewBox="0 0 720 220" width="100%" role="img" aria-label="系统设计闭环：定义问题、识别约束、建立结构、验证反馈">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#053F7B"/>
    </marker>
  </defs>
  <g font-family="Inter, PingFang SC, Microsoft YaHei, sans-serif" font-size="14" fill="#4A4A4A">
    <rect x="20" y="70" width="130" height="64" rx="10" fill="#FFFFFF" stroke="#053F7B" stroke-width="1.5"/>
    <text x="85" y="96" text-anchor="middle" fill="#1A1A1A" font-weight="600">定义问题</text>
    <text x="85" y="116" text-anchor="middle">到底要解决什么</text>

    <rect x="200" y="70" width="130" height="64" rx="10" fill="#FFFFFF" stroke="#053F7B" stroke-width="1.5"/>
    <text x="265" y="96" text-anchor="middle" fill="#1A1A1A" font-weight="600">识别约束</text>
    <text x="265" y="116" text-anchor="middle">什么不能妥协</text>

    <rect x="380" y="70" width="130" height="64" rx="10" fill="#FFFFFF" stroke="#053F7B" stroke-width="1.5"/>
    <text x="445" y="96" text-anchor="middle" fill="#1A1A1A" font-weight="600">建立结构</text>
    <text x="445" y="116" text-anchor="middle">实体 · 边界 · 流</text>

    <rect x="560" y="70" width="130" height="64" rx="10" fill="#FFFFFF" stroke="#053F7B" stroke-width="1.5"/>
    <text x="625" y="96" text-anchor="middle" fill="#1A1A1A" font-weight="600">验证反馈</text>
    <text x="625" y="116" text-anchor="middle">用真实场景压测</text>

    <path d="M150 102 H195" stroke="#053F7B" stroke-width="1.6" marker-end="url(#arrow)"/>
    <path d="M330 102 H375" stroke="#053F7B" stroke-width="1.6" marker-end="url(#arrow)"/>
    <path d="M510 102 H555" stroke="#053F7B" stroke-width="1.6" marker-end="url(#arrow)"/>
    <path d="M625 142 V180 H85 V140" fill="none" stroke="#053F7B" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#arrow)"/>
    <text x="355" y="199" text-anchor="middle" font-size="12" fill="#757575">反馈重新定义问题</text>
  </g>
</svg>

## 如何使用这个站

<ul class="index-list">
  <li><strong>新增一篇笔记</strong>：在对应栏目目录下建一个 <code>.md</code> 文件，再到 <code>config.mjs</code> 的 sidebar 里挂上链接。</li>
  <li><strong>先写草稿</strong>：没想透的内容丢进 <a href="/library/questions">待验证问题</a>，不要为了“完整”而硬凑结论。</li>
  <li><strong>定期回看</strong>：每篇笔记都应该能被未来的自己反驳。不能反驳的，通常只是记录，不是思考。</li>
  <li><strong>一个主题一篇</strong>：宁可短，也不要把三个问题塞进一篇里。</li>
</ul>

## 下一步

- 读 <a href="/methodology/01-break-down">如何拆解一个系统</a>，建立统一的思考骨架。
- 看 <a href="/projects/01-entity-permission">从项目隔离到实体级权限</a>，了解一篇完整札记的密度。
- 直接复制 <a href="/methodology/02-note-template">笔记写作模板</a> 开始写你自己的第一篇。
