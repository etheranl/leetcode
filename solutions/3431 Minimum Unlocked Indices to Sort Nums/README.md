# [3431. 对数字排序的最小解锁下标 (Minimum Unlocked Indices to Sort Nums) 🔒](https://leetcode.cn/problems/minimum-unlocked-indices-to-sort-nums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-unlocked-indices-to-sort-nums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/description/) | 源码：[JavaScript](./3431%20Minimum%20Unlocked%20Indices%20to%20Sort%20Nums.js) · [Go](./3431%20Minimum%20Unlocked%20Indices%20to%20Sort%20Nums.go) · [Rust](./3431%20Minimum%20Unlocked%20Indices%20to%20Sort%20Nums.rs)

## 题目描述

<p>给定一个仅包含 1、2、3 的整数的数组&nbsp;<code>nums</code>，以及一个相同大小的&nbsp;<strong>二进制</strong>&nbsp;数组&nbsp;<code>locked</code>。</p>

<p>当满足&nbsp;<code>nums[i] - nums[i + 1] == 1</code> 且 <code>locked[i] == 0</code>时，则允许交换下标&nbsp;<code>i</code> 和 <code>i + 1</code> 处的元素；如果可以通过交换相邻元素将&nbsp;<code>nums</code>&nbsp;升序排序，我们认为 <code>nums</code> 是 <strong>可排序的。</strong></p>

<p>你可以进行若干次操作，每次操作可以将 <code>locked[i]</code> 设置为 <code>0</code>，从而解锁下标&nbsp;<code>i</code>。</p>

<p>返回使&nbsp;<code>nums</code>&nbsp;满足&nbsp;<strong>可排序的</strong> 所需 <strong>最小</strong>&nbsp;操作次数。如果不可能使&nbsp;<code>nums</code>&nbsp;<strong>可排序</strong>，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,2,3,2], locked = [1,0,1,1,0,1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>我们可以按如下交换来排序&nbsp;<code>nums</code>。</p>

<ul>
	<li>交换下标 1 和 2</li>
	<li>交换下标 4 和 5</li>
</ul>

<p>所以，不需要解锁任何下标。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,1,3,2,2], locked = [1,0,1,1,0,1,0]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>如果我们解锁下标 2 和 5，我们可以按如下交换来排序&nbsp;<code>nums</code>。</p>

<ul>
	<li>交换下标 1 和 2</li>
	<li>交换下标 2 和 3</li>
	<li>交换下标 4 和 5</li>
	<li>交换下标 5 和 6</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,1,2,3,2,1], locked = [0,0,0,0,0,0,0]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong></p>

<p>尽管所有下标都是解锁的，可以发现&nbsp;<code>nums</code>&nbsp;不可排序。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 3</code></li>
	<li><code>locked.length == nums.length</code></li>
	<li><code>0 &lt;= locked[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 数组只含 $1,2,3$，相邻交换还受 $\textit{locked}$ 限制。若把所有逆序都模拟出来， $n\le 10^5$ 无法承受。
>
> 能跨越的只有 $1$ 与 $2$、 $2$ 与 $3$。 $3$ 无法越过 $1$，故若某个 $3$ 出现在某个 $1$ 之前，无解。
>
> 需要解锁的位置，正是「最左的 $2$ 到最右的 $1$」以及「最左的 $3$ 到最右的 $2$」这两段里仍然上锁的下标。一遍扫描记下四个端点再计数即可。

根据题目描述，要使得 $\textit{nums}$ 变成可排序的数组，需要满足数字 $3$ 的位置在数字 $1$ 的位置之后。如果数字 $3$ 的位置在数字 $1$ 的位置之前，那么无论怎么交换，数字 $3$ 都无法到达数字 $1$ 的位置，因此无法使得 $\textit{nums}$ 变成可排序的数组。

我们分别用 $\textit{first2}$ 和 $\textit{first3}$ 表示数字 $2$ 和 $3$ 第一次出现的位置，用 $\textit{last1}$ 和 $\textit{last2}$ 表示数字 $1$ 和 $2$ 最后一次出现的位置。

那么当下标 $i$ 位于 $[\textit{first2}, \textit{last1})$ 或者 $[\textit{first3}, \textit{last2})]$ 时，对应的 $\textit{locked}[i]$ 必须为 $0$，否则我们需要一次操作。因此，我们只需要遍历数组 $\textit{locked}$，统计不满足条件的下标即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> The array contains only $1,2,3$, and adjacent swaps are gated by $\textit{locked}$. Simulating every inversion is impossible for $n\le 10^5$.
>
> Only $1$ with $2$ and $2$ with $3$ can pass. A $3$ can never pass a $1$, so a $3$ appearing before some $1$ is impossible.
>
> The indices that must be unlocked are the still-locked positions in $[\textit{first2},\textit{last1})$ and $[\textit{first3},\textit{last2})$. One scan records the four endpoints and counts them.

According to the problem description, to make $\textit{nums}$ a sortable array, the position of the number $3$ must be after the position of the number $1$. If the position of the number $3$ is before the position of the number $1$, no matter how we swap, the number $3$ cannot reach the position of the number $1$, so it is impossible to make $\textit{nums}$ a sortable array.

We use $\textit{first2}$ and $\textit{first3}$ to represent the first occurrence positions of the numbers $2$ and $3$, and $\textit{last1}$ and $\textit{last2}$ to represent the last occurrence positions of the numbers $1$ and $2$.

When the index $i$ is in the range $[\textit{first2}, \textit{last1})$ or $[\textit{first3}, \textit{last2})]$, the corresponding $\textit{locked}[i]$ must be $0$, otherwise, we need one operation. Therefore, we only need to traverse the array $\textit{locked}$ and count the indices that do not meet the condition.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 locked"]) --> A["扫描记录 first2、first3 与 last1、last2"]
    A --> B{"first3 小于 last1?"}
    B -->|"是"| C(["无法越过 1，返回 -1"])
    B -->|"否"| D["遍历下标 i"]
    D --> E{"i 在 [first2,last1] 或 [first3,last2] 且 locked[i]==1?"}
    E -->|"是"| F["解锁计数 ans 加一"]
    E -->|"否"| D
    F --> D
    D --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3431 Minimum Unlocked Indices to Sort Nums.js](./3431%20Minimum%20Unlocked%20Indices%20to%20Sort%20Nums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/description/
 */

function minUnlockedIndices(nums, locked) {
    const n = nums.length;
    let [first2, first3] = [
        n,
        n
    ];
    let [last1, last2] = [
        -1,
        -1
    ];
    for(let i = 0; i < n; i++){
        if (nums[i] === 1) {
            last1 = i;
        } else if (nums[i] === 2) {
            first2 = Math.min(first2, i);
            last2 = i;
        } else {
            first3 = Math.min(first3, i);
        }
    }
    if (first3 < last1) {
        return -1;
    }
    let ans = 0;
    for(let i = 0; i < n; i++){
        if (locked[i] === 1 && (first2 <= i && i < last1 || first3 <= i && i < last2)) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3431 Minimum Unlocked Indices to Sort Nums.go](./3431%20Minimum%20Unlocked%20Indices%20to%20Sort%20Nums.go)

```go
// @desc see:https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/description/

func minUnlockedIndices(nums []int, locked []int) (ans int) {
	n := len(nums)
	first2, first3 := n, n
	last1, last2 := -1, -1
	for i, x := range nums {
		if x == 1 {
			last1 = i
		} else if x == 2 {
			if i < first2 {
				first2 = i
			}
			last2 = i
		} else {
			if i < first3 {
				first3 = i
			}
		}
	}
	if first3 < last1 {
		return -1
	}
	for i, st := range locked {
		if st == 1 && ((first2 <= i && i < last1) || (first3 <= i && i < last2)) {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3431 Minimum Unlocked Indices to Sort Nums.rs](./3431%20Minimum%20Unlocked%20Indices%20to%20Sort%20Nums.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/description/

impl Solution {
    pub fn min_unlocked_indices(nums: Vec<i32>, locked: Vec<i32>) -> i32 {
        let n = nums.len() as isize;
        let (mut first2, mut first3) = (n, n);
        let (mut last1, mut last2) = (-1isize, -1isize);

        for (i, &x) in nums.iter().enumerate() {
            let idx = i as isize;
            if x == 1 {
                last1 = idx;
            } else if x == 2 {
                first2 = first2.min(idx);
                last2 = idx;
            } else {
                first3 = first3.min(idx);
            }
        }

        if first3 < last1 {
            return -1;
        }

        let mut ans = 0i32;
        for (i, &st) in locked.iter().enumerate() {
            let idx = i as isize;
            if st == 1 && ((first2 <= idx && idx < last1) || (first3 <= idx && idx < last2)) {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3431](https://leetcode.cn/problems/minimum-unlocked-indices-to-sort-nums/description/) · [LeetCode #3431](https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/description/)。
