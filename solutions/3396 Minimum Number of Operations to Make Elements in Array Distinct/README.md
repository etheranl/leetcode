# [3396. 使数组元素互不相同所需的最少操作次数 (Minimum Number of Operations to Make Elements in Array Distinct)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/) | 源码：[JavaScript](./3396%20Minimum%20Number%20of%20Operations%20to%20Make%20Elements%20in%20Array%20Distinct.js) · [Go](./3396%20Minimum%20Number%20of%20Operations%20to%20Make%20Elements%20in%20Array%20Distinct.go) · [Rust](./3396%20Minimum%20Number%20of%20Operations%20to%20Make%20Elements%20in%20Array%20Distinct.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，你需要确保数组中的元素&nbsp;<strong>互不相同&nbsp;</strong>。为此，你可以执行以下操作任意次：</p>

<ul>
	<li>从数组的开头移除 3 个元素。如果数组中元素少于 3 个，则移除所有剩余元素。</li>
</ul>

<p><strong>注意：</strong>空数组也视作为数组元素互不相同。返回使数组元素互不相同所需的&nbsp;<strong>最少操作次数&nbsp;</strong>。<!-- notionvc: 210ee4f2-90af-4cdf-8dbc-96d1fa8f67c7 --></p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,2,3,3,5,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一次操作：移除前 3 个元素，数组变为 <code>[4, 2, 3, 3, 5, 7]</code>。</li>
	<li>第二次操作：再次移除前 3 个元素，数组变为 <code>[3, 5, 7]</code>，此时数组中的元素互不相同。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,5,6,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一次操作：移除前 3 个元素，数组变为 <code>[4, 4]</code>。</li>
	<li>第二次操作：移除所有剩余元素，数组变为空。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,7,8,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数组中的元素已经互不相同，因此不需要进行任何操作，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 倒序遍历

> **思考**
>
> 每次删掉最前面 $3$ 个元素，直到剩余部分互不相同。 $n \le 100$，倒序找「最长的无重复后缀」。
>
> 从右往左把元素放入集合，一旦遇到重复，下标 $0..i$ 都必须删掉，操作次数为 $\lfloor i/3 \rfloor+1$。
>
> 若一直无重复，则一次都不必做。

我们可以倒序遍历数组 $\textit{nums}$，并使用哈希表 $s$ 记录已经遍历过的元素。当遍历到元素 $\textit{nums}[i]$ 时，如果 $\textit{nums}[i]$ 已经在哈希表 $s$ 中，那么说明我们需要移除 $\textit{nums}[0..i]$ 的所有元素，需要的操作次数为 $\left\lfloor \frac{i}{3} \right\rfloor + 1$。否则，我们将 $\textit{nums}[i]$ 加入哈希表 $s$ 中，并继续遍历下一个元素。

遍历结束后，如果没有找到重复的元素，那么数组中的元素已经互不相同，不需要进行任何操作，答案为 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Reverse Traversal

> **Thinking**
>
> Each operation drops the first three elements until the remainder is unique. With $n \le 100$ we find the longest duplicate-free suffix from the right.
>
> Insert values into a set while walking left. The first duplicate means indices $0..i$ must go, which takes $\lfloor i/3 \rfloor+1$ operations.
>
> If the whole array stays unique, the answer is $0$.

We can traverse the array $\textit{nums}$ in reverse order and use a hash table $s$ to record the elements that have already been traversed. When we encounter an element $\textit{nums}[i]$, if $\textit{nums}[i]$ is already in the hash table $s$, it means we need to remove all elements from $\textit{nums}[0..i]$. The number of operations required is $\left\lfloor \frac{i}{3} \right\rfloor + 1$. Otherwise, we add $\textit{nums}[i]$ to the hash table $s$ and continue to the next element.

After traversing, if no duplicate elements are found, the elements in the array are already distinct, and no operations are needed, so the answer is $0$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化空哈希集合 s"]
    A --> B["从下标 n-1 倒序遍历到 0"]
    B --> C{"nums[i] 已存在于 s 中?"}
    C -->|"是"| D(["返回删掉前缀次数 ceil((i + 1) / 3)"])
    C -->|"否"| E["将 nums[i] 加入集合 s"]
    E --> B
    B --> Z(["全无重复返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3396 Minimum Number of Operations to Make Elements in Array Distinct.js](./3396%20Minimum%20Number%20of%20Operations%20to%20Make%20Elements%20in%20Array%20Distinct.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    const s = new Set();
    for(let i = nums.length - 1; ~i; --i){
        if (s.has(nums[i])) {
            return Math.ceil((i + 1) / 3);
        }
        s.add(nums[i]);
    }
    return 0;
}
```

### Go

> 源码：[3396 Minimum Number of Operations to Make Elements in Array Distinct.go](./3396%20Minimum%20Number%20of%20Operations%20to%20Make%20Elements%20in%20Array%20Distinct.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/

func minimumOperations(nums []int) int {
	s := map[int]bool{}
	for i := len(nums) - 1; i >= 0; i-- {
		if s[nums[i]] {
			return i/3 + 1
		}
		s[nums[i]] = true
	}
	return 0
}
```

### Rust

> 源码：[3396 Minimum Number of Operations to Make Elements in Array Distinct.rs](./3396%20Minimum%20Number%20of%20Operations%20to%20Make%20Elements%20in%20Array%20Distinct.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/

use std::collections::HashSet;

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        let mut s = HashSet::new();
        for i in (0..nums.len()).rev() {
            if !s.insert(nums[i]) {
                return (i / 3) as i32 + 1;
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3396](https://leetcode.cn/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/) · [LeetCode #3396](https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/)。
