# [4110. 找出有效子序列的最大长度 III (Find the Maximum Length of Valid Subsequence III) 🔒](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/description/) | 源码：[JavaScript](./4110%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20III.js) · [Go](./4110%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20III.go) · [Rust](./4110%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20III.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和一个<strong>正</strong>整数 <code>k</code>。</p>

<p>如果 <code>nums</code> 的一个&nbsp;<strong><span data-keyword="subsequence-array">子序列&nbsp;</span></strong>中，每对相邻元素的和都能被 <code>k</code> 整除，则称该子序列是&nbsp;<strong>有效的</strong>。</p>

<p>长度为 1 的子序列始终是有效的。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>最长有效子序列&nbsp;</strong>的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择子序列 <code>[1, 2, 4, 5]</code>。</li>
	<li>相邻元素的和分别为 <code>1 + 2 = 3</code>、<code>2 + 4 = 6</code> 和 <code>4 + 5 = 9</code>，都能被 3 整除。</li>
	<li>不存在长度超过 4 的有效子序列。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,10,15], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择整个数组 <code>[5, 10, 15]</code>。</li>
	<li>相邻元素的和分别为 <code>5 + 10 = 15</code> 和 <code>10 + 15 = 25</code>，都能被 5 整除。</li>
	<li>每个元素都是 5 的倍数，因此任意两个元素都可以在有效子序列中相邻，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,5,7,9], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择整个数组 <code>[1, 3, 5, 7, 9]</code>。</li>
	<li>相邻元素的和分别为 <code>1 + 3 = 4</code>、<code>3 + 5 = 8</code>、<code>5 + 7 = 12</code> 和 <code>7 + 9 = 16</code>，都能被 4 整除。</li>
	<li>各元素除以 4 的余数在 1 和 3 之间交替出现，而它们的和为 4，因此答案为 5。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 对每个位置向前枚举所有可以与它相邻的元素，比较次数是 $O(n^2)$。这里 $n$ 达到 $10^5$，这一枚举无法通过。
>
> 相邻两数之和能被 $k$ 整除，当且仅当它们对 $k$ 的余数 $x$ 与 $y$ 满足 $y=(k-x)\bmod k$。前驱余数由当前余数唯一确定，有效子序列的余数只能在 $x$ 与 $y$ 之间交替。当 $x=y$ 时，子序列里每个元素的余数都相同。
>
> 同一余数的各个位置里，只需留下最靠右的一个。更靠后的元素只能接到互补余数当前最右的下标上，这条链的长度不会短于任何更早的同余数位置。
>
> 因此我们从左到右扫描数组，用哈希表 $\textit{last}$ 记录每个余数最后出现的下标，并用 $f[i]$ 记录以位置 $i$ 结尾的最长有效子序列长度。遇到余数 $x$ 时，若 $y$ 已经出现，就用 $f[\textit{last}[y]]+1$ 更新 $f[i]$，再把 $\textit{last}[x]$ 改写为 $i$。

我们用 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾的最长有效子序列的长度，初始时每个 $f[i]=1$。哈希表 $\textit{last}$ 记录每个余数最后一次出现的下标。

从左到右扫描数组。对于位置 $i$，令 $x=\textit{nums}[i]\bmod k$， $y=(k-x)\bmod k$。若 $\textit{last}$ 中已有余数 $y$，记其下标为 $j$，则将 $f[i]$ 更新为 $\max(f[i], f[j]+1)$。随后令 $\textit{last}[x]=i$。

答案为所有 $f[i]$ 的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Comparing the current element with every earlier candidate takes $O(n^2)$ time. $n$ is at most $10^5$, so that enumeration does not fit.
>
> Adjacent values sum to a multiple of $k$ exactly when their remainders $x$ and $y$ satisfy $y=(k-x)\bmod k$. The predecessor remainder is fixed by the current one, so a valid subsequence can only alternate between $x$ and $y$. When $x=y$, every chosen element has the same remainder.
>
> For one remainder it is enough to keep the rightmost index. A later element can attach only to the current rightmost index of the complementary remainder, and that chain is at least as long as any earlier index of the same remainder.
>
> We therefore scan the array from left to right. A hash map $\textit{last}$ stores the latest index of each remainder, and $f[i]$ is the longest valid subsequence ending at index $i$. On remainder $x$, if $y$ has already appeared, update $f[i]$ with $f[\textit{last}[y]]+1$, then set $\textit{last}[x]$ to $i$.

Let $f[i]$ be the length of the longest valid subsequence ending at $\textit{nums}[i]$, and initialize every $f[i]$ to $1$. The hash map $\textit{last}$ stores the latest index of each remainder.

Scan the array from left to right. At index $i$, set $x=\textit{nums}[i]\bmod k$ and $y=(k-x)\bmod k$. If remainder $y$ is already in $\textit{last}$, let $j$ be that index and update $f[i]$ to $\max(f[i], f[j]+1)$. Then set $\textit{last}[x]=i$.

The answer is the maximum value of $f[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化 DP 数组 f 全为 1 与余数位置表 last"]
    A --> B["遍历元素并求 x = nums[i] mod k 与互补余数 y = (k-x) mod k"]
    B --> C{"last 中存在余数 y?"}
    C -->|"是"| D["转移 f[i] = max(f[i], f[last[y]] + 1) 并更新 ans"]
    C -->|"否"| E["更新当前余数最新位置 last[x] = i"]
    D --> E
    E --> B
    B -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4110 Find the Maximum Length of Valid Subsequence III.js](./4110%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/description/
 */

function maximumLength(nums, k) {
    const n = nums.length;
    const f = new Array(n).fill(1);
    const last = new Map();
    let ans = 1;
    for(let i = 0; i < n; i++){
        const x = nums[i] % k;
        const y = (k - x) % k;
        if (last.has(y)) {
            const j = last.get(y);
            f[i] = Math.max(f[i], f[j] + 1);
            ans = Math.max(ans, f[i]);
        }
        last.set(x, i);
    }
    return ans;
}
```

### Go

> 源码：[4110 Find the Maximum Length of Valid Subsequence III.go](./4110%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20III.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/description/

func maximumLength(nums []int, k int) int {
	n := len(nums)
	f := make([]int, n)
	for i := range f {
		f[i] = 1
	}
	last := map[int]int{}
	ans := 1
	for i, v := range nums {
		x := v % k
		y := (k - x) % k
		if j, ok := last[y]; ok {
			f[i] = max(f[i], f[j]+1)
			ans = max(ans, f[i])
		}
		last[x] = i
	}
	return ans
}
```

### Rust

> 源码：[4110 Find the Maximum Length of Valid Subsequence III.rs](./4110%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_length(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let mut f = vec![1i32; n];
        let mut last: HashMap<i32, usize> = HashMap::new();
        let mut ans = 1i32;

        for (i, &v) in nums.iter().enumerate() {
            let x = v % k;
            let y = (k - x) % k;
            if let Some(&j) = last.get(&y) {
                f[i] = f[i].max(f[j] + 1);
                ans = ans.max(f[i]);
            }
            last.insert(x, i);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4110](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-iii/description/) · [LeetCode #4110](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/description/)。
