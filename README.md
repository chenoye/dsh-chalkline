# Chalkline · 推导课堂

一个面向 DeepSeek Harness 的学习插件。黑板留给推导，语音解释为什么；备课、播放和确认学会是三个不同的动作。

基于 [dsh-learning-coach v0.19.1](https://github.com/1194868144/dsh-learning-coach/tree/v0.19.1) 的独立源码可用改版，非上游官方发行。保留学习计划、举手追问、随堂题、知识地图和验收室。

## 看一眼课堂

![速度例题的板书组件预览](assets/chalkline.png)

上图是合成例题在浅色背景上的组件截图，不是完整 DSH 窗口。查看 [可复用的示例数据](examples/velocity.json)。

- **逐行推导**：板书 `say` 中用 `$...$` 标记行内公式，KaTeX 0.16.22 和 WOFF2 字体随客户端离线加载。推导按行出现，保留上文，突出当前步。长公式可在行内滚动。
- **本地检查**：保存时检查已识别的公式，不依赖模型复审。旧讲义的无效公式回退为文本。语法通过不代表推导正确。只支持 [KaTeX 数学语法](https://katex.org/docs/supported)，不是完整 LaTeX 文档编译器；验收室沿用原解析器。
- **旁白独立**：`speech` 可以用多句解释条件和变形理由，省略时读 `say`。例如板书只写 `约去 $h$，得到 $6+h$。`，口播可以先解释为什么此时除数不为零。
- **先备课，后开课**：`learn_lecture_save` 不再请求打开课堂。明确要播放时再调用 `learn_enter_classroom`。
- **进度由你确认**：翻页、播放结束和随堂答题不再自动标记已学。对有明确 `covers` 的板书点「确认本页已学」，只记录该页覆盖的学习点，不代表整节通过。多页可能共享一个学习点。无标注的旧页面仍可阅读，正式验收独立进行。

## 安装与试用

面向 Windows / Linux，Node.js ≥ 22.19；DSH 版本范围见 `package.json`。本仓库提供源码与编译后的 `lib/client.js`，不要求读者先执行构建。

1. 在 **DSH 插件 → 添加插件** 使用本改版发布后的 GitHub 仓库地址，不是上游链接。不要同时启用原插件：两者共享 `learn_*`、技能、面板 ID 和 API 路由。
2. 首次试用建议使用独立的测试配置和空数据目录。默认数据目录仍是 `~/study/learning`；使用已有目录前请备份。课程、错题和配置不属于项目源码。
3. 新会话输入 `/learning-coach`，例如：「新建一节平均速度与瞬时速度。用逐行公式和独立口播，只保存，不播放。」完成后再说「开始上课」。
4. 验证：播放一页后离开，进度不应增加；回到这一页确认已学，再检查对应学习点。无需配置 TTS 也可以文字阅读。

## 开发与贡献

```sh
npm ci
npm run build:client
npm test
npm pack --dry-run
```

客户端源文件在 `lib/client/`，不要直接改生成文件 `lib/client.js`。修改后重新构建并提交生成文件。使用外部模型或 TTS 时，相应请求内容会发送到所选服务。请勿提交真实学习数据、服务密钥或个人截图。

[本地发布检查](docs/RELEASING.md) · [上游历史](docs/CHANGELOG.md)

## 许可与致谢

本项目不是 OSI 定义的开源软件。Chalkline 有权授权的原创增量采用 [MITNC-1.0（MIT + NO CLAUDE）](LICENSE)，对 Anthropic 等排除方保留权利；其他使用者在遵守条款的前提下可以商用。上游原有部分仍按 [MIT](LICENSE-UPSTREAM) 授权。分发时请保留两份许可和 [NOTICE](NOTICE)。

感谢 dsh-learning-coach contributors。上游画布交互设计受 [dsh-lan-canvas](https://github.com/lanlan0811/dsh-lan-canvas) 启发。