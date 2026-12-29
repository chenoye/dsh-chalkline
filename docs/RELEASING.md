# Chalkline 发布检查

GitHub 源码发布不需要 npm 令牌。不要把上游仓库设为自己的推送目标。

1. 仅在本项目根目录操作。检查 `git status --short`、`git remote -v` 和 `git diff --check`，保留 LICENSE、LICENSE-UPSTREAM 与 NOTICE。不要提交个人数据、`.task-artifacts`、`.env` 或 `node_modules`。
2. 在支持的系统执行 `npm ci`、`npm run build:client`、`npm test`、`npm pack --dry-run`。检查生成文件在 Git 内且与源码一致。
3. 使用独立 DSH 配置、空数据目录试装，关闭旧插件，验证保存不播放、播放不计已学、主动确认、旧讲义、点读和验收。
4. 在自己的 GitHub 下创建空仓库，设置 `origin` 为自己的地址，保留 `upstream` 用于同步。提交改动后仅推送 `main`，不要推送上游标签。GitHub 发布后可补充 package.json 的 repository/homepage/bugs。
5. CI 在 main 和 PR 上测试。发行工作流仅手动触发，默认 dry run。发布 npm 是单独的可选操作，需先确认包名可用或有发布权限、更新自己的发布设置并检查版本号；不要用上游的包名或凭据。