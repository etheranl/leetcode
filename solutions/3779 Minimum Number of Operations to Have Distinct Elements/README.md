# [3779. 得到互不相同元素的最少操作次数 (Minimum Number of Operations to Have Distinct Elements)](https://leetcode.cn/problems/minimum-number-of-operations-to-have-distinct-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-have-distinct-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/description/) | 源码：[JavaScript](./3779%20Minimum%20Number%20of%20Operations%20to%20Have%20Distinct%20Elements.js) · [Go](./3779%20Minimum%20Number%20of%20Operations%20to%20Have%20Distinct%20Elements.go) · [Rust](./3779%20Minimum%20Number%20of%20Operations%20to%20Have%20Distinct%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>在一次操作中，你需要移除当前数组的 <strong>前三个元素</strong>。如果剩余元素少于三个，则移除 <strong>所有</strong> 剩余元素。</p>

<p>重复此操作，直到数组为空或不包含任何重复元素为止。</p>

<p>返回一个整数，表示所需的操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,8,3,6,5,8]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>在第一次操作中，我们移除前三个元素。剩余的元素 <code>[6, 5, 8]</code> 互不相同，因此停止。仅需要一次操作。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>经过一次操作后，数组变为空，满足停止条件。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,3,5,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>数组中的所有元素都是互不相同的，因此不需要任何操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 倒序遍历

> **思考**
>
> 每次删前三个，本质是从左边切掉若干长度为 $3$ 的块。从右往左看，第一次出现重复时，左边（含该位置）必须全部删掉，操作次数为 $\lfloor i/3\rfloor+1$。

我们可以倒序遍历数组 $\textit{nums}$，并使用哈希表 $st$ 记录已经遍历过的元素。当遍历到元素 $\textit{nums}[i]$ 时，如果 $\textit{nums}[i]$ 已经在哈希表 $st$ 中，那么说明我们需要移除 $\textit{nums}[0..i]$ 的所有元素，需要的操作次数为 $\left\lfloor \frac{i}{3} \right\rfloor + 1$。否则，我们将 $\textit{nums}[i]$ 加入哈希表 $st$ 中，并继续遍历下一个元素。

遍历结束后，如果没有找到重复的元素，那么数组中的元素已经互不相同，不需要进行任何操作，答案为 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Reverse Traversal

> **Thinking**
>
> Each operation drops the first three elements, i.e. we cut prefixes of length $3$. Scanning from the right, the first repeated value means everything at or before that index must go, which takes $\lfloor i/3\rfloor+1$ operations.

We can traverse the array $\textit{nums}$ in reverse order and use a hash table $st$ to record the elements we have already traversed. When we traverse to element $\textit{nums}[i]$, if $\textit{nums}[i]$ is already in the hash table $st$, it means we need to remove all elements in $\textit{nums}[0..i]$, and the number of operations required is $\left\lfloor \frac{i}{3} \right\rfloor + 1$. Otherwise, we add $\textit{nums}[i]$ to the hash table $st$ and continue to traverse the next element.

After the traversal is complete, if no duplicate elements are found, then all elements in the array are already distinct, no operations are needed, and the answer is $0$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化集合 st，从末尾 i = n-1 倒序遍历"]
    A --> B{"i ≥ 0?"}
    B -->|"是"| C{"nums[i] 已在集合 st 中?"}
    C -->|"是"| D(["必须删掉 0..i，返回 floor(i / 3) + 1"])
    C -->|"否"| E["将 nums[i] 加入 st，i 减 1"]
    E --> B
    B -->|"否"| Z(["全体元素本就互异，返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3779 Minimum Number of Operations to Have Distinct Elements.js](./3779%20Minimum%20Number%20of%20Operations%20to%20Have%20Distinct%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const st = new Set();
    for(let i = nums.length - 1; i >= 0; i--){
        if (st.has(nums[i])) {
            return Math.floor(i / 3) + 1;
        }
        st.add(nums[i]);
    }
    return 0;
}
```

### Go

> 源码：[3779 Minimum Number of Operations to Have Distinct Elements.go](./3779%20Minimum%20Number%20of%20Operations%20to%20Have%20Distinct%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/description/

func minOperations(nums []int) int {
	st := make(map[int]struct{})
	for i := len(nums) - 1; i >= 0; i-- {
		if _, ok := st[nums[i]]; ok {
			return i/3 + 1
		}
		st[nums[i]] = struct{}{}
	}
	return 0
}
```

### Rust

> 源码：[3779 Minimum Number of Operations to Have Distinct Elements.rs](./3779%20Minimum%20Number%20of%20Operations%20to%20Have%20Distinct%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut st = HashSet::new();
        for (i, &x) in nums.iter().enumerate().rev() {
            if !st.insert(x) {
                return (i / 3 + 1) as i32;
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3779](https://leetcode.cn/problems/minimum-number-of-operations-to-have-distinct-elements/description/) · [LeetCode #3779](https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/description/)。
