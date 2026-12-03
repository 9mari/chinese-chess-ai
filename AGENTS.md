# 海克斯象棋项目指引

本项目基于现有中国象棋人机对弈。玩家在每局开局及局中任务触发时抽选海克斯科技，再亲自决定强化哪一枚棋子。当前仅实现开局抽选，局中任务留待后续讨论。

当前开局原型采用不放回三选一。兵卒科技 R「家园卫士」可在己方半场前后左右直走一至两格，沿途遇子即止，可吃首个敌子。R「哨卫」和 SR「锐士」仍为占位科技。科技目录、开局筛选条件和抽样函数位于 `technologies.js`。

## 已确定的玩法

| 环节 | 当前约定 |
| --- | --- |
| 科技池 | 每个科技效果都有稀有度和适用棋种。稀有度分为 R、SR、SSR、UR、EX。 |
| 开局抽选 | 从 R、SR 两档的兵种专属池（兵池）中随机展示三个候选。玩家选中效果后，自行指定一枚符合棋种要求的己方棋子。 |
| 抽选界面 | 每次抽选用临时浮层并排展示三张竖长卡片。点选一张后立即收起浮层，玩家回到棋盘指定高亮的目标棋子。浮层不占棋盘布局空间。 |
| 强化归属 | 首版只有玩家一方获得科技。效果绑定到具体棋子实例。同类棋子可以有不同能力，强化棋子移动后仍携带效果。 |
| 效果数量 | 同一枚棋子当前最多拥有一种效果。 |
| 局中任务 | 获得下一次选择机会的条件有多种。任务随局势变化，没有必须先完成的固定首项。 |
| 触发奖励 | 任务触发后的候选来源扩展为全科技池，覆盖全部棋种及 R 至 EX。选定效果后仍由玩家指定适用的己方棋子。 |
| 悔棋 | 首版对局界面隐藏玩家的悔棋入口。 |

## 实现时应保持的边界

- 区分效果定义、单枚棋子当前持有的效果、当前局面的任务，以及等待玩家完成的选择。开局和任务奖励可以共用“展示候选 → 选择效果 → 指定棋子”的流程，各自使用对应的候选来源。
- 任务判断要能依据实际局面更新。任务可以给玩家新的选择机会，完成任务的棋子和获得强化的棋子可以是两枚不同的棋子。
- 棋局规则是合法走法和效果结算的共同依据，玩家操作、界面提示与 AI 模拟共用合法走法。科技专属的 AI 策略和评估留到最后集中开发。
- 区分面向玩家的悔棋入口与程序内部的局面恢复。隐藏按钮时保留 AI 推演所需的还原能力。模拟走法时产生的任务进度和奖励不得写回真实对局。

## 待作者确认

- 开局是否恰好三选一，局中奖励是否也固定三选一。各档抽取权重、同批候选能否重复，以及具体科技内容尚待确定。
- 全池中可能抽到当前无法赋予的效果，例如双马均已被吃，或仅存的马已经有了科技。是抽取前过滤、抽中后重抽，还是允许放弃，由作者决定。
- 具体任务、局面变化时任务出现或失效的时机、进度是否保留，以及一步棋同时达成多个条件时发几次奖励，尚待确定。

后续讨论确认一项，就将该项移入已确定的玩法。讨论中的效果名、任务和数值示例只用于说明想法。

<!-- CODEGRAPH_START -->
## CodeGraph

In repositories indexed by CodeGraph (a `.codegraph/` directory exists at the repo root), reach for it BEFORE grep/find or reading files when you need to understand or locate code:

- **MCP tool** (when available): `codegraph_explore` answers most code questions in one call — the relevant symbols' verbatim source plus the call paths between them, including dynamic-dispatch hops grep can't follow. Name a file or symbol in the query to read its current line-numbered source. If it's listed but deferred, load it by name via tool search.
- **Shell** (always works): `codegraph explore "<symbol names or question>"` prints the same output.

If there is no `.codegraph/` directory, skip CodeGraph entirely — indexing is the user's decision.
<!-- CODEGRAPH_END -->
