# [2057. 值相等的最小索引 (Smallest Index With Equal Value)](https://leetcode.cn/problems/smallest-index-with-equal-value/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-index-with-equal-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-index-with-equal-value/description/) | 源码：[JavaScript](./2057%20Smallest%20Index%20With%20Equal%20Value.js) · [Go](./2057%20Smallest%20Index%20With%20Equal%20Value.go) · [Rust](./2057%20Smallest%20Index%20With%20Equal%20Value.rs)

## 题目描述

<p>给你一个下标从 0 开始的整数数组 <code>nums</code> ，返回 <code>nums</code> 中满足<em> </em><code>i mod 10 == nums[i]</code><em> </em>的最小下标 <code>i</code> ；如果不存在这样的下标，返回<em> </em><code>-1</code><em> </em>。</p>

<p><code>x mod y</code> 表示 <code>x</code> 除以 <code>y</code> 的 <strong>余数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,2]
<strong>输出：</strong>0
<strong>解释：</strong>
i=0: 0 mod 10 = 0 == nums[0].
i=1: 1 mod 10 = 1 == nums[1].
i=2: 2 mod 10 = 2 == nums[2].
所有下标都满足 i mod 10 == nums[i] ，所以返回最小下标 0
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [4,3,2,1]
<strong>输出：</strong>2
<strong>解释：</strong>
i=0: 0 mod 10 = 0 != nums[0].
i=1: 1 mod 10 = 1 != nums[1].
i=2: 2 mod 10 = 2 == nums[2].
i=3: 3 mod 10 = 3 != nums[3].
2 唯一一个满足 i mod 10 == nums[i] 的下标
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,5,6,7,8,9,0]
<strong>输出：</strong>-1
<strong>解释：</strong>不存在满足 i mod 10 == nums[i] 的下标
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>nums = [2,1,3,5,2]
<strong>输出：</strong>1
<strong>解释：</strong>1 是唯一一个满足 i mod 10 == nums[i] 的下标
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> $n \le 100$，从左到右找最小 $i$ 满足 $i \bmod 10 = \textit{nums}[i]$。不存在则 $-1$。
>
> 一次遍历即可，无需预处理。

我们直接遍历数组，对于每个下标 $i$，我们判断是否满足 $i \bmod 10 = \textit{nums}[i]$，如果满足则返回当前下标 $i$。

如果遍历完数组都没有找到满足条件的下标，则返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> With $n \le 100$, find the least $i$ such that $i \bmod 10 = \textit{nums}[i]$, or $-1$.
>
> A single left-to-right scan is enough.

We directly traverse the array. For each index $i$, we check if it satisfies $i \bmod 10 = \textit{nums}[i]$. If it does, we return the current index $i$.

If we traverse the entire array and do not find a satisfying index, we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从 i = 0 开始顺序遍历下标"]
    A --> B{"i mod 10 == nums[i]?"}
    B -->|"是"| C(["立即返回最小索引 i"])
    B -->|"否"| D{"是否到达数组末尾?"}
    D -->|"否"| A
    D -->|"是"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2057 Smallest Index With Equal Value.js](./2057%20Smallest%20Index%20With%20Equal%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-index-with-equal-value/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function smallestEqual(nums) {
    for(let i = 0; i < nums.length; ++i){
        if (i % 10 === nums[i]) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[2057 Smallest Index With Equal Value.go](./2057%20Smallest%20Index%20With%20Equal%20Value.go)

```go
// @desc see:https://leetcode.com/problems/smallest-index-with-equal-value/description/

func smallestEqual(nums []int) int {
	for i, x := range nums {
		if i%10 == x {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[2057 Smallest Index With Equal Value.rs](./2057%20Smallest%20Index%20With%20Equal%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-index-with-equal-value/description/

impl Solution {
    pub fn smallest_equal(nums: Vec<i32>) -> i32 {
        for (i, &x) in nums.iter().enumerate() {
            if i % 10 == x as usize {
                return i as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2057](https://leetcode.cn/problems/smallest-index-with-equal-value/description/) · [LeetCode #2057](https://leetcode.com/problems/smallest-index-with-equal-value/description/)。
