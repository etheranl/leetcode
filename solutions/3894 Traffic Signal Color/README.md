# [3894. 交通信号灯的颜色 (Traffic Signal Color)](https://leetcode.cn/problems/traffic-signal-color/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/traffic-signal-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/traffic-signal-color/description/) | 源码：[JavaScript](./3894%20Traffic%20Signal%20Color.js) · [Go](./3894%20Traffic%20Signal%20Color.go) · [Rust](./3894%20Traffic%20Signal%20Color.rs)

## 题目描述

<p>给你一个整数 <code>timer</code>，表示交通信号灯上的剩余时间（以秒为单位）。</p>

<p>信号灯遵循以下规则：</p>

<ul>
	<li>如果 <code>timer == 0</code>，信号灯为 <code>"Green"</code></li>
	<li>如果 <code>timer == 30</code>，信号灯为 <code>"Orange"</code></li>
	<li>如果 <code>30 &lt; timer &lt;= 90</code>，信号灯为 <code>"Red"</code></li>
</ul>

<p>返回信号灯的当前状态。如果均不满足上述条件，返回 <code>"Invalid"</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">timer = 60</span></p>

<p><strong>输出：</strong> <span class="example-io">"Red"</span></p>

<p><strong>解释：</strong></p>

<p>因为 <code>timer = 60</code>，且 <code>30 &lt; timer &lt;= 90</code>，所以答案是 <code>"Red"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">timer = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">"Invalid"</span></p>

<p><strong>解释：</strong></p>

<p>因为 <code>timer = 5</code>，不满足任何给定的条件，所以答案是 <code>"Invalid"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= timer &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按 $\textit{timer}$ 的几个离散条件返回灯色，否则 $\texttt{Invalid}$。
>
> 条件互斥，按 $0$、 $30$、 $(30,90]$ 顺序判断即可。
>
> 无需额外状态。
>
> 常数时间。

我们根据题目描述的条件进行判断，返回对应的字符串即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Return the light color from a few discrete tests on $\textit{timer}$, otherwise $\texttt{Invalid}$.
>
> The predicates are disjoint; check $0$, then $30$, then $(30,90]$.
>
> No extra state is required.
>
> Constant time.

We determine the answer according to the conditions described in the problem and return the corresponding string.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入倒计时 timer"]) --> A{"timer 等于 0?"}
    A -->|"是"| B(["返回 Green"])
    A -->|"否"| C{"timer 等于 30?"}
    C -->|"是"| D(["返回 Orange"])
    C -->|"否"| E{"30 小于 timer 且 timer ≤ 90?"}
    E -->|"是"| F(["返回 Red"])
    E -->|"否"| Z(["返回 Invalid"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3894 Traffic Signal Color.js](./3894%20Traffic%20Signal%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/traffic-signal-color/description/
 */

/**
 * @param {number} timer
 * @return {string}
 */
function trafficSignal(timer) {
    if (timer === 0) {
        return 'Green';
    }
    if (timer === 30) {
        return 'Orange';
    }
    if (timer > 30 && timer <= 90) {
        return 'Red';
    }
    return 'Invalid';
}
```

### Go

> 源码：[3894 Traffic Signal Color.go](./3894%20Traffic%20Signal%20Color.go)

```go
// @desc see:https://leetcode.com/problems/traffic-signal-color/description/

func trafficSignal(timer int) string {
	switch {
	case timer == 0:
		return "Green"
	case timer == 30:
		return "Orange"
	case timer > 30 && timer <= 90:
		return "Red"
	default:
		return "Invalid"
	}
}
```

### Rust

> 源码：[3894 Traffic Signal Color.rs](./3894%20Traffic%20Signal%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/traffic-signal-color/description/

impl Solution {
    pub fn traffic_signal(n: i32) -> String {
        (match n {
            0 => "Green",
            30 => "Orange",
            31..=90 => "Red",
            _ => "Invalid",
        })
        .to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3894](https://leetcode.cn/problems/traffic-signal-color/description/) · [LeetCode #3894](https://leetcode.com/problems/traffic-signal-color/description/)。
