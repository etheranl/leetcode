# [3522. 执行指令后的得分 (Calculate Score After Performing Instructions)](https://leetcode.cn/problems/calculate-score-after-performing-instructions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-score-after-performing-instructions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-score-after-performing-instructions/description/) | 源码：[JavaScript](./3522%20Calculate%20Score%20After%20Performing%20Instructions.js) · [Go](./3522%20Calculate%20Score%20After%20Performing%20Instructions.go) · [Rust](./3522%20Calculate%20Score%20After%20Performing%20Instructions.rs)

## 题目描述

<p>给你两个数组：<code>instructions</code> 和 <code>values</code>，数组的长度均为 <code>n</code>。</p>

<p>你需要根据以下规则模拟一个过程：</p>

<ul>
	<li>从下标&nbsp;<code>i = 0</code> 的第一个指令开始，初始得分为 0。</li>
	<li>如果 <code>instructions[i]</code> 是 <code>"add"</code>：
	<ul>
		<li>将 <code>values[i]</code> 加到你的得分中。</li>
		<li>移动到下一个指令 <code>(i + 1)</code>。</li>
	</ul>
	</li>
	<li>如果 <code>instructions[i]</code> 是 <code>"jump"</code>：
	<ul>
		<li>移动到下标为&nbsp;<code>(i + values[i])</code> 的指令，但不修改你的得分。</li>
	</ul>
	</li>
</ul>

<p>当以下任一情况发生时，过程会终止：</p>

<ul>
	<li>越界（即 <code>i &lt; 0</code> 或 <code>i &gt;= n</code>），或</li>
	<li>尝试再次执行已经执行过的指令。被重复访问的指令不会再次执行。</li>
</ul>

<p>返回过程结束时的得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">instructions = ["jump","add","add","jump","add","jump"], values = [2,1,3,1,-2,-3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>从下标&nbsp;0 开始模拟过程：</p>

<ul>
	<li>下标 0：指令是 <code>"jump"</code>，移动到下标&nbsp;<code>0 + 2 = 2</code>。</li>
	<li>下标 2：指令是 <code>"add"</code>，将 <code>values[2] = 3</code> 加到得分中，移动到下标&nbsp;3。得分变为 3。</li>
	<li>下标 3：指令是 <code>"jump"</code>，移动到下标&nbsp;<code>3 + 1 = 4</code>。</li>
	<li>下标 4：指令是 <code>"add"</code>，将 <code>values[4] = -2</code> 加到得分中，移动到下标&nbsp;5。得分变为 1。</li>
	<li>下标 5：指令是 <code>"jump"</code>，移动到下标&nbsp;<code>5 + (-3) = 2</code>。</li>
	<li>下标 2：已经访问过。过程结束。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">instructions = ["jump","add","add"], values = [3,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>从下标&nbsp;0 开始模拟过程：</p>

<ul>
	<li>下标 0：指令是 <code>"jump"</code>，移动到下标&nbsp;<code>0 + 3 = 3</code>。</li>
	<li>下标 3：越界。过程结束。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">instructions = ["jump"], values = [0]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>从下标&nbsp;0 开始模拟过程：</p>

<ul>
	<li>下标 0：指令是 <code>"jump"</code>，移动到下标&nbsp;<code>0 + 0 = 0</code>。</li>
	<li>下标 0：已经访问过。过程结束。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == instructions.length == values.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>instructions[i]</code> 只能是 <code>"add"</code> 或 <code>"jump"</code>。</li>
	<li><code>-10<sup>5</sup> &lt;= values[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 指令形成一条带跳转的路径，重复执行同一下标会陷入环。用布尔数组标记已访问下标，从 $0$ 出发按 `add` 或 `jump` 前进。
>
> 越界或回到已访问位置即停，累加的分数即为答案。每条指令至多执行一次，线性即可。

我们根据题意模拟即可。

我们定义一个长度为 $n$ 的布尔数组 $\textit{vis}$，用于记录每一条指令是否被执行过，初始时均为 $\textit{false}$。

然后我们从下标 $i = 0$ 开始，循环执行以下操作：

1. 将 $\textit{vis}[i]$ 置为 $\textit{true}$；
2. 如果 $\textit{instructions}[i]$ 的第一个字符为 'a'，那么我们将答案增加 $\textit{value}[i]$，然后 $i$ 加 $1$；否则，我们将 $i$ 增加 $\textit{value}[i]$。

循环，直至 $i \lt 0$ 或者 $i \ge n$，或者 $\textit{vis}[i]$ 为 $\textit{true}$。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{value}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The instructions form a path with jumps; revisiting an index would loop. Mark visited indices and walk from $0$, adding or jumping as specified.
>
> Stop on an out-of-range index or a repeat. Each instruction runs at most once, so the scan is linear.

We can simulate the process based on the problem description.

Define a boolean array $\textit{vis}$ of length $n$ to record whether each instruction has been executed. Initially, all elements are set to $\textit{false}$.

Then, starting from index $i = 0$, perform the following steps in a loop:

1. Set $\textit{vis}[i]$ to $\textit{true}$.
2. If the first character of $\textit{instructions}[i]$ is 'a', add $\textit{value}[i]$ to the answer and increment $i$ by $1$. Otherwise, increment $i$ by $\textit{value}[i]$.

The loop continues until $i \lt 0$, $i \ge n$, or $\textit{vis}[i]$ is $\textit{true}$.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{value}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入指令 instructions 与 values"]) --> A["初始化 vis 数组、下标 i = 0 与得分 ans"]
    A --> B{"i 越界或 vis[i] 已访问?"}
    B -->|"是"| Z(["返回累计得分 ans"])
    B -->|"否"| C["标记 vis[i] = true"]
    C --> D{"指令是否为 add?"}
    D -->|"是"| E["ans 加 values[i] 且 i 加 1"]
    D -->|"否"| F["i 跳转至 i + values[i]"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3522 Calculate Score After Performing Instructions.js](./3522%20Calculate%20Score%20After%20Performing%20Instructions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/calculate-score-after-performing-instructions/description/
 */

/**
 * @param {string[]} instructions
 * @param {number[]} values
 * @return {number}
 */
function calculateScore(instructions, values) {
    const n = values.length;
    const vis = Array(n).fill(false);
    let ans = 0;
    let i = 0;
    while(i >= 0 && i < n && !vis[i]){
        vis[i] = true;
        if (instructions[i][0] === 'a') {
            ans += values[i];
            i += 1;
        } else {
            i += values[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[3522 Calculate Score After Performing Instructions.go](./3522%20Calculate%20Score%20After%20Performing%20Instructions.go)

```go
// @desc see:https://leetcode.com/problems/calculate-score-after-performing-instructions/description/

func calculateScore(instructions []string, values []int) (ans int64) {
	n := len(values)
	vis := make([]bool, n)
	i := 0
	for i >= 0 && i < n && !vis[i] {
		vis[i] = true
		if instructions[i][0] == 'a' {
			ans += int64(values[i])
			i += 1
		} else {
			i += values[i]
		}
	}
	return
}
```

### Rust

> 源码：[3522 Calculate Score After Performing Instructions.rs](./3522%20Calculate%20Score%20After%20Performing%20Instructions.rs)

```rust
// @desc see:https://leetcode.com/problems/calculate-score-after-performing-instructions/description/

impl Solution {
    pub fn calculate_score(instructions: Vec<String>, values: Vec<i32>) -> i64 {
        let mut result = 0;
        let mut values = values;

        assert_eq!(instructions.len(), values.len());

        let mut i = 0;

        while let Some(instruction) = instructions.get(i) {
            let value = &mut values[i];
            let saved_value = *value;

            if saved_value == i32::MIN {
                break;
            }

            *value = i32::MIN;

            if instruction.bytes().next() == Some(b'a') {
                result += i64::from(saved_value);
                i += 1;
            } else {
                i = i.wrapping_add(saved_value as _);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3522](https://leetcode.cn/problems/calculate-score-after-performing-instructions/description/) · [LeetCode #3522](https://leetcode.com/problems/calculate-score-after-performing-instructions/description/)。
