# [4107. 统计有效后缀排序的数量 I (Count Valid Suffix Sorts I)](https://leetcode.cn/problems/count-valid-suffix-sorts-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-suffix-sorts-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-suffix-sorts-i/description/) | 源码：[JavaScript](./4107%20Count%20Valid%20Suffix%20Sorts%20I.js) · [Go](./4107%20Count%20Valid%20Suffix%20Sorts%20I.go) · [Rust](./4107%20Count%20Valid%20Suffix%20Sorts%20I.rs)

## 题目描述

<p>给你两个长度均为 <code>n</code> 的整数数组 <code>nums</code> 和 <code>target</code>。</p>

<p>对于每个下标 <code>i</code>，考虑将原数组的<strong>&nbsp;后缀</strong> <code>nums[i..n - 1]</code> 按<strong>&nbsp;非递增顺序</strong>&nbsp;排序。</p>

<p>返回使排序后的数组等于 <code>target</code> 的下标 <code>i</code> 的数量。</p>

<p>数组的&nbsp;<strong>后缀&nbsp;</strong>是从任意下标开始并延伸至数组末尾的 <span data-keyword="subarray-nonempty">子数组<span>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], target = [3,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>i = 0</code>：排序后的数组为 <code>[3, 2, 1]</code>，等于 <code>target</code>。</li>
	<li><code>i = 1</code>：排序后的数组为 <code>[1, 3, 2]</code>。</li>
	<li><code>i = 2</code>：排序后的数组为 <code>[1, 2, 3]</code>。</li>
</ul>

<p>只有 <code>i = 0</code> 符合要求，因此答案为 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,5,6,4,6], target = [1,5,6,6,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>i = 2</code> 或 <code>i = 3</code>，排序后都会得到 <code>[1, 5, 6, 6, 4]</code>。其他下标均无法得到 <code>target</code>。因此，答案为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,6,8], target = [8,6,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>分别对从下标 0、1 和 2 开始的后缀排序，会依次得到 <code>[8, 7, 6]</code>、<code>[7, 8, 6]</code> 和 <code>[7, 6, 8]</code>。它们均不等于 <code>target</code>，因此答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length == target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>5</sup></code>​​​​​​​​​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n$ 达到 $10^5$，对每个起点把后缀排序后再与 $\textit{target}$ 比较，复杂度是 $O(n^2\log n)$，无法通过。
>
> 排序只重排后缀，前缀 $\textit{nums}[0..i)$ 原样留下，整个数组的多重集也不变。起点一旦越过第一处不同的位置，那个位置就留在未排序的前缀里。
>
> 非递增排序的后缀内部不能出现上升。 $\textit{target}$ 里最靠右的一处 $\textit{target}[k-1]<\textit{target}[k]$，把合法起点限制在 $k$ 及其右侧。
>
> 前缀逐位相等时，后缀的多重集随之相等；这段 $\textit{target}$ 若已经非递增，它就是该多重集唯一的非递增排列。于是用哈希表核对两个数组的计数，再统计右端上升位置到第一处不同位置之间的下标个数。

对后缀做非递增排序不会改变整个数组的多重集，也不会改动前缀 $\textit{nums}[0..i)$。我们用哈希表 $\textit{diff}$ 比较 $\textit{nums}$ 与 $\textit{target}$ 的元素计数： $\textit{nums}$ 中每个值加一， $\textit{target}$ 中每个值减一。减到负数说明两者多重集不同，直接返回 $0$。

令 $\textit{maxI}$ 为从左到右第一处 $\textit{nums}[i]\neq\textit{target}[i]$ 的下标；两数组完全相同时 $\textit{maxI}=n-1$。起点大于 $\textit{maxI}$ 时，这处不同落在未排序的前缀中，排序结果不可能等于 $\textit{target}$。

令 $\textit{minI}$ 为 $\textit{target}$ 最靠右的严格上升位置。从右向左寻找最大的 $i>0$，使 $\textit{target}[i-1]<\textit{target}[i]$；若不存在这样的 $i$，则 $\textit{minI}=0$。起点小于 $\textit{minI}$ 时， $\textit{target}[i..n)$ 内部仍有上升，不可能是非递增排序的结果。

两个数组的多重集相同，且 $\textit{nums}[0..i)$ 与 $\textit{target}[0..i)$ 逐位相等时，后缀的多重集也相同。此时 $\textit{target}[i..n)$ 非递增，就等于将 $\textit{nums}[i..n)$ 按非递增顺序排序。因此每个 $i\in[\textit{minI},\textit{maxI}]$ 都合法，答案为 $\max(\textit{maxI}-\textit{minI}+1,0)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> $n$ reaches $10^5$. Sorting a suffix for every start and comparing it with $\textit{target}$ is $O(n^2\log n)$, which is too slow.
>
> Sorting only rearranges the suffix. The prefix $\textit{nums}[0..i)$ stays in place, and the multiset of the whole array never changes. Once the start passes the first position where the two arrays differ, that position remains in the unsorted prefix.
>
> A suffix sorted in non-increasing order cannot contain an ascent. The rightmost place where $\textit{target}[k-1]<\textit{target}[k]$ forces every valid start to be at least $k$.
>
> When the prefix matches element by element, the suffix multisets match as well. If that piece of $\textit{target}$ is already non-increasing, it is the unique non-increasing arrangement of its multiset. A hash table checks the two counts, and the answer is the number of indices from that rightmost ascent through the first mismatch.

Sorting a suffix into non-increasing order does not change the multiset of the whole array, and it leaves the prefix $\textit{nums}[0..i)$ untouched. We compare the counts of $\textit{nums}$ and $\textit{target}$ with a hash table $\textit{diff}$: increment each value in $\textit{nums}$, then decrement each value in $\textit{target}$. A negative count means the multisets differ, so return $0$.

Let $\textit{maxI}$ be the first index where $\textit{nums}[i]\neq\textit{target}[i]$. If the two arrays are identical, $\textit{maxI}=n-1$. A start greater than $\textit{maxI}$ leaves that mismatch inside the unsorted prefix, so the result cannot equal $\textit{target}$.

Let $\textit{minI}$ be the rightmost strict ascent in $\textit{target}$. Scan from right to left for the largest $i>0$ such that $\textit{target}[i-1]<\textit{target}[i]$. If no such $i$ exists, $\textit{minI}=0$. A start smaller than $\textit{minI}$ leaves an ascent inside $\textit{target}[i..n)$, which cannot be the result of a non-increasing sort.

When the two arrays have the same multiset and $\textit{nums}[0..i)$ equals $\textit{target}[0..i)$ element by element, the suffix multisets are equal too. $\textit{target}[i..n)$ is then non-increasing, so it is exactly $\textit{nums}[i..n)$ sorted in non-increasing order. Every $i\in[\textit{minI},\textit{maxI}]$ is valid, and the answer is $\max(\textit{maxI}-\textit{minI}+1,0)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["用哈希表 diff 校验两数组多重集是否完全一致"]
    A --> B{"多重集不一致?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["找最长公共前缀长度并定位 target 最右上升位 k"]
    D --> E["计算合法后缀排序起始区间交集大小"]
    E --> Z(["返回有效方案数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4107 Count Valid Suffix Sorts I.js](./4107%20Count%20Valid%20Suffix%20Sorts%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
function countSuffix(nums, target) {
    const diff = new Map();
    for (const x of nums){
        diff.set(x, (diff.get(x) ?? 0) + 1);
    }
    for (const x of target){
        const cnt = (diff.get(x) ?? 0) - 1;
        diff.set(x, cnt);
        if (cnt < 0) {
            return 0;
        }
    }
    const n = nums.length;
    let maxI = n - 1;
    for(let i = 0; i < n; i++){
        if (nums[i] !== target[i]) {
            maxI = i;
            break;
        }
    }
    let minI = 0;
    for(let i = n - 1; i > 0; i--){
        if (target[i - 1] < target[i]) {
            minI = i;
            break;
        }
    }
    return Math.max(maxI - minI + 1, 0);
}
```

### Go

> 源码：[4107 Count Valid Suffix Sorts I.go](./4107%20Count%20Valid%20Suffix%20Sorts%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-i/description/

func countSuffix(nums []int, target []int) int {
	diff := map[int]int{}
	for _, x := range nums {
		diff[x]++
	}
	for _, x := range target {
		diff[x]--
		if diff[x] < 0 {
			return 0
		}
	}

	n := len(nums)
	maxI := n - 1
	for i, x := range nums {
		if x != target[i] {
			maxI = i
			break
		}
	}

	minI := 0
	for i := n - 1; i > 0; i-- {
		if target[i-1] < target[i] {
			minI = i
			break
		}
	}

	return max(maxI-minI+1, 0)
}
```

### Rust

> 源码：[4107 Count Valid Suffix Sorts I.rs](./4107%20Count%20Valid%20Suffix%20Sorts%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_suffix(nums: Vec<i32>, target: Vec<i32>) -> i32 {
        if nums.len() != target.len() {
            return 0;
        }
        let mut diff: HashMap<i32, i32> = HashMap::new();
        for &x in &nums {
            *diff.entry(x).or_insert(0) += 1;
        }
        for &x in &target {
            let e = diff.entry(x).or_insert(0);
            *e -= 1;
            if *e < 0 {
                return 0;
            }
        }

        let n = nums.len();
        let mut max_i = n as i32 - 1;
        for (i, (&x, &y)) in nums.iter().zip(target.iter()).enumerate() {
            if x != y {
                max_i = i as i32;
                break;
            }
        }

        let mut min_i = 0i32;
        for i in (1..n).rev() {
            if target[i - 1] < target[i] {
                min_i = i as i32;
                break;
            }
        }

        (max_i - min_i + 1).max(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4107](https://leetcode.cn/problems/count-valid-suffix-sorts-i/description/) · [LeetCode #4107](https://leetcode.com/problems/count-valid-suffix-sorts-i/description/)。
