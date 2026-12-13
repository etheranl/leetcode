# [1860. 增长的内存泄露 (Incremental Memory Leak)](https://leetcode.cn/problems/incremental-memory-leak/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/incremental-memory-leak/description/) · [LeetCode 英文题面](https://leetcode.com/problems/incremental-memory-leak/description/) | 源码：[JavaScript](./1860%20Incremental%20Memory%20Leak.js) · [Go](./1860%20Incremental%20Memory%20Leak.go) · [Rust](./1860%20Incremental%20Memory%20Leak.rs)

## 题目描述

<p>给你两个整数 <code>memory1</code> 和 <code>memory2</code> 分别表示两个内存条剩余可用内存的位数。现在有一个程序每秒递增的速度消耗着内存。</p>

<p>在第 <code>i</code> 秒（秒数从 1 开始），有 <code>i</code> 位内存被分配到 <strong>剩余内存较多</strong> 的内存条（如果两者一样多，则分配到第一个内存条）。如果两者剩余内存都不足 <code>i</code> 位，那么程序将 <b>意外退出</b> 。</p>

<p>请你返回一个数组，包含<em> </em><code>[crashTime, memory1<sub>crash</sub>, memory2<sub>crash</sub>]</code> ，其中 <code>crashTime</code>是程序意外退出的时间（单位为秒），<em> </em><code>memory1<sub>crash</sub></code><em> </em>和<em> </em><code>memory2<sub>crash</sub></code><em> </em>分别是两个内存条最后剩余内存的位数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>memory1 = 2, memory2 = 2
<b>输出：</b>[3,1,0]
<b>解释：</b>内存分配如下：
- 第 1 秒，内存条 1 被占用 1 位内存。内存条 1 现在有 1 位剩余可用内存。
- 第 2 秒，内存条 2 被占用 2 位内存。内存条 2 现在有 0 位剩余可用内存。
- 第 3 秒，程序意外退出，两个内存条分别有 1 位和 0 位剩余可用内存。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>memory1 = 8, memory2 = 11
<b>输出：</b>[6,0,4]
<b>解释：</b>内存分配如下：
- 第 1 秒，内存条 2 被占用 1 位内存，内存条 2 现在有 10 位剩余可用内存。
- 第 2 秒，内存条 2 被占用 2 位内存，内存条 2 现在有 8 位剩余可用内存。
- 第 3 秒，内存条 1 被占用 3 位内存，内存条 1 现在有 5 位剩余可用内存。
- 第 4 秒，内存条 2 被占用 4 位内存，内存条 2 现在有 4 位剩余可用内存。
- 第 5 秒，内存条 1 被占用 5 位内存，内存条 1 现在有 0 位剩余可用内存。
- 第 6 秒，程序意外退出，两个内存条分别有 0 位和 4 位剩余可用内存。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= memory1, memory2 &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 第 $i$ 秒消耗 $i$ 单位内存，优先从当前较大的一根扣除，直到两根都不够。内存可达 $2^{31}-1$，但消耗是平方增长，秒数约为 $\sqrt{m_1+m_2}$，直接模拟即可。
>
> 从 $i=1$ 开始，比较两根剩余量，够则减去 $i$ 并递增，否则返回当前秒与剩余。

我们直接模拟内存的分配。

假设 $t$ 为意外退出的时刻，那么两个内存条一定可以容纳 $t-1$ 时刻及以前消耗的内存，因此有：

$$
\sum_{i=1}^{t-1} i = \frac{t\times (t-1)}{2}  \leq (m_1+m_2)
$$

时间复杂度 $O(\sqrt{m_1+m_2})$。其中 $m_1$, $m_2$ 分别为两个内存条的内存大小。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Second $i$ consumes $i$ units from the currently larger stick until both are too small. Capacities reach $2^{31}-1$, but the consumed sum is quadratic, so the crash time is about $\sqrt{m_1+m_2}$ and direct simulation is fine.
>
> Start from $i=1$, subtract $i$ from the larger remaining stick while possible, and return the crash second together with the leftovers.

We directly simulate the allocation of memory.

Assume $t$ is the moment of unexpected exit, then the two memory sticks can definitely accommodate the memory consumed at the moment $t-1$ and before, so we have:

$$
\sum_{i=1}^{t-1} i = \frac{t\times (t-1)}{2}  \leq (m_1+m_2)
$$

The time complexity is $O(\sqrt{m_1+m_2})$, where $m_1$ and $m_2$ are the sizes of the two memory sticks respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 memory1, memory2, 初始化时间 i = 1"]) --> A{"i ≤ max(memory1, memory2)?"}
    A -->|"否"| Z(["返回 [i, memory1, memory2]"])
    A -->|"是"| B{"memory1 ≥ memory2?"}
    B -->|"是"| C["memory1 -= i"]
    B -->|"否"| D["memory2 -= i"]
    C --> E["时间推进 i++"]
    D --> E
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1860 Incremental Memory Leak.js](./1860%20Incremental%20Memory%20Leak.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/incremental-memory-leak/description/
 */

/**
 * @param {number} memory1
 * @param {number} memory2
 * @return {number[]}
 */
var memLeak = function (memory1, memory2) {
    let i = 1;
    for (; i <= Math.max(memory1, memory2); ++i) {
        if (memory1 >= memory2) {
            memory1 -= i;
        } else {
            memory2 -= i;
        }
    }
    return [i, memory1, memory2];
};
```

### Go

> 源码：[1860 Incremental Memory Leak.go](./1860%20Incremental%20Memory%20Leak.go)

```go
// @desc see:https://leetcode.com/problems/incremental-memory-leak/description/

func memLeak(memory1 int, memory2 int) []int {
	i := 1
	for ; i <= memory1 || i <= memory2; i++ {
		if memory1 >= memory2 {
			memory1 -= i
		} else {
			memory2 -= i
		}
	}
	return []int{i, memory1, memory2}
}
```

### Rust

> 源码：[1860 Incremental Memory Leak.rs](./1860%20Incremental%20Memory%20Leak.rs)

```rust
// @desc see:https://leetcode.com/problems/incremental-memory-leak/description/

impl Solution {
    pub fn mem_leak(memory1: i32, memory2: i32) -> Vec<i32> {
        let mut memory1 = memory1;
        let mut memory2 = memory2;
        let mut time = 1;

        loop {
            if memory1 < memory2 {
                if time <= memory2 {
                    memory2 -= time;
                } else {
                    break;
                }
            } else if time <= memory1 {
                memory1 -= time;
            } else {
                break;
            }

            time += 1;
        }

        vec![time, memory1, memory2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1860](https://leetcode.cn/problems/incremental-memory-leak/description/) · [LeetCode #1860](https://leetcode.com/problems/incremental-memory-leak/description/)。
