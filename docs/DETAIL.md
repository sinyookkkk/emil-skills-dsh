# emil-skills-dsh · 详情

Emil Kowalski（Vercel、Linear 的设计工程师）写的 20 个界面与动效 skill。全部是纯 markdown：没有脚本、没有依赖、没有 key，装完即可用。

## 能力

不是「动效参数表」，而是一套**决策顺序**。以 `animate` 为例，它先过一道闸门：

1. 这个元素一天被触发 100 次以上吗？是 → 永远不做动效，直接给出静态替代方案；
2. 说不出目的（反馈 / 空间一致性 / 状态提示 / 防跳变 / 解释 / 惊喜）？→ 不做；
3. 再往下列工具、属性、曲线、时长。

三道闸门不过就不写代码，这是这套 skill 最值钱的地方。

## 分组

| 组 | skill |
|---|---|
| 构建动效 | `animate` `animate-expo` `choreograph` `gestures` |
| 评审与清理 | `review-animations` `improve-animations` `remove-animations` `find-animation-opportunities` |
| 基本功 | `animation-performance` `animation-vocabulary` `apple-design` `mobile-native` |
| 选型与原型 | `pick-ui-library` `prototype` `break-ui` |
| 平台 | `write-swift` |
| 沉淀与问答 | `learn-taste` `ask-emil` `ask-sonner` |
| 总纲 | `emil-design-eng` |

## 与 DSH 的差异

几乎没有。两处行为映射：

| 上游 | 本包 |
|---|---|
| `disable-model-invocation: true`（5 个） | `invocation.modelInvocable: false` —— 模型不会自己选它，但别的 skill 让它读文件时照样能读 |
| `../choreograph/SKILL.md` 这类兄弟引用 | 保留上游 `skills/` 父目录，路径原样可解析；注册前言说明一次 |

## 用法

```
/animate                    # 要加动效时
/review-animations          # 评审已有动效
/improve-animations         # 全库审计
/pick-ui-library            # 别手写 dropdown
```

`ask-emil` 是路由器：不确定用哪个 skill 时问它。

## 已知限制

- **20 条 catalog 描述**。一个会话里全开会占上下文，用 `config.skills` 收窄。未知名字会直接报错，不会静默忽略。
- `learn-taste` 提到 `~/.claude/projects/` 里的 Claude Code 会话记录。DSH 没有这个目录；该 skill 的主输入是当前对话，所以照常可用。
- 上游还带 `.claude-plugin` / `.codex-plugin` 清单，DSH 不读，本包未使用。
