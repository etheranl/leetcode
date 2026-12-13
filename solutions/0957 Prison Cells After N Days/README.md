# [957. N 天后的牢房 (Prison Cells After N Days)](https://leetcode.cn/problems/prison-cells-after-n-days/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`数学`、`Floyd 判圈算法`
>
> [力扣中文题面](https://leetcode.cn/problems/prison-cells-after-n-days/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prison-cells-after-n-days/description/) | 源码：[JavaScript](./957%20Prison%20Cells%20After%20N%20Days.js) · [Go](./957%20Prison%20Cells%20After%20N%20Days.go) · [Rust](./957%20Prison%20Cells%20After%20N%20Days.rs)

## 题目描述

<p>监狱中 <code>8</code> 间牢房排成一排，每间牢房可能被占用或空置。</p>

<p>每天，无论牢房是被占用或空置，都会根据以下规则进行变更：</p>

<ul>
	<li>如果一间牢房的两个相邻的房间都被占用或都是空的，那么该牢房就会被占用。</li>
	<li>否则，它就会被空置。</li>
</ul>

<p><strong>注意</strong>：由于监狱中的牢房排成一行，所以行中的第一个和最后一个牢房不存在两个相邻的房间。</p>

<p>给你一个整数数组 <code>cells</code> ，用于表示牢房的初始状态：如果第 <code>i</code> 间牢房被占用，则 <code>cell[i]==1</code>，否则 <code>cell[i]==0</code> 。另给你一个整数 <code>n</code> 。</p>

<p>请你返回 <code>n</code> 天后监狱的状况（即，按上文描述进行 <code>n</code> 次变更）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>cells = [0,1,0,1,1,0,0,1], n = 7
<strong>输出：</strong>[0,0,1,1,0,0,0,0]
<strong>解释：</strong>下表总结了监狱每天的状况：
Day 0: [0, 1, 0, 1, 1, 0, 0, 1]
Day 1: [0, 1, 1, 0, 0, 0, 0, 0]
Day 2: [0, 0, 0, 0, 1, 1, 1, 0]
Day 3: [0, 1, 1, 0, 0, 1, 0, 0]
Day 4: [0, 0, 0, 0, 0, 1, 0, 0]
Day 5: [0, 1, 1, 1, 0, 1, 0, 0]
Day 6: [0, 0, 1, 0, 1, 1, 0, 0]
Day 7: [0, 0, 1, 1, 0, 0, 0, 0]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>cells = [1,0,0,1,0,0,1,0], n = 1000000000
<strong>输出：</strong>[0,0,1,1,1,1,1,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>cells.length == 8</code></li>
	<li><code>cells[i]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每天按邻居更新， $n$ 可达 $10^9$，逐日模拟不可行。牢房只有 $8$ 间，且两端次日必空，有效状态至多 $2^6$ 种，演化必然进入循环。记录出现过的状态与天数，遇到重复则按周期取模，跳到第 $n$ 天。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cells update from their neighbors and $n$ can be $10^9$, so a day-by-day loop is impossible. There are only $8$ cells, and both ends become empty after the first day, so at most $2^6$ states appear and the evolution cycles. Record each state with its day; on a repeat, reduce $n$ modulo the period and jump to day $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始状态 cells 与天数 n"]) --> A["初始化状态映射表 seen 记录剩余天数"]
    A --> B{"n 大于 0?"}
    B -->|"否"| Z(["返回当前牢房状态"])
    B -->|"是"| C{"当前状态是否在 seen 中?"}
    C -->|"是"| D["计算周期 cycle 并令 n %= cycle"]
    C -->|"否"| E["记录 seen[state] = n"]
    D --> F["按相邻同态规则推演下一天并 n--"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[957 Prison Cells After N Days.js](./957%20Prison%20Cells%20After%20N%20Days.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prison-cells-after-n-days/description/
 */

/**
 * @param {number[]} cells
 * @param {number} n
 * @return {number[]}
 */
var prisonAfterNDays = function(cells, n) {
  const nextState = cells => [
    0,
    ...Array.from({ length: 6 }, (_, i) => cells[i] === cells[i + 2] ? 1 : 0),
    0
  ];

  let current = [...cells];
  const seen = new Map();
  let cycleLength = 0;

  while (n > 0) {
    const stateKey = current.join('');
    if (seen.has(stateKey)) {
      const cycleStart = seen.get(stateKey);
      cycleLength = cycleStart - n;
      n %= cycleLength;
    }
    seen.set(stateKey, n);
    if (n > 0) {
      current = nextState(current);
      n--;
    }
  }

  return current;
};
```

### Go

> 源码：[957 Prison Cells After N Days.go](./957%20Prison%20Cells%20After%20N%20Days.go)

```go
// @desc see:https://leetcode.com/problems/prison-cells-after-n-days/description/

func prisonAfterNDays(cells []int, n int) (ans []int) {
	mp := map[int]int{}
	s := 0
	for i, cell := range cells {
		s |= cell << i
	}
o:
	for i := 0; i < n; i++ {
		if st, has := mp[s]; has {
			n = (n-st)%(i-st) + st
			for t, d := range mp {
				if d == n {
					s = t
					break o
				}
			}
		}
		mp[s] = i
		t := 0
		for j := 1; j < 7; j++ {
			if s>>(j-1)&1 == s>>(j+1)&1 {
				t |= 1 << j
			}
		}
		s = t
	}
	for i := 0; i < 8; i++ {
		ans = append(ans, s>>i&1)
	}
	return
}
```

### Rust

> 源码：[957 Prison Cells After N Days.rs](./957%20Prison%20Cells%20After%20N%20Days.rs)

```rust
// @desc see:https://leetcode.com/problems/prison-cells-after-n-days/description/

impl Solution {
    pub fn prison_after_n_days(cells: Vec<i32>, n: i32) -> Vec<i32> {
        let n = n.cast_unsigned();
        let mut cells = cells;
        let mut states = [0_u8; 256];
        let mut days = [u16::MAX; 256];
        let mut day = 0_u8;

        let mut state = cells
            .iter()
            .enumerate()
            .fold(0_u8, |state, (i, &value)| state | ((value as u8) << i));

        days[usize::from(state)] = 0;
        states[0] = state;

        let mut final_state = loop {
            if u32::from(day) == n {
                break state;
            }

            state = (!((state << 1) ^ (state >> 1))) & 0b_0111_1110;
            day += 1;

            let value = &mut days[usize::from(state)];

            if let Ok(cycle_start) = u8::try_from(*value) {
                break states[usize::from(cycle_start)
                    + ((n - u32::from(cycle_start)) % u32::from(day - cycle_start)) as usize];
            }

            *value = u16::from(day);
            states[usize::from(day)] = state;
        };

        for target in &mut cells {
            *target = i32::from(final_state & 1);
            final_state >>= 1;
        }

        cells
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #957](https://leetcode.cn/problems/prison-cells-after-n-days/description/) · [LeetCode #957](https://leetcode.com/problems/prison-cells-after-n-days/description/)。
