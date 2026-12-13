# [3318. 计算子数组的 x-sum I (Find X-Sum of All K-Long Subarrays I)](https://leetcode.cn/problems/find-x-sum-of-all-k-long-subarrays-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-x-sum-of-all-k-long-subarrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/) | 源码：[JavaScript](./3318%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20I.js) · [Go](./3318%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20I.go) · [Rust](./3318%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20I.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个整数组成的数组 <code>nums</code>，以及两个整数 <code>k</code> 和 <code>x</code>。</p>

<p>数组的 <strong>x-sum</strong> 计算按照以下步骤进行：</p>

<ul>
	<li>统计数组中所有元素的出现次数。</li>
	<li>仅保留出现频率最高的前 <code>x</code> 种元素。如果两种元素的出现次数相同，则数值<strong> 较大 </strong>的元素被认为出现次数更多。</li>
	<li>计算结果数组的和。</li>
</ul>

<p><strong>注意</strong>，如果数组中的不同元素少于 <code>x</code> 个，则其 <strong>x-sum</strong> 是数组的元素总和。</p>

<p>返回一个长度为 <code>n - k + 1</code> 的整数数组 <code>answer</code>，其中 <code>answer[i]</code> 是 <span data-keyword="subarray-nonempty">子数组</span> <code>nums[i..i + k - 1]</code> 的 <strong>x-sum</strong>。</p>

<p><strong>子数组</strong> 是数组内的一个连续<b> 非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,1,2,2,3,4,2,3], k = 6, x = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[6,10,12]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于子数组 <code>[1, 1, 2, 2, 3, 4]</code>，只保留元素 1 和 2。因此，<code>answer[0] = 1 + 1 + 2 + 2</code>。</li>
	<li>对于子数组 <code>[1, 2, 2, 3, 4, 2]</code>，只保留元素 2 和 4。因此，<code>answer[1] = 2 + 2 + 2 + 4</code>。注意 4 被保留是因为其数值大于出现其他出现次数相同的元素（3 和 1）。</li>
	<li>对于子数组 <code>[2, 2, 3, 4, 2, 3]</code>，只保留元素 2 和 3。因此，<code>answer[2] = 2 + 2 + 2 + 3 + 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,8,7,8,7,5], k = 2, x = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[11,15,15,15,12]</span></p>

<p><strong>解释：</strong></p>

<p>由于 <code>k == x</code>，<code>answer[i]</code> 等于子数组 <code>nums[i..i + k - 1]</code> 的总和。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>1 &lt;= x &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> $n \le 50$，每个窗口重算频率再取前 $x$ 也可；为与更大规模的 II 共用结构，这里用有序集合维护「当前 top-$x$」与其余元素。
>
> 窗口滑动时，频率变化会使同一数值在两个集合之间移动。先按旧频率删除、更新计数、再按新频率插入，才能保持集合有序。
>
> 变量 $s$ 同步 top-$x$ 的加权和，避免每次从集合重算。当 $|l| \ne x$ 时从另一侧补进或弹出，即可得到该窗口的 $x$-sum。

我们用一个哈希表 $\textit{cnt}$ 统计窗口中每个元素的出现次数，用一个有序集合 $l$ 存储窗口中出现次数最多的 $x$ 个元素，用另一个有序集合 $r$ 存储剩余的元素。

我们维护一个变量 $s$ 表示 $l$ 中元素的和。初始时，我们将前 $k$ 个元素加入到窗口中，并且更新有序集合 $l$ 和 $r$，并且计算 $s$ 的值。如果 $l$ 的大小小于 $x$，并且 $r$ 不为空，我们就循环将 $r$ 中的最大元素移动到 $l$ 中，直到 $l$ 的大小等于 $x$，过程中更新 $s$ 的值。如果 $l$ 的大小大于 $x$，我们就循环将 $l$ 中的最小元素移动到 $r$ 中，直到 $l$ 的大小等于 $x$，过程中更新 $s$ 的值。此时，我们就可以计算出当前窗口的 $x-\textit{sum}$，添加到答案数组中。然后我们将窗口的左边界元素移出，更新 $\textit{cnt}$，并且更新有序集合 $l$ 和 $r$，以及 $s$ 的值。继续遍历数组，直到遍历结束。

时间复杂度 $O(n \log k)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [3013. 将数组分成最小总代价的子数组 II](/solution/3000-3099/3013.Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II/README.md)

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set

> **Thinking**
>
> With $n \le 50$ we could rebuild frequencies in every window. To share the structure with part II, two ordered sets keep the current top-$x$ values and the rest.
>
> A frequency change moves a value between the sets. We delete the old pair, update the count, then insert the new pair so order stays correct.
>
> $s$ tracks the weighted sum of the top-$x$ set. Whenever $|l| \ne x$ we pull from or push to the other set, which yields that window's $x$-sum.

We use a hash table $\textit{cnt}$ to count the occurrences of each element in the window, an ordered set $l$ to store the $x$ elements with the highest occurrences in the window, and another ordered set $r$ to store the remaining elements.

We maintain a variable $s$ to represent the sum of the elements in $l$. Initially, we add the first $k$ elements to the window, update the ordered sets $l$ and $r$, and calculate the value of $s$. If the size of $l$ is less than $x$ and $r$ is not empty, we repeatedly move the largest element from $r$ to $l$ until the size of $l$ equals $x$, updating the value of $s$ in the process. If the size of $l$ is greater than $x$, we repeatedly move the smallest element from $l$ to $r$ until the size of $l$ equals $x$, updating the value of $s$ in the process. At this point, we can calculate the current window's $x-\textit{sum}$ and add it to the answer array. Then we remove the left boundary element of the window, update $\textit{cnt}$, and update the ordered sets $l$ and $r$, as well as the value of $s$. Continue traversing the array until the traversal is complete.

The time complexity is $O(n \log k)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [3013. Divide an Array Into Subarrays With Minimum Cost II](/solution/3000-3099/3013.Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k, x"]) --> A["滑动窗口截取所有长度为 k 的子数组"]
    A --> B["哈希表 cnt 统计窗口内各数值出现频次"]
    B --> C["按频次降序、数值降序排序，或维护有序集合 top-x"]
    C --> D["累加前 x 个元素的 数值 * 频次 得当前窗口 x-sum"]
    D --> E{"还有下一个窗口?"}
    E -->|"是"| A
    E -->|"否"| Z(["返回所有窗口 x-sum 数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3318 Find X-Sum of All K-Long Subarrays I.js](./3318%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function(nums, k, x) {
  const n = nums.length;
  const result = [];

  for (let i = 0; i <= n - k; i++) {
    const subarray = nums.slice(i, i + k);
    result.push(helper(subarray));
  }

  return result;

  function helper(subarray) {
    const frequency = new Map();

    for (const num of subarray) {
      frequency.set(num, (frequency.get(num) || 0) + 1);
    }

    const elements = Array.from(frequency.entries());
    elements.sort((a, b) => {
      if (a[1] !== b[1]) return b[1] - a[1];
      return b[0] - a[0];
    });

    const topX = elements.slice(0, x);
    let sum = 0;

    for (const [value, count] of topX) {
      sum += value * count;
    }

    return sum;
  }
};
```

### Go

> 源码：[3318 Find X-Sum of All K-Long Subarrays I.go](./3318%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/

import "sort"

func findXSum(nums []int, k int, x int) []int {
	n := len(nums)
	result := make([]int, 0, n-k+1)

	type pair struct {
		val, cnt int
	}

	helper := func(sub []int) int {
		freq := make(map[int]int)
		for _, num := range sub {
			freq[num]++
		}
		elements := make([]pair, 0, len(freq))
		for val, cnt := range freq {
			elements = append(elements, pair{val, cnt})
		}
		sort.Slice(elements, func(i, j int) bool {
			if elements[i].cnt != elements[j].cnt {
				return elements[i].cnt > elements[j].cnt
			}
			return elements[i].val > elements[j].val
		})
		limit := min(x, len(elements))
		sum := 0
		for i := 0; i < limit; i++ {
			sum += elements[i].val * elements[i].cnt
		}
		return sum
	}

	for i := 0; i <= n-k; i++ {
		result = append(result, helper(nums[i:i+k]))
	}
	return result
}
```

### Rust

> 源码：[3318 Find X-Sum of All K-Long Subarrays I.rs](./3318%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_x_sum(nums: Vec<i32>, k: i32, x: i32) -> Vec<i32> {
        let k = k as usize;
        let x = x as usize;
        nums.windows(k)
            .map(|sub| {
                let mut freq: HashMap<i32, i32> = HashMap::new();
                for &v in sub {
                    *freq.entry(v).or_insert(0) += 1;
                }
                let mut elems: Vec<(i32, i32)> = freq.into_iter().map(|(v, c)| (c, v)).collect();
                elems.sort_unstable_by(|a, b| b.cmp(a));
                elems.into_iter().take(x).map(|(c, v)| c * v).sum()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3318](https://leetcode.cn/problems/find-x-sum-of-all-k-long-subarrays-i/description/) · [LeetCode #3318](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/)。
