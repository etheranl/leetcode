# [565. 数组嵌套 (Array Nesting)](https://leetcode.cn/problems/array-nesting/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/array-nesting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-nesting/description/) | 源码：[JavaScript](./565%20Array%20Nesting.js) · [Go](./565%20Array%20Nesting.go) · [Rust](./565%20Array%20Nesting.rs)

## 题目描述

<p>索引从<code>0</code>开始长度为<code>N</code>的数组<code>A</code>，包含<code>0</code>到<code>N - 1</code>的所有整数。找到最大的集合<code>S</code>并返回其大小，其中 <code>S[i] = {A[i], A[A[i]], A[A[A[i]]], ... }</code>且遵守以下的规则。</p>

<p>假设选择索引为<code>i</code>的元素<code>A[i]</code>为<code>S</code>的第一个元素，<code>S</code>的下一个元素应该是<code>A[A[i]]</code>，之后是<code>A[A[A[i]]]...</code> 以此类推，不断添加直到<code>S</code>出现重复的元素。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> A = [5,4,0,3,1,6,2]
<strong>输出:</strong> 4
<strong>解释:</strong> 
A[0] = 5, A[1] = 4, A[2] = 0, A[3] = 3, A[4] = 1, A[5] = 6, A[6] = 2.

其中一种最长的 S[K]:
S[0] = {A[0], A[5], A[6], A[2]} = {5, 6, 2, 0}
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; nums.length</code></li>
	<li><code>A</code>中不含有重复的元素。</li>
</ul>

## 解题思路（中文）

### 方法一：图

> **思考**
>
> $A[i]$ 指向 $A[A[i]]$，形成若干互不相交的环。套的长度就是环长。从每个下标走环即可，但同一环不要重复走。
>
> 访问数组标记走过的下标；从尚未访问的起点沿指针走一圈并计数。环不相交，因此每个下标至多访问一次，最长环即答案。

嵌套数组最终一定会形成一个环，在枚举 $\textit{nums}[i]$ 的过程中，可以用 $\textit{vis}$ 数组剪枝，避免重复枚举同一个环。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $A[i]$ points to $A[A[i]]$, partitioning the array into disjoint cycles. A nest is a cycle. Walking from every index would revisit the same cycle.
>
> A visited array marks seen indices; start a walk only from an unseen index and count the cycle. Disjointness visits each index once. The longest cycle is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入索引排列 nums"]) --> A["初始化 best = 0"]
    A --> B["遍历起点 i = 0..n-1"]
    B --> C{"nums[i] 等于 -1?"}
    C -->|"是"| B
    C -->|"否"| D["沿 j = nums[j] 走环, 置 -1 标记并计数 length"]
    D --> E["best = max(best, length)"]
    E --> B
    B --> Z(["返回最长环长度 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[565 Array Nesting.js](./565%20Array%20Nesting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-nesting/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var arrayNesting = function (nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let length = 0;
    for (let j = i; nums[j] !== -1;) {
      const next = nums[j];
      nums[j] = -1;
      j = next;
      length++;
    }
    best = Math.max(best, length);
  }
  return best;
};
```

### Go

> 源码：[565 Array Nesting.go](./565%20Array%20Nesting.go)

```go
// @desc see:https://leetcode.com/problems/array-nesting/description/

func arrayNesting(nums []int) int {
	n := len(nums)
	vis := make([]bool, n)
	ans := 0
	for i := 0; i < n; i++ {
		if vis[i] {
			continue
		}
		cur, m := nums[i], 1
		vis[cur] = true
		for nums[cur] != nums[i] {
			cur = nums[cur]
			m++
			vis[cur] = true
		}
		if m > ans {
			ans = m
		}
	}
	return ans
}
```

### Rust

> 源码：[565 Array Nesting.rs](./565%20Array%20Nesting.rs)

```rust
// @desc see:https://leetcode.com/problems/array-nesting/description/

use std::mem;

impl Solution {
    pub fn array_nesting(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut nums = nums;

        for i in 0..nums.len() {
            if nums[i] != -1 {
                let mut current = i;
                let mut count = 1;

                loop {
                    let next = mem::replace(&mut nums[current], -1) as _;

                    if next == i {
                        break;
                    }

                    current = next;
                    count += 1;
                }

                result = result.max(count);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #565](https://leetcode.cn/problems/array-nesting/description/) · [LeetCode #565](https://leetcode.com/problems/array-nesting/description/)。
