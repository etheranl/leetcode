# [3852. 不同频率的最小数对 (Smallest Pair With Different Frequencies)](https://leetcode.cn/problems/smallest-pair-with-different-frequencies/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-pair-with-different-frequencies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-pair-with-different-frequencies/description/) | 源码：[JavaScript](./3852%20Smallest%20Pair%20With%20Different%20Frequencies.js) · [Go](./3852%20Smallest%20Pair%20With%20Different%20Frequencies.go) · [Rust](./3852%20Smallest%20Pair%20With%20Different%20Frequencies.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>从 <code>nums</code> 中找出两个 <strong>互不相同</strong> 的值 <code>x</code> 和 <code>y</code>，使得：</p>

<ul>
	<li><code>x &lt; y</code></li>
	<li><code>x</code> 和 <code>y</code> 在 <code>nums</code> 中的频率不同。</li>
</ul>

<p>在所有满足条件的数对中：</p>

<ul>
	<li>选择 <code>x</code> 的值尽可能小的数对。</li>
	<li>如果存在多个 <code>x</code> 相同的数对，选择 <code>y</code> 的值尽可能小的那个。</li>
</ul>

<p>返回一个整数数组 <code>[x, y]</code>。如果不存在有效的数对，返回 <code>[-1, -1]</code>。</p>

<p>一个值 <code>x</code> 的 <strong>频率</strong> 是指它在数组中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,3]</span></p>

<p><strong>解释：</strong></p>

<p>最小的值是 1，频率为 2。比 1 大且频率与 1 不同的最小值是 3，其频率为 1。因此，答案是 <code>[1, 3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1]</span></p>

<p><strong>解释：</strong></p>

<p>两个值的频率相同，因此不存在有效的数对。返回 <code>[-1, -1]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1]</span></p>

<p><strong>解释：</strong></p>

<p>数组中只有一个值，因此不存在有效的数对。返回 <code>[-1, -1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 找 $x<y$ 且频次不同的数对，先最小 $x$ 再最小 $y$。值域与长度均 $\le 100$。
>
> $x$ 必须是数组中的最小值，因为还要求 $x$ 尽量小。
>
> 统计频次后取最小键为 $x$，再在其余键中找频次不同且值最小的 $y$。
>
> 若无则 $[-1,-1]$。

我们用一个哈希表 $\textit{cnt}$ 来统计每个值在数组中的频率。然后我们找到最小的值 $x$，以及比 $x$ 大且频率与 $x$ 不同的最小值 $y$。如果不存在这样的 $y$，则返回 $[-1, -1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We want $x<y$ with different frequencies, minimizing $x$ then $y$. Both length and values are at most $100$.
>
> The smallest array value must be $x$, because $x$ is minimized first.
>
> Count frequencies, take the smallest key as $x$, then among other keys pick the smallest $y$ with a different count.
>
> If none exists, return $[-1,-1]$.

We use a hash table $\textit{cnt}$ to count the frequency of each value in the array. Then we find the smallest value $x$, and the smallest value $y$ that is greater than $x$ and has a different frequency from $x$. If no such $y$ exists, return $[-1, -1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["哈希表 cnt 统计频次并记录全局最小值 x"]
    A --> B["遍历 cnt 中所有不等于 x 的键 y"]
    B --> C{"存在 cnt[y] ≠ cnt[x]?"}
    C -->|"是"| D["取满足条件的最小 y 更新 minY"]
    C -->|"否"| E["保持 minY 为无穷大"]
    D --> F{"找到合法 minY?"}
    E --> F
    F -->|"是"| G(["返回 [x, minY]"])
    F -->|"否"| Z(["返回 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3852 Smallest Pair With Different Frequencies.js](./3852%20Smallest%20Pair%20With%20Different%20Frequencies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-pair-with-different-frequencies/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function minDistinctFreqPair(nums) {
    const inf = Number.MAX_SAFE_INTEGER;
    const cnt = new Map();
    let x = inf;
    for (const v of nums){
        cnt.set(v, (cnt.get(v) ?? 0) + 1);
        x = Math.min(x, v);
    }
    let minY = inf;
    for (const [y] of cnt){
        if (y < minY && cnt.get(x) !== cnt.get(y)) {
            minY = y;
        }
    }
    return minY === inf ? [
        -1,
        -1
    ] : [
        x,
        minY
    ];
}
```

### Go

> 源码：[3852 Smallest Pair With Different Frequencies.go](./3852%20Smallest%20Pair%20With%20Different%20Frequencies.go)

```go
// @desc see:https://leetcode.com/problems/smallest-pair-with-different-frequencies/description/

func minDistinctFreqPair(nums []int) []int {
	const inf = math.MaxInt
	cnt := make(map[int]int)

	for _, v := range nums {
		cnt[v]++
	}

	x := slices.Min(nums)

	minY := inf
	for y := range cnt {
		if y < minY && cnt[x] != cnt[y] {
			minY = y
		}
	}

	if minY == inf {
		return []int{-1, -1}
	}
	return []int{x, minY}
}
```

### Rust

> 源码：[3852 Smallest Pair With Different Frequencies.rs](./3852%20Smallest%20Pair%20With%20Different%20Frequencies.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-pair-with-different-frequencies/description/

impl Solution {
    pub fn min_distinct_freq_pair(nums: Vec<i32>) -> Vec<i32> {
        let mut counts = [0_u32; 100];

        for num in nums {
            counts[num.cast_unsigned() as usize - 1] += 1;
        }

        let mut iter = (1..).zip(&counts).filter(|&(_, &count)| count != 0);

        iter.next()
            .and_then(|(x, &x_frequency)| {
                iter.find_map(|(y, &y_frequency)| (x_frequency != y_frequency).then_some([x, y]))
            })
            .unwrap_or([-1, -1])
            .into()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3852](https://leetcode.cn/problems/smallest-pair-with-different-frequencies/description/) · [LeetCode #3852](https://leetcode.com/problems/smallest-pair-with-different-frequencies/description/)。
