# [2786. 访问数组中的位置使分数最大 (Visit Array Positions to Maximize Score)](https://leetcode.cn/problems/visit-array-positions-to-maximize-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/visit-array-positions-to-maximize-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/) | 源码：[JavaScript](./2786%20Visit%20Array%20Positions%20to%20Maximize%20Score.js) · [Go](./2786%20Visit%20Array%20Positions%20to%20Maximize%20Score.go) · [Rust](./2786%20Visit%20Array%20Positions%20to%20Maximize%20Score.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个正整数&nbsp;<code>x</code>&nbsp;。</p>

<p>你 <strong>一开始</strong>&nbsp;在数组的位置 <code>0</code>&nbsp;处，你可以按照下述规则访问数组中的其他位置：</p>

<ul>
	<li>如果你当前在位置&nbsp;<code>i</code>&nbsp;，那么你可以移动到满足&nbsp;<code>i &lt; j</code>&nbsp;的&nbsp;<strong>任意</strong>&nbsp;位置&nbsp;<code>j</code>&nbsp;。</li>
	<li>对于你访问的位置 <code>i</code>&nbsp;，你可以获得分数&nbsp;<code>nums[i]</code>&nbsp;。</li>
	<li>如果你从位置 <code>i</code>&nbsp;移动到位置 <code>j</code>&nbsp;且&nbsp;<code>nums[i]</code> 和&nbsp;<code>nums[j]</code>&nbsp;的 <strong>奇偶性</strong>&nbsp;不同，那么你将失去分数&nbsp;<code>x</code>&nbsp;。</li>
</ul>

<p>请你返回你能得到的 <strong>最大</strong>&nbsp;得分之和。</p>

<p><strong>注意</strong>&nbsp;，你一开始的分数为&nbsp;<code>nums[0]</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,3,6,1,9,2], x = 5
<b>输出：</b>13
<b>解释：</b>我们可以按顺序访问数组中的位置：0 -&gt; 2 -&gt; 3 -&gt; 4 。
对应位置的值为 2 ，6 ，1 和 9 。因为 6 和 1 的奇偶性不同，所以下标从 2 -&gt; 3 让你失去 x = 5 分。
总得分为：2 + 6 + 1 + 9 - 5 = 13 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,4,6,8], x = 3
<b>输出：</b>20
<b>解释：</b>数组中的所有元素奇偶性都一样，所以我们可以将每个元素都访问一次，而且不会失去任何分数。
总得分为：2 + 4 + 6 + 8 = 20 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], x &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从下标 $0$ 向右访问，加上所在值，若与上一步奇偶不同则再减 $x$，求最大得分。不必访问每个下标，但跳跃选择很多。
>
> 得分只依赖「上一次奇偶」。 $f[0],f[1]$ 分别表示当前以偶/奇结尾的最大得分：从同奇偶转移不扣分，从另一奇偶转移扣 $x$，再加上本值。扫描后取两者较大。

根据题目描述，我们可以得到以下结论：

1. 从位置 $i$ 移动到位置 $j$ 时，如果 $\textit{nums}[i]$ 和 $\textit{nums}[j]$ 的奇偶性不同，那么会损失 $x$ 分；
2. 从位置 $i$ 移动到位置 $j$ 时，如果 $\textit{nums}[i]$ 和 $\textit{nums}[j]$ 的奇偶性相同，那么不会损失分数。

因此，我们可以用一个长度为 $2$ 的数组 $f$ 来表示当前位置的奇偶性为 $0$ 和 $1$ 时的最大得分。初始时 $f$ 的值为 $-\infty$，然后我们再初始化 $f[\textit{nums}[0] \& 1] = \textit{nums}[0]$，表示初始位置的得分。

接下来，我们从位置 $1$ 开始遍历数组 $\textit{nums}$，对于每个位置 $i$ 对应的值 $v$，我们更新 $f[v \& 1]$ 的值为 $f[v \& 1]$ 和 $f[v \& 1 \oplus 1] - x$ 的较大值再加上 $v$，即 $f[v \& 1] = \max(f[v \& 1], f[v \& 1 \oplus 1] - x) + v$。

答案为 $f[0]$ 和 $f[1]$ 中的较大值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Walk right from index $0$, add the value, and subtract $x$ when parity changes; positions may be skipped. The number of jump sequences is large.
>
> The score depends only on the previous parity. $f[0]$ and $f[1]$ are the best scores ending even or odd: stay on the same parity at no extra cost, or switch and pay $x$, then add the current value. The answer is the larger of the two.

Based on the problem description, we can draw the following conclusions:

1. Moving from position $i$ to position $j$, if $\textit{nums}[i]$ and $\textit{nums}[j]$ have different parities, then $x$ points will be lost;
2. Moving from position $i$ to position $j$, if $\textit{nums}[i]$ and $\textit{nums}[j]$ have the same parity, then no points will be lost.

Therefore, we can use an array $f$ of length $2$ to represent the maximum score when the current position's parity is $0$ and $1$. Initially, the values of $f$ are $-\infty$, and then we initialize $f[\textit{nums}[0] \& 1] = \textit{nums}[0]$, indicating the score at the initial position.

Next, we start traversing the array $\textit{nums}$ from position $1$. For each position $i$ corresponding to the value $v$, we update the value of $f[v \& 1]$ to be the larger value between $f[v \& 1]$ and $f[v \& 1 \oplus 1] - x$ plus $v$, i.e., $f[v \& 1] = \max(f[v \& 1], f[v \& 1 \oplus 1] - x) + v$.

The answer is the larger value between $f[0]$ and $f[1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与惩罚值 x"]) --> A["初始化偶/奇结尾最大得分 f[0], f[1]，填入起点"]
    A --> B["遍历 i = 1..n-1，取 v = nums[i] 及奇偶性 p = v & 1"]
    B --> C["状态转移：f[p] = max(f[p], f[p ^ 1] - x) + v"]
    C --> D{"是否遍历完 nums?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回 max(f[0], f[1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2786 Visit Array Positions to Maximize Score.js](./2786%20Visit%20Array%20Positions%20to%20Maximize%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
function maxScore(nums, x) {
    const f = Array(2).fill(-Infinity);
    f[nums[0] & 1] = nums[0];
    for(let i = 1; i < nums.length; ++i){
        const v = nums[i];
        f[v & 1] = Math.max(f[v & 1], f[v & 1 ^ 1] - x) + v;
    }
    return Math.max(...f);
}
```

### Go

> 源码：[2786 Visit Array Positions to Maximize Score.go](./2786%20Visit%20Array%20Positions%20to%20Maximize%20Score.go)

```go
// @desc see:https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/

func maxScore(nums []int, x int) int64 {
	const inf int = 1 << 40
	f := [2]int{-inf, -inf}
	f[nums[0]&1] = nums[0]
	for _, v := range nums[1:] {
		f[v&1] = max(f[v&1], f[v&1^1]-x) + v
	}
	return int64(max(f[0], f[1]))
}
```

### Rust

> 源码：[2786 Visit Array Positions to Maximize Score.rs](./2786%20Visit%20Array%20Positions%20to%20Maximize%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>, x: i32) -> i64 {
        const INF: i64 = 1i64 << 40;
        let mut f = [-INF, -INF];
        f[(nums[0] & 1) as usize] = nums[0] as i64;
        let x = x as i64;
        for &v in &nums[1..] {
            let p = (v & 1) as usize;
            f[p] = f[p].max(f[p ^ 1] - x) + v as i64;
        }
        f[0].max(f[1])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2786](https://leetcode.cn/problems/visit-array-positions-to-maximize-score/description/) · [LeetCode #2786](https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/)。
