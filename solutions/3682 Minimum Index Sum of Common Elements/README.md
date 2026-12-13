# [3682. 公共元素的最小索引和 (Minimum Index Sum of Common Elements) 🔒](https://leetcode.cn/problems/minimum-index-sum-of-common-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-index-sum-of-common-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-index-sum-of-common-elements/description/) | 源码：[JavaScript](./3682%20Minimum%20Index%20Sum%20of%20Common%20Elements.js) · [Go](./3682%20Minimum%20Index%20Sum%20of%20Common%20Elements.go) · [Rust](./3682%20Minimum%20Index%20Sum%20of%20Common%20Elements.rs)

## 题目描述

<p>给定两个整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>，长度都为&nbsp;<code>n</code>。</p>

<p>如果&nbsp;<code>nums1[i] == nums2[j]</code>，我们定义下标对&nbsp;<code>(i, j)</code>&nbsp;是 <strong>好数对</strong>。</p>

<p>返回所有可能的好数对中 <code>i + j</code> 的最小索引和。如果不存在这样的数对，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [3,2,1], nums2 = [1,3,1]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums1</code> 和 <code>nums2</code> 之间的公共元素是 1 和 3。</li>
	<li>对于 3，<code>[i, j] = [0, 1]</code>，得到下标和是&nbsp;<code>i + j = 1</code>。</li>
	<li>对于 1，<code>[i, j] = [2, 0]</code>，得到下标和是&nbsp;<code>i + j = 2</code>。</li>
	<li>最小下标和是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [5,1,2], nums2 = [2,1,3]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums1</code> 和 <code>nums2</code> 之间的公共元素是 1 和 2。</li>
	<li>对于 1，<code>[i, j] = [1, 1]</code>，得到下标和是&nbsp;<code>i + j = 2</code>。</li>
	<li>对于 2，<code>[i, j] = [2, 0]</code>，得到下标和是&nbsp;<code>i + j = 2</code>。</li>
	<li>最小下标和是 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [6,4], nums2 = [7,8]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>nums1</code> 和 <code>nums2</code> 之间没有公共元素，输出为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length == nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 公共元素的最小下标和。若对 $\textit{nums1}$ 的每个值在 $\textit{nums2}$ 里扫描， $n\le 10^5$ 不可行。
>
> 哈希表记下 $\textit{nums2}$ 中每个值的首次下标，再扫 $\textit{nums1}$ 用 $i+d[x]$ 更新最小和。
>
> 只存首次出现，保证 $\textit{nums2}$ 一侧下标最小。无公共元素则返回 $-1$。

我们初始化一个变量 $\textit{ans}$ 为无穷大，表示当前的最小索引和，用一个哈希表 $d$ 来存储数组 $\textit{nums2}$ 中每个元素第一次出现的索引。

然后我们遍历数组 $\textit{nums1}$，对于每个元素 $\textit{nums1}[i]$，如果它在 $d$ 中存在，我们就计算它的索引和 $i + d[\textit{nums1}[i]]$，并更新 $\textit{ans}$。

最后如果 $\textit{ans}$ 仍然是无穷大，说明没有找到任何公共元素，返回 -1；否则返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Map

> **Thinking**
>
> We want the minimum index sum over shared values. Scanning $\textit{nums2}$ for every entry of $\textit{nums1}$ fails at $n\le 10^5$.
>
> Store the first index of each value in $\textit{nums2}$, then walk $\textit{nums1}$ and update with $i+d[x]$.
>
> Keeping only the first occurrence minimizes the $\textit{nums2}$ side. If nothing is shared, return $-1$.

We initialize a variable $\textit{ans}$ as infinity, representing the current minimum index sum, and use a hash map $d$ to store the first occurrence index of each element in array $\textit{nums2}$.

Then we iterate through array $\textit{nums1}$. For each element $\textit{nums1}[i]$, if it exists in $d$, we calculate the index sum $i + d[\textit{nums1}[i]]$ and update $\textit{ans}$.

Finally, if $\textit{ans}$ is still infinity, it means no common element was found, so we return -1; otherwise, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["遍历 nums2, 将首次出现下标存入哈希表 d"]
    A --> B["初始化最小索引和 ans = +∞"]
    B --> C["遍历 nums1 下标 i"]
    C --> D{"nums1[i] 存在于哈希表 d 中?"}
    D -->|"是"| E["更新 ans = min(ans, i + d[nums1[i]])"]
    D -->|"否"| F{"nums1 遍历结束?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["返回 ans (无公共元素返回 -1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3682 Minimum Index Sum of Common Elements.js](./3682%20Minimum%20Index%20Sum%20of%20Common%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-index-sum-of-common-elements/description/
 */

function minimumSum(nums1, nums2) {
    const n = nums1.length;
    const inf = 1 << 30;
    const d = new Map();
    for(let i = 0; i < n; i++){
        if (!d.has(nums2[i])) {
            d.set(nums2[i], i);
        }
    }
    let ans = inf;
    for(let i = 0; i < n; i++){
        if (d.has(nums1[i])) {
            ans = Math.min(ans, i + d.get(nums1[i]));
        }
    }
    return ans === inf ? -1 : ans;
}
```

### Go

> 源码：[3682 Minimum Index Sum of Common Elements.go](./3682%20Minimum%20Index%20Sum%20of%20Common%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-index-sum-of-common-elements/description/

func minimumSum(nums1 []int, nums2 []int) int {
	const inf = 1 << 30
	d := make(map[int]int)
	for i, x := range nums2 {
		if _, ok := d[x]; !ok {
			d[x] = i
		}
	}
	ans := inf
	for i, x := range nums1 {
		if j, ok := d[x]; ok {
            ans = min(ans, i + j)
		}
	}
	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3682 Minimum Index Sum of Common Elements.rs](./3682%20Minimum%20Index%20Sum%20of%20Common%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-index-sum-of-common-elements/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_sum(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut d: HashMap<i32, usize> = HashMap::new();
        for (i, &x) in nums2.iter().enumerate() {
            d.entry(x).or_insert(i);
        }
        let mut ans = usize::MAX;
        for (i, &x) in nums1.iter().enumerate() {
            if let Some(&j) = d.get(&x) {
                ans = ans.min(i + j);
            }
        }
        if ans == usize::MAX { -1 } else { ans as i32 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3682](https://leetcode.cn/problems/minimum-index-sum-of-common-elements/description/) · [LeetCode #3682](https://leetcode.com/problems/minimum-index-sum-of-common-elements/description/)。
