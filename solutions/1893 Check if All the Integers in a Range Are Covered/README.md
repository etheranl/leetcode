# [1893. 检查是否区域内所有整数都被覆盖 (Check if All the Integers in a Range Are Covered)](https://leetcode.cn/problems/check-if-all-the-integers-in-a-range-are-covered/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-all-the-integers-in-a-range-are-covered/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/description/) | 源码：[JavaScript](./1893%20Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered.js) · [Go](./1893%20Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered.go) · [Rust](./1893%20Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered.rs)

## 题目描述

<p>给你一个二维整数数组 <code>ranges</code> 和两个整数 <code>left</code> 和 <code>right</code> 。每个 <code>ranges[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示一个从 <code>start<sub>i</sub></code> 到 <code>end<sub>i</sub></code> 的 <strong>闭区间</strong> 。</p>

<p>如果闭区间 <code>[left, right]</code> 内每个整数都被 <code>ranges</code> 中 <strong>至少一个</strong> 区间覆盖，那么请你返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>已知区间 <code>ranges[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> ，如果整数 <code>x</code> 满足 <code>start<sub>i</sub> <= x <= end<sub>i</sub></code> ，那么我们称整数<code>x</code> 被覆盖了。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>ranges = [[1,2],[3,4],[5,6]], left = 2, right = 5
<b>输出：</b>true
<b>解释：</b>2 到 5 的每个整数都被覆盖了：
- 2 被第一个区间覆盖。
- 3 和 4 被第二个区间覆盖。
- 5 被第三个区间覆盖。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>ranges = [[1,10],[10,20]], left = 21, right = 21
<b>输出：</b>false
<b>解释：</b>21 没有被任何一个区间覆盖。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= ranges.length <= 50</code></li>
	<li><code>1 <= start<sub>i</sub> <= end<sub>i</sub> <= 50</code></li>
	<li><code>1 <= left <= right <= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 判断 $[\textit{left},\textit{right}]$ 是否都被给定区间覆盖。值域不超过 $50$，不必用线段树。
>
> 差分数组在每个 $[l,r]$ 的左端 $+1$、右端后一位 $-1$，前缀和即该点被覆盖次数。若 $[\textit{left},\textit{right}]$ 中出现前缀和为 $0$ 的点则未完全覆盖。

我们可以使用差分数组的思想，创建一个长度为 $52$ 的差分数组 $\textit{diff}$。

接下来，我们遍历数组 $\textit{ranges}$，对于每个区间 $[l, r]$，我们令 $\textit{diff}[l]$ 自增 $1$，而 $\textit{diff}[r + 1]$ 自减 $1$。

接着，我们遍历差分数组 $\textit{diff}$，维护一个前缀和 $s$，对于每个位置 $i$，我们令 $s$ 自增 $\textit{diff}[i]$，如果 $s \le 0$ 且 $\textit{left} \le i \le \textit{right}$，则说明区间 $[\textit{left}, \textit{right}]$ 中有一个整数 $i$ 没有被覆盖，返回 $\textit{false}$。

如果遍历完差分数组 $\textit{diff}$ 后都没有返回 $\textit{false}$，则说明区间 $[\textit{left}, \textit{right}]$ 中的每个整数都被 $\textit{ranges}$ 中至少一个区间覆盖，返回 $\textit{true}$。

时间复杂度 $O(n + M)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{ranges}$ 的长度，而 $M$ 是区间的最大值，本题中 $M \le 50$。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Decide whether every integer in $[\textit{left},\textit{right}]$ lies in some given interval. The domain is at most $50$, so a difference array suffices.
>
> Add $1$ at each left endpoint and $-1$ just after the right. The prefix sum is the coverage at that point; a zero inside $[\textit{left},\textit{right}]$ means the range is not fully covered.

We can use the idea of a difference array to create a difference array $\textit{diff}$ of length $52$.

Next, we iterate through the array $\textit{ranges}$. For each interval $[l, r]$, we increment $\textit{diff}[l]$ by $1$ and decrement $\textit{diff}[r + 1]$ by $1$.

Then, we iterate through the difference array $\textit{diff}$, maintaining a prefix sum $s$. For each position $i$, we increment $s$ by $\textit{diff}[i]$. If $s \le 0$ and $\textit{left} \le i \le \textit{right}$, it indicates that an integer $i$ within the interval $[\textit{left}, \textit{right}]$ is not covered, and we return $\textit{false}$.

If we finish iterating through the difference array $\textit{diff}$ without returning $\textit{false}$, it means that every integer within the interval $[\textit{left}, \textit{right}]$ is covered by at least one interval in $\textit{ranges}$, and we return $\textit{true}$.

The time complexity is $O(n + M)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{ranges}$, and $M$ is the maximum value of the interval, which in this case is $M \le 50$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 ranges, left, right"]) --> A["初始化长度 52 的差分数组 diff"]
    A --> B["遍历区间 [l, r]: diff[l]+1, diff[r+1]-1"]
    B --> C["从 0 到 51 累加前缀和 s += diff[i]"]
    C --> D{"i 在 [left, right] 且 s ≤ 0?"}
    D -->|"是"| E(["存在未覆盖点，返回 false"])
    D -->|"否"| F{"遍历完所有位置?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1893 Check if All the Integers in a Range Are Covered.js](./1893%20Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/description/
 */

/**
 * @param {number[][]} ranges
 * @param {number} left
 * @param {number} right
 * @return {boolean}
 */
var isCovered = function (ranges, left, right) {
    const diff = Array(52).fill(0);
    for (const [l, r] of ranges) {
        ++diff[l];
        --diff[r + 1];
    }
    let s = 0;
    for (let i = 0; i < diff.length; ++i) {
        s += diff[i];
        if (s <= 0 && left <= i && i <= right) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[1893 Check if All the Integers in a Range Are Covered.go](./1893%20Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered.go)

```go
// @desc see:https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/description/

func isCovered(ranges [][]int, left int, right int) bool {
	diff := [52]int{}
	for _, e := range ranges {
		l, r := e[0], e[1]
		diff[l]++
		diff[r+1]--
	}
	s := 0
	for i, x := range diff {
		s += x
		if s <= 0 && left <= i && i <= right {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1893 Check if All the Integers in a Range Are Covered.rs](./1893%20Check%20if%20All%20the%20Integers%20in%20a%20Range%20Are%20Covered.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/description/

impl Solution {
    fn make_range([start, end]: [i32; 2]) -> u64 {
        ((1 << end) - 1) ^ ((1 << (start - 1)) - 1)
    }

    pub fn is_covered(ranges: Vec<Vec<i32>>, left: i32, right: i32) -> bool {
        let mut covered = 0_u64;

        for range in ranges {
            covered |= Self::make_range(range.try_into().ok().unwrap());
        }

        let expected = Self::make_range([left, right]);

        covered & expected == expected
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1893](https://leetcode.cn/problems/check-if-all-the-integers-in-a-range-are-covered/description/) · [LeetCode #1893](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/description/)。
