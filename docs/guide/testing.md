# 测试

项目使用 [Vitest](https://vitest.dev/) 作为测试框架，包含 **322 个测试用例**，覆盖从纯函数单元测试到复杂亲属关系的端到端回归测试。

## 运行测试

```bash
# 运行全部测试
pnpm test

# 监听模式（开发时自动重跑）
pnpm test:watch

# 运行测试并生成覆盖率报告
pnpm test:coverage
```

## 测试结构

```
tests/
├── setup.ts                        # 全局初始化
├── utils/
│   ├── unit.test.ts                # zh2number / number2zh 纯函数
│   └── options.test.ts             # 自然语言表达式解析
├── core/
│   ├── lru.test.ts                 # LRU 缓存淘汰策略
│   ├── cache.test.ts               # OptimizedCache 称谓映射
│   ├── mode.test.ts                # 方言模式切换与合并
│   ├── id.test.ts                  # 关系链逆转、世代计算、称谓查找、合称
│   └── selector.test.ts            # 中文→关系链转换、选择器合并与展开
├── rules/
│   └── expression.test.ts          # 自然语言表达式规则匹配
├── data/
│   └── integrity.test.ts           # 数据格式完整性校验
├── integration/
│   └── relationship.test.ts        # relationship() 主函数集成测试
└── regression/
    └── queries.test.ts             # 98 条亲属关系回归测试
```

## 测试分层

测试按照从底层到顶层的依赖关系组织，分为以下几个层次：

### 纯函数单元测试

不依赖任何外部状态，直接测试输入输出：

- **`utils/unit.test.ts`** — 中文数字与阿拉伯数字互转（`zh2number`、`number2zh`）
- **`core/lru.test.ts`** — LRU 缓存淘汰策略、三级查询缓存（`LRUCache`、`QueryCache`）

```typescript
// 示例：中文数字转换
import { zh2number, number2zh } from '../../src/utils/unit.js';

expect(zh2number('三')).toBe(3);
expect(number2zh(3)).toBe('三');
```

### 规则与数据校验

验证静态数据的格式正确性和规则匹配：

- **`rules/expression.test.ts`** — 自然语言表达式的正则匹配规则
- **`data/integrity.test.ts`** — 校验 `mainData`、`inputData`、`sortData`、`pairData` 等数据模块的格式完整性

```typescript
// 示例：数据完整性校验
for (const [key, value] of Object.entries(mainData)) {
  expect(Array.isArray(value)).toBe(true);
  expect(value.length).toBeGreaterThan(0);
}
```

### 核心模块单元测试

需要初始化环境后测试，覆盖核心算法逻辑：

- **`core/cache.test.ts`** — `OptimizedCache` 称谓与关系链的双向映射
- **`core/mode.test.ts`** — 方言模式的设置、获取与自定义合并
- **`core/id.test.ts`** — 关系链逆转（`reverseId`）、世代计算（`getGenById`）、称谓查找（`getItemsById`）、关系链描述（`getChainById`）、合称（`getPairsById`）
- **`core/selector.test.ts`** — 中文转关系链（`getSelectors`）、选择器合并与展开
- **`utils/options.test.ts`** — 自然语言表达式解析（`getOptions`）

```typescript
// 示例：世代计算
import { getGenById } from '../../src/core/id.js';

expect(getGenById('f')).toBe(1);      // 父亲 = +1 代
expect(getGenById('f,f,f')).toBe(3);  // 曾祖父 = +3 代
expect(getGenById('s,s')).toBe(-2);   // 孙子 = -2 代
```

### 集成测试

通过主函数 `relationship()` 进行端到端测试：

- **`integration/relationship.test.ts`** — 覆盖基本查询、反向查询、关系链查询、合称查询、自然语言模式等全部功能路径，包含五辈以上祖先、堂表亲、姻亲深层等复杂场景

```typescript
// 示例：集成测试
import relationship from '../../src/index.js';

const result = relationship({ text: '爸爸的妈妈' });
expect(result).toContain('奶奶');
```

### 回归测试

防止已修复的问题再次出现：

- **`regression/queries.test.ts`** — 98 条常见亲属关系查询 + 反向称谓、chain 类型、pair 类型的回归验证

覆盖的关系类型包括：

| 类别 | 示例 |
|------|------|
| 直系长辈/晚辈 | 爸爸、妈妈、爷爷、奶奶、儿子、女儿、孙子 |
| 五辈以上祖先 | 高祖父、天祖父、烈祖父、天祖母 |
| 深层后代 | 玄孙、来孙、晜孙 |
| 外祖辈深层 | 外曾祖父、外曾外祖父、外曾外曾外祖母 |
| 堂亲 | 堂哥/堂弟、堂侄、堂伯/堂叔、从堂兄/从堂弟 |
| 表亲 | 舅表哥/舅表弟、姑表哥/姑表弟、姨姐/姨妹 |
| 祖辈旁系 | 伯公、叔公、姑奶奶、伯外公、姨外婆 |
| 曾祖辈旁系 | 伯曾祖父、姑曾祖母 |
| 姻亲深层 | 祖岳父、外祖婆母、亲家公/亲家母 |
| 连襟/妯娌 | 大姨夫、大婶子 |
| 跨辈复杂关系 | 堂舅、舅表甥男、兄弟眷母、姊妹姻父 |

```typescript
// 示例：回归测试使用 test.each 批量验证
const regressionCases: [string, string[]][] = [
  ['爸爸的爸爸的爸爸的爸爸', ['高祖父']],
  ['妈妈的哥哥的儿子', ['舅表哥', '舅表弟']],
  ['儿子的老婆的爸爸', ['亲家公']],
  // ...
];

it.each(regressionCases)('"%s" 应返回正确称谓', (input, expected) => {
  const result = relationship({ text: input });
  expect(result.some(r => expected.some(e => r.includes(e)))).toBe(true);
});
```

## 编写测试指南

### 测试初始化

核心模块的单元测试需要先初始化环境。`tests/setup.ts` 会在所有测试运行前自动执行初始化：

```typescript
// tests/setup.ts
import { getMode } from '../src/core/mode.js';
import { cache } from '../src/core/cache.js';
import { setModeData } from '../src/core/id.js';
import { queryCache } from '../src/core/lru.js';

export function initializeTestEnvironment(): void {
  const defaultModeData = getMode();
  setModeData(defaultModeData);
  cache.initialize(defaultModeData);
}

export function resetCaches(): void {
  queryCache.clear();
}

// 全局初始化
initializeTestEnvironment();
```

### 缓存隔离

依赖缓存的测试应在 `beforeEach` 中清除缓存，确保测试之间互不影响：

```typescript
import { resetCaches } from '../setup.js';

beforeEach(() => {
  resetCaches();
});
```

### 添加回归测试

发现新的 bug 或边界情况时，在 `tests/regression/queries.test.ts` 的 `regressionCases` 数组中添加一条记录即可：

```typescript
const regressionCases: [string, string[]][] = [
  // ... 已有用例
  ['新发现的关系描述', ['期望的称谓1', '期望的称谓2']],
];
```

### 测试命名规范

- 使用中文描述测试意图
- `describe` 块按功能模块分组
- `it` 描述以"应"开头，说明期望行为

```typescript
describe('reverseId', () => {
  it('应正确逆转父亲关系（男性视角）', () => {
    // ...
  });
});
```
