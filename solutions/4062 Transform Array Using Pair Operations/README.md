# [4062. 成对操作转化数组 (Transform Array Using Pair Operations)](https://leetcode.cn/problems/transform-array-using-pair-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/transform-array-using-pair-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transform-array-using-pair-operations/description/) | 源码：[JavaScript](./4062%20Transform%20Array%20Using%20Pair%20Operations.js) · [Go](./4062%20Transform%20Array%20Using%20Pair%20Operations.go) · [Rust](./4062%20Transform%20Array%20Using%20Pair%20Operations.rs)

## 题目描述

<p>给你两个整数数组 <code>source</code> 和 <code>target</code>。</p>

<p>在一次&nbsp;<strong>操作&nbsp;</strong>中，你可以选择 <code>source</code> 中两个&nbsp;<strong>不同&nbsp;</strong>的下标 <code>i</code> 和 <code>j</code>，以及任何整数 <code>delta</code>。然后按如下方式更新 <code>source</code>：</p>

<ul>
	<li><code>source[i] = source[i] + source[j] - delta</code></li>
	<li><code>source[j] = delta</code></li>
</ul>

<p>如果在执行该操作&nbsp;<strong>任意&nbsp;</strong>次（包括零次）后能够使 <code>source</code> 等于 <code>target</code>，则返回 <code>true</code>。否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [1,2,3], target = [0,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择下标 <code>i = 0</code> 和 <code>j = 2</code>，并设置 <code>delta = 4</code>。</li>
	<li>操作前，<code>source[0] = 1</code> 且 <code>source[2] = 3</code>。</li>
	<li>操作后，
	<ul>
		<li><code>source[0] = 1 + 3 - 4 = 0</code></li>
		<li><code>source[2] = 4</code></li>
	</ul>
	</li>
	<li>因此，<code>source</code> 变为 <code>[0, 2, 4]</code>，这与 <code>target</code> 相等。</li>
	<li>因此，答案为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [-5,-5], target = [-15,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择下标 <code>i = 1</code> 和 <code>j = 0</code>，并设置 <code>delta = -15</code>。</li>
	<li>操作前，<code>source[1] = -5</code> 且 <code>source[0] = -5</code>。</li>
	<li>操作后，
	<ul>
		<li><code>source[1] = -5 + (-5) - (-15) = 5</code></li>
		<li><code>source[0] = -15</code></li>
	</ul>
	</li>
	<li>因此，<code>source</code> 变为 <code>[-15, 5]</code>，这与 <code>target</code> 相等。</li>
	<li>因此，答案为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [1,2,1], target = [0,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>可以证明，无论执行什么操作，都无法使 <code>source</code> 等于 <code>target</code>。因此，答案为 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= source.length == target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= source[i], target[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：判断数组和

> **思考**
>
> 数组长度可以到 $10^5$，枚举操作序列无法在时限内完成。一次操作把 $\textit{source}[j]$ 改成任意整数 $\textit{delta}$，同时让 $\textit{source}[i]$ 增加 $\textit{source}[j]-\textit{delta}$。两个位置的和不变，整个数组的和也就不变。
>
> $n\ge 2$ 时，和相等已经足够。固定最后一个位置做配合，从左到右把前 $n-1$ 个位置改成 $\textit{target}$ 的对应值，总和不变会迫使最后一项变成 $\textit{target}[n-1]$。
>
> 因此只要比较两个数组的和。元素绝对值不超过 $10^9$，长度不超过 $10^5$，和要用 $64$ 位整数。

一次操作选择不同下标 $i$、 $j$ 和整数 $\textit{delta}$，把 $\textit{source}[i]$ 更新为 $\textit{source}[i]+\textit{source}[j]-\textit{delta}$，把 $\textit{source}[j]$ 更新为 $\textit{delta}$。这两个位置的新和仍是原来的和，数组总和不变。总和不同时无法转化。

总和相同时一定可以转化。下标 $n-1$ 始终作为配合位置。对 $i=0,1,\ldots,n-2$，取

$$
\textit{delta}=\textit{source}[i]+\textit{source}[n-1]-\textit{target}[i],
$$

操作后 $\textit{source}[i]=\textit{target}[i]$。前 $n-1$ 项与 $\textit{target}$ 对齐之后，两边总和相等，最后一项必然等于 $\textit{target}[n-1]$。

累加时使用 $64$ 位整数。时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Compare Array Sums

> **Thinking**
>
> The arrays can have length $10^5$, so searching through sequences of operations does not finish in time. One operation replaces $\textit{source}[j]$ by an arbitrary integer $\textit{delta}$ and adds $\textit{source}[j]-\textit{delta}$ to $\textit{source}[i]$. The two positions keep the same sum, and so does the whole array.
>
> For $n\ge 2$, equal sums are enough. Keep the last index as the partner and rewrite the first $n-1$ entries to the corresponding $\textit{target}$ values from left to right. The preserved total then forces the last entry to become $\textit{target}[n-1]$.
>
> It is enough to compare the two sums. Each value is at most $10^9$ in absolute value and the length is at most $10^5$, so the sum needs a $64$-bit integer.

One operation chooses distinct indices $i$ and $j$ together with an integer $\textit{delta}$, replaces $\textit{source}[i]$ by $\textit{source}[i]+\textit{source}[j]-\textit{delta}$, and replaces $\textit{source}[j]$ by $\textit{delta}$. The two positions still add up to their old sum, so the array sum is unchanged. Different sums cannot be transformed into each other.

Equal sums can always be transformed. Index $n-1$ stays the partner. For $i=0,1,\ldots,n-2$, choose

$$
\textit{delta}=\textit{source}[i]+\textit{source}[n-1]-\textit{target}[i].
$$

After the operation, $\textit{source}[i]=\textit{target}[i]$. Once the first $n-1$ entries match $\textit{target}$, the equal totals force the last entry to equal $\textit{target}[n-1]$.

Accumulate the sum in a $64$-bit integer. The time complexity is $O(n)$ and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 source 与 target"]) --> A["分析操作性质: 两元素同步改写保持总和守恒"]
    A --> B["使用大整数分别累加 source 与 target 的元素和"]
    B --> C{"sum(source) 是否等于 sum(target)?"}
    C -->|"是"| Z1(["返回 true 可以转化"])
    C -->|"否"| Z2(["返回 false 无法转化"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4062 Transform Array Using Pair Operations.js](./4062%20Transform%20Array%20Using%20Pair%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transform-array-using-pair-operations/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {boolean}
 */
function canTransform(source, target) {
    return source.reduce((s, x)=>s + BigInt(x), 0n) === target.reduce((s, x)=>s + BigInt(x), 0n);
}
```

### Go

> 源码：[4062 Transform Array Using Pair Operations.go](./4062%20Transform%20Array%20Using%20Pair%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/transform-array-using-pair-operations/description/

func canTransform(source []int, target []int) bool {
	var s, t int64
	for _, x := range source {
		s += int64(x)
	}
	for _, x := range target {
		t += int64(x)
	}
	return s == t
}
```

### Rust

> 源码：[4062 Transform Array Using Pair Operations.rs](./4062%20Transform%20Array%20Using%20Pair%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/transform-array-using-pair-operations/description/

impl Solution {
    pub fn can_transform(source: Vec<i32>, target: Vec<i32>) -> bool {
        let sum = |v: &Vec<i32>| v.iter().fold(0, |sum, &x| sum + i64::from(x));

        sum(&source) == sum(&target)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4062](https://leetcode.cn/problems/transform-array-using-pair-operations/description/) · [LeetCode #4062](https://leetcode.com/problems/transform-array-using-pair-operations/description/)。
