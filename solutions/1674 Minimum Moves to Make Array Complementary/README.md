# [1674. 使数组互补的最少操作次数 (Minimum Moves to Make Array Complementary)](https://leetcode.cn/problems/minimum-moves-to-make-array-complementary/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-make-array-complementary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/description/) | 源码：[JavaScript](./1674%20Minimum%20Moves%20to%20Make%20Array%20Complementary.js) · [Go](./1674%20Minimum%20Moves%20to%20Make%20Array%20Complementary.go) · [Rust](./1674%20Minimum%20Moves%20to%20Make%20Array%20Complementary.rs)

## 题目描述

<p>给你一个长度为<strong> 偶数</strong> <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>limit</code> 。每一次操作，你可以将 <code>nums</code> 中的任何整数替换为 <code>1</code> 到 <code>limit</code> 之间的另一个整数。</p>

<p>如果对于所有下标 <code>i</code>（<strong>下标从 </strong><code>0</code><strong> 开始</strong>），<code>nums[i] + nums[n - 1 - i]</code> 都等于同一个数，则数组 <code>nums</code> 是 <strong>互补的</strong> 。例如，数组 <code>[1,2,3,4]</code> 是互补的，因为对于所有下标 <code>i</code> ，<code>nums[i] + nums[n - 1 - i] = 5</code> 。</p>

<p>返回使数组 <strong>互补</strong> 的 <strong>最少</strong> 操作次数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4,3], limit = 4
<strong>输出：</strong>1
<strong>解释：</strong>经过 1 次操作，你可以将数组 nums 变成 [1,2,<strong>2</strong>,3]（加粗元素是变更的数字）：
nums[0] + nums[3] = 1 + 3 = 4.
nums[1] + nums[2] = 2 + 2 = 4.
nums[2] + nums[1] = 2 + 2 = 4.
nums[3] + nums[0] = 3 + 1 = 4.
对于每个 i ，nums[i] + nums[n-1-i] = 4 ，所以 nums 是互补的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,1], limit = 2
<strong>输出：</strong>2
<strong>解释：</strong>经过 2 次操作，你可以将数组 nums 变成 [<strong>2</strong>,2,2,<strong>2</strong>] 。你不能将任何数字变更为 3 ，因为 3 > limit 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2], limit = 2
<strong>输出：</strong>0
<strong>解释：</strong>nums 已经是互补的。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 <= n <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= limit <= 10<sup>5</sup></code></li>
	<li><code>n</code> 是偶数。</li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 要把每对 $\textit{nums}[i]+\textit{nums}[n-1-i]$ 都变成同一个和 $s$，每次把一个数改到 $[1,\textit{limit}]$。 $n$ 与 $\textit{limit}$ 都可达 $10^5$，不能对每个 $s$ 再扫一遍数对。
>
> 一对 $(x,y)$（ $x\le y$）对 $s$ 的代价在若干区间上分别是 $2$、 $1$、 $0$、 $1$、 $2$，用差分数组把这些区间更新叠在 $[2,2\cdot\textit{limit}]$ 上。
>
> 前缀和后取最小即最少修改次数。

假设最终的数组中，数对 $\textit{nums}[i]$ 和 $\textit{nums}[n-i-1]$ 的和为 $s$。

我们不妨设 $x$ 为 $\textit{nums}[i]$ 和 $\textit{nums}[n-i-1]$ 的较小值，设 $y$ 为 $\textit{nums}[i]$ 和 $\textit{nums}[n-i-1]$ 的较大值。

对于每一对数，我们有以下几种情况：

- 如果不需要替换，那么 $x + y = s$。
- 如果替换一次，那么 $x + 1 \le s \le y + \textit{limit}$。
- 如果替换两次，那么 $2 \le s \le x$ 或 $y + \textit{limit} + 1 \le s \le 2 \times \textit{limit}$。

即：

- 在 $[2,..x]$ 范围内，需要替换 $2$ 次。
- 在 $[x+1,..x+y-1]$ 范围内，需要替换 $1$ 次。
- 在 $[x+y]$ 时，不需要替换。
- 在 $[x+y+1,..y + \textit{limit}]$ 范围内，需要替换 $1$ 次。
- 在 $[y + \textit{limit} + 1,..2 \times \textit{limit}]$ 范围内，需要替换 $2$ 次。

我们枚举每一个数对，利用差分数组，更新每个数对在不同区间范围内的替换次数。

最后，我们求出下标 $2$ 到 $2 \times \textit{limit}$ 的前缀和中的最小值，即为最少的替换次数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [3224. 使差值相等的最少数组改动次数](https://github.com/doocs/leetcode/blob/main/solution/3200-3299/3224.Minimum%20Array%20Changes%20to%20Make%20Differences%20Equal/README.md)

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Every pair $\textit{nums}[i]+\textit{nums}[n-1-i]$ must become the same sum $s$, each move changing a value into $[1,\textit{limit}]$. Both $n$ and $\textit{limit}$ can be $10^5$, so we cannot rescan all pairs for every $s$.
>
> A pair $(x,y)$ ($x\le y$) costs $2,1,0,1,2$ on successive ranges of $s$. A difference array adds those range updates over $[2,2\cdot\textit{limit}]$.
>
> The minimum prefix sum is the fewest moves.

Assume that in the final array, the sum of the pair $\textit{nums}[i]$ and $\textit{nums}[n-i-1]$ is $s$.

Let's denote $x$ as the smaller value between $\textit{nums}[i]$ and $\textit{nums}[n-i-1]$, and $y$ as the larger value.

For each pair of numbers, we have the following scenarios:

- If no replacement is needed, then $x + y = s$.
- If one replacement is made, then $x + 1 \le s \le y + \textit{limit}$.
- If two replacements are made, then $2 \le s \le x$ or $y + \textit{limit} + 1 \le s \le 2 \times \textit{limit}$.

That is:

- In the range $[2,..x]$, $2$ replacements are needed.
- In the range $[x+1,..x+y-1]$, $1$ replacement is needed.
- At $[x+y]$, no replacement is needed.
- In the range $[x+y+1,..y + \textit{limit}]$, $1$ replacement is needed.
- In the range $[y + \textit{limit} + 1,..2 \times \textit{limit}]$, $2$ replacements are needed.

We enumerate each pair of numbers and use a difference array to update the number of replacements needed in different ranges for each pair.

Finally, we find the minimum value among the prefix sums from index $2$ to $2 \times \textit{limit}$, which is the minimum number of replacements needed.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [3224. Minimum Array Changes to Make Differences Equal](https://github.com/doocs/leetcode/blob/main/solution/3200-3299/3224.Minimum%20Array%20Changes%20to%20Make%20Differences%20Equal/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与上限 limit"]) --> A["建长 2*limit+2 差分数组 d 置 0"]
    A --> B["枚举对称数对 x ≤ y"]
    B --> C["按和区间 [2,x], [x+1,x+y-1], [x+y+1,y+limit] 等更新差分"]
    C --> D["分别叠加操作数变化量 +2, -1, -1, +1, +1"]
    D --> E["对 d 求前缀和还原各目标和 s 所需操作数"]
    E --> Z(["取 [2, 2*limit] 上最小值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1674 Minimum Moves to Make Array Complementary.js](./1674%20Minimum%20Moves%20to%20Make%20Array%20Complementary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-make-array-complementary/description/
 */

/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
function minMoves(nums, limit) {
    const n = nums.length;
    const d = Array(limit * 2 + 2).fill(0);
    for(let i = 0; i < n >> 1; ++i){
        const x = Math.min(nums[i], nums[n - 1 - i]);
        const y = Math.max(nums[i], nums[n - 1 - i]);
        d[2] += 2;
        d[x + 1] -= 2;
        d[x + 1] += 1;
        d[x + y] -= 1;
        d[x + y + 1] += 1;
        d[y + limit + 1] -= 1;
        d[y + limit + 1] += 2;
    }
    let ans = n;
    let s = 0;
    for(let i = 2; i < d.length; ++i){
        s += d[i];
        ans = Math.min(ans, s);
    }
    return ans;
}
```

### Go

> 源码：[1674 Minimum Moves to Make Array Complementary.go](./1674%20Minimum%20Moves%20to%20Make%20Array%20Complementary.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-make-array-complementary/description/

func minMoves(nums []int, limit int) int {
	n := len(nums)
	d := make([]int, 2*limit+2)
	for i := 0; i < n/2; i++ {
		x, y := nums[i], nums[n-1-i]
		if x > y {
			x, y = y, x
		}
		d[2] += 2
		d[x+1] -= 2
		d[x+1] += 1
		d[x+y] -= 1
		d[x+y+1] += 1
		d[y+limit+1] -= 1
		d[y+limit+1] += 2
	}
	ans, s := n, 0
	for _, x := range d[2:] {
		s += x
		ans = min(ans, s)
	}
	return ans
}
```

### Rust

> 源码：[1674 Minimum Moves to Make Array Complementary.rs](./1674%20Minimum%20Moves%20to%20Make%20Array%20Complementary.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-make-array-complementary/description/

impl Solution {
    pub fn min_moves(nums: Vec<i32>, limit: i32) -> i32 {
        let limit = limit.cast_unsigned() as usize;
        let mut diffs = vec![0; limit * 2 + 1].into_boxed_slice();
        let (left, right) = nums.split_at(nums.len() / 2);

        for (&x, &y) in left.iter().zip(right.iter().rev()) {
            let (x, y) = (x.cast_unsigned() as usize, y.cast_unsigned() as usize);
            let (min, max) = if y < x { (y, x) } else { (x, y) };

            diffs[min] -= 1;
            diffs[min + max - 1] -= 1;
            diffs[min + max] += 1;
            diffs[max + limit] += 1;
        }

        let mut moves = nums.len() as i32;
        let mut result = moves;

        for &diff in &diffs[1..] {
            moves += diff;
            result = result.min(moves);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1674](https://leetcode.cn/problems/minimum-moves-to-make-array-complementary/description/) · [LeetCode #1674](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/description/)。
