# Agent 指引

开始任务前，读取并遵循 [synesthesia-work 组织规范](https://github.com/synesthesia-work/.github/blob/main/AGENTS.md)，按其中标注的适用范围执行。共享规则只在该仓库维护。

- 本地存在同级的 `.github` 仓库时，读取 `../.github/AGENTS.md`。
- 否则执行以下只读命令，读取远端最新规范：

```sh
gh api --hostname github.com repos/synesthesia-work/.github/contents/AGENTS.md -H 'Accept: application/vnd.github.raw+json'
```

若无法读取，告知用户访问受阻，不要声称已加载规范。
