# [3993. 交替数列的最大元素 (Maximum Value of an Alternating Sequence)](https://leetcode.cn/problems/maximum-value-of-an-alternating-sequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-of-an-alternating-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/) | 源码：[JavaScript](./3993%20Maximum%20Value%20of%20an%20Alternating%20Sequence.js) · [Go](./3993%20Maximum%20Value%20of%20an%20Alternating%20Sequence.go) · [Rust](./3993%20Maximum%20Value%20of%20an%20Alternating%20Sequence.rs)

## 题目描述

<p>给你三个整数 <code>n</code>、<code>s</code> 和 <code>m</code>。</p>

<p>如果一个长度为 <code>n</code> 的整数序列 <code>seq</code> 满足以下条件，则认为它是 <strong>有效</strong> 的：</p>

<ul>
	<li><code>seq[0] = s</code>。</li>
	<li>序列是 <strong>交替</strong> 的，这意味着：
	<ul>
		<li><code>seq[0] &gt; seq[1] &lt; seq[2] &gt; ...</code>，或者</li>
		<li><code>seq[0] &lt; seq[1] &gt; seq[2] &lt; ...</code>。</li>
	</ul>
	</li>
	<li>对于每个相邻元素对，<code>|seq[i] - seq[i - 1]| &lt;= m</code>。</li>
</ul>

<p>长度为 1 的序列被认为是交替的。</p>

<p>返回任何有效序列中可能出现的 <strong>最大</strong> 元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, s = 3, m = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一个有效的序列是 <code>[3, 8, 7, 12]</code>。</li>
	<li>序列中的最大元素是 12。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, s = 4, m = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一个有效的序列是 <code>[4, 7]</code>。</li>
	<li>序列中的最大元素是 7。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, s &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 相邻差至多为 $m$，且严格交替升降。为使某个元素尽量大，上升应尽量用满 $m$，下降应尽量只用 $1$，以便下一次再上升。
>
> $n=1$ 时答案为 $s$。否则先升后降可完成 $\lfloor n/2\rfloor$ 次上升，最大峰值为 $s+\lfloor n/2\rfloor(m-1)+1$。先降后升会先变小，不会更好。
>
> $n,s$ 达 $10^9$，必须 $O(1)$ 闭式。

若 $n = 1$，序列只有起始值 $s$，答案即为 $s$。

否则，序列长度至少为 $2$。由于相邻元素之差的绝对值不超过 $m$，且序列必须严格交替升降，为使某个元素尽可能大，应尽量多次「上升 $m$，再下降 $1$」：下降幅度取最小值 $1$，才能为下一次上升留出最大空间。

按「先升后降」构造：

$$
s,\ s+m,\ s+m-1,\ s+2m-1,\ s+2m-2,\ \ldots
$$

长度为 $n$ 时，共能完成 $\lfloor n / 2 \rfloor$ 次上升，其中第 $k$ 次上升后的峰值为 $s + k(m - 1) + 1$。因此最大元素为：

$$
s + \left\lfloor \frac{n}{2} \right\rfloor (m - 1) + 1
$$

先降后升只会先减小数值，无法得到更大的峰值，故上述构造是最优的。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Adjacent values differ by at most $m$ and must strictly alternate. To grow some entry, each rise should use the full $m$ and each fall only $1$, leaving room for the next rise.
>
> If $n=1$ the answer is $s$. Otherwise rise-then-fall performs $\lfloor n/2\rfloor$ rises and the peak is $s+\lfloor n/2\rfloor(m-1)+1$. Fall-then-rise shrinks first and cannot beat that.
>
> $n$ and $s$ reach $10^9$, so the closed form must be $O(1)$.

If $n = 1$, the sequence contains only the starting value $s$, so the answer is $s$.

Otherwise, the sequence length is at least $2$. Since the absolute difference between adjacent elements is at most $m$, and the sequence must strictly alternate up and down, to maximize some element we should repeatedly "rise by $m$, then fall by $1$": the fall step is taken as the minimum value $1$ so that the next rise has the largest possible room.

Construct the sequence in a "rise first" pattern:

$$
s,\ s+m,\ s+m-1,\ s+2m-1,\ s+2m-2,\ \ldots
$$

With length $n$, we can complete $\lfloor n / 2 \rfloor$ rises, and the peak after the $k$-th rise is $s + k(m - 1) + 1$. Therefore, the maximum element is:

$$
s + \left\lfloor \frac{n}{2} \right\rfloor (m - 1) + 1
$$

Starting with a fall only decreases the values first and cannot produce a larger peak, so the construction above is optimal.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, s, m"]) --> A{"n = 1?"}
    A -->|"是"| B(["直接返回初始值 s"])
    A -->|"否"| C["贪心先升后降: 每次净增 m - 1, 末段再升 1"]
    C --> D["计算峰值 s + ⌊n / 2⌋ × (m - 1) + 1"]
    D --> Z(["返回计算结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3993 Maximum Value of an Alternating Sequence.js](./3993%20Maximum%20Value%20of%20an%20Alternating%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/
 */

/**
 * @param {number} n
 * @param {number} s
 * @param {number} m
 * @return {number}
 */
function maximumValue(n, s, m) {
    if (n === 1) {
        return s;
    }
    return s + Math.floor(n / 2) * (m - 1) + 1;
}
```

### Go

> 源码：[3993 Maximum Value of an Alternating Sequence.go](./3993%20Maximum%20Value%20of%20an%20Alternating%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/

func maximumValue(n int, s int, m int) int64 {
	if n == 1 {
		return int64(s)
	}
	return int64(s) + int64(n/2)*int64(m-1) + 1
}
```

### Rust

> 源码：[3993 Maximum Value of an Alternating Sequence.rs](./3993%20Maximum%20Value%20of%20an%20Alternating%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/

impl Solution {
    pub fn maximum_value(n: i32, s: i32, m: i32) -> i64 {
        if n == 1 {
            return s as i64;
        }
        s as i64 + (n / 2) as i64 * (m - 1) as i64 + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3993](https://leetcode.cn/problems/maximum-value-of-an-alternating-sequence/description/) · [LeetCode #3993](https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/)。
