# [3698. 分割数组得到最小绝对差 (Split Array With Minimum Difference)](https://leetcode.cn/problems/split-array-with-minimum-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-with-minimum-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-with-minimum-difference/description/) | 源码：[JavaScript](./3698%20Split%20Array%20With%20Minimum%20Difference.js) · [Go](./3698%20Split%20Array%20With%20Minimum%20Difference.go) · [Rust](./3698%20Split%20Array%20With%20Minimum%20Difference.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>。</p>

<p>将数组&nbsp;<strong>恰好&nbsp;</strong>分成两个子数组&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;，使得&nbsp;<code>left</code>&nbsp;<strong>严格递增&nbsp;</strong>，<code>right</code>&nbsp;<strong>严格递减</strong>&nbsp;。</p>

<p>返回&nbsp;<code>left</code>&nbsp;与&nbsp;<code>right</code>&nbsp;的元素和之间&nbsp;<strong>绝对差值的最小可能值&nbsp;</strong>。如果不存在有效的分割方案，则返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的非空元素序列。</p>

<p>当数组中每个元素都严格大于其前一个元素（如果存在）时，称该数组为严格递增。</p>

<p>当数组中每个元素都严格小于其前一个元素（如果存在）时，称该数组为严格递减。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>left</code></th>
			<th style="border: 1px solid black;"><code>right</code></th>
			<th style="border: 1px solid black;">是否有效</th>
			<th style="border: 1px solid black;"><code>left</code> 和</th>
			<th style="border: 1px solid black;"><code>right</code> 和</th>
			<th style="border: 1px solid black;">绝对差值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">[3, 2]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;"><code>|1 - 5| = 4</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 3]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>|4 - 2| = 2</code></td>
		</tr>
	</tbody>
</table>

<p>因此，最小绝对差值为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>left</code></th>
			<th style="border: 1px solid black;"><code>right</code></th>
			<th style="border: 1px solid black;">是否有效</th>
			<th style="border: 1px solid black;"><code>left</code> 和</th>
			<th style="border: 1px solid black;"><code>right</code> 和</th>
			<th style="border: 1px solid black;">绝对差值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">[2, 4, 3]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">9</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">[4, 3]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;"><code>|3 - 7| = 4</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 2, 4]</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>|7 - 3| = 4</code></td>
		</tr>
	</tbody>
</table>

<p>因此，最小绝对差值为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在有效的分割方案，因此答案为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一： 前缀和 + 双数组记录单调性

> **思考**
>
> 在 $i$ 处切开，要求左段严格递增、右段严格递减，最小化两段和之差的绝对值。 $n\le 10^5$，不能对每个切口再检查单调性。
>
> 前缀和给出两段和； $f[i]$ 表示 $[0,i]$ 是否严格递增， $g[i]$ 表示 $[i,n-1]$ 是否严格递减，均可各扫一次得到。
>
> 枚举切口，仅当 $f[i]$ 与 $g[i+1]$ 同时为真时更新 $|s[i]-(s[n-1]-s[i])|$。无合法切口则返回 $-1$。

我们用一个前缀和数组 $s$ 来记录数组的前缀和，其中 $s[i]$ 表示数组 $[0,..i]$ 的和。然后我们用两个布尔数组 $f$ 和 $g$ 来分别记录前缀和后缀的单调性，其中 $f[i]$ 表示数组 $[0,..i]$ 是否严格递增，而 $g[i]$ 表示数组 $[i,..n-1]$ 是否严格递减。

最后，我们遍历数组位置 $i$，其中 $0 \leq i < n-1$，如果 $f[i]$ 和 $g[i+1]$ 都为真，那么我们就可以计算出 $\textit{left}$ 和 $\textit{right}$ 的和，分别为 $s[i]$ 和 $s[n-1]-s[i]$，并更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Two Arrays to Record Monotonicity

> **Thinking**
>
> A cut after $i$ needs a strictly increasing left half and a strictly decreasing right half, minimizing the absolute difference of sums. $n\le 10^5$ forbids rechecking monotonicity at every cut.
>
> Prefix sums give the two sums. $f[i]$ is whether $[0,i]$ is strictly increasing and $g[i]$ whether $[i,n-1]$ is strictly decreasing; each array is filled in one scan.
>
> A cut is legal only when $f[i]$ and $g[i+1]$ both hold; update $|s[i]-(s[n-1]-s[i])|$. If none exist, return $-1$.

We use a prefix sum array $s$ to record the prefix sum of the array, where $s[i]$ represents the sum of the array $[0,..i]$. Then we use two boolean arrays $f$ and $g$ to record the monotonicity of prefixes and suffixes respectively, where $f[i]$ indicates whether the array $[0,..i]$ is strictly increasing, and $g[i]$ indicates whether the array $[i,..n-1]$ is strictly decreasing.

Finally, we traverse array positions $i$ where $0 \leq i < n-1$. If both $f[i]$ and $g[i+1]$ are true, then we can calculate the sums of $\textit{left}$ and $\textit{right}$, which are $s[i]$ and $s[n-1]-s[i]$ respectively, and update the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理前缀和 s 与前缀严格递增标记 f"]
    A --> B["从右向左预处理后缀严格递减标记 g"]
    B --> C["枚举切分点 i = 0 到 n - 2"]
    C --> D{"f[i] 为真且 g[i + 1] 为真?"}
    D -->|"是"| E["更新最小差 abs(s[i] - (s[n-1] - s[i]))"]
    D -->|"否"| F{"切分点枚举完毕?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["返回最小绝对差或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3698 Split Array With Minimum Difference.js](./3698%20Split%20Array%20With%20Minimum%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-with-minimum-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function splitArray(nums) {
    const n = nums.length;
    const s = Array(n);
    const f = Array(n).fill(true);
    const g = Array(n).fill(true);
    s[0] = nums[0];
    for(let i = 1; i < n; ++i){
        s[i] = s[i - 1] + nums[i];
        f[i] = f[i - 1];
        if (nums[i] <= nums[i - 1]) {
            f[i] = false;
        }
    }
    for(let i = n - 2; i >= 0; --i){
        g[i] = g[i + 1];
        if (nums[i] <= nums[i + 1]) {
            g[i] = false;
        }
    }
    const INF = Number.MAX_SAFE_INTEGER;
    let ans = INF;
    for(let i = 0; i < n - 1; ++i){
        if (f[i] && g[i + 1]) {
            const s1 = s[i];
            const s2 = s[n - 1] - s[i];
            ans = Math.min(ans, Math.abs(s1 - s2));
        }
    }
    return ans < INF ? ans : -1;
}
```

### Go

> 源码：[3698 Split Array With Minimum Difference.go](./3698%20Split%20Array%20With%20Minimum%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/split-array-with-minimum-difference/description/

func splitArray(nums []int) int64 {
	n := len(nums)
	s := make([]int64, n)
	f := make([]bool, n)
	g := make([]bool, n)
	for i := range f {
		f[i] = true
		g[i] = true
	}

	s[0] = int64(nums[0])
	for i := 1; i < n; i++ {
		s[i] = s[i-1] + int64(nums[i])
		f[i] = f[i-1]
		if nums[i] <= nums[i-1] {
			f[i] = false
		}
	}
	for i := n - 2; i >= 0; i-- {
		g[i] = g[i+1]
		if nums[i] <= nums[i+1] {
			g[i] = false
		}
	}

	const inf = int64(^uint64(0) >> 1)
	ans := inf
	for i := 0; i < n-1; i++ {
		if f[i] && g[i+1] {
			s1 := s[i]
			s2 := s[n-1] - s[i]
			ans = min(ans, abs(s1-s2))
		}
	}
	if ans < inf {
		return ans
	}
	return -1
}

func abs(x int64) int64 {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3698 Split Array With Minimum Difference.rs](./3698%20Split%20Array%20With%20Minimum%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-with-minimum-difference/description/

impl Solution {
    pub fn split_array(nums: Vec<i32>) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut prev_1 = 0_u64;
        let mut candidate = 0_u64;
        let mut iter = nums.iter().copied();

        let mut prev_2 = u64::from(loop {
            if let Some(num) = iter.next() {
                if (prev_1 as u32) < num {
                    prev_1 = u64::from(num);
                    candidate += prev_1;
                } else {
                    break num;
                }
            } else {
                return (candidate - prev_1).abs_diff(prev_1).cast_signed();
            }
        });

        candidate = candidate.wrapping_sub(prev_2);

        for num in iter {
            if num < prev_2 as u32 {
                prev_2 = u64::from(num);
                candidate = candidate.wrapping_sub(prev_2);
            } else {
                return -1;
            }
        }

        let mut result = candidate.cast_signed().unsigned_abs();

        if prev_1 != prev_2 {
            result = result.min(candidate.wrapping_sub(prev_1 * 2).cast_signed().unsigned_abs());
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3698](https://leetcode.cn/problems/split-array-with-minimum-difference/description/) · [LeetCode #3698](https://leetcode.com/problems/split-array-with-minimum-difference/description/)。
