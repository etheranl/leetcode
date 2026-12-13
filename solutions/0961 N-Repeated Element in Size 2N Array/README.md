# [961. 在长度 2N 的数组中找出重复 N 次的元素 (N-Repeated Element in Size 2N Array)](https://leetcode.cn/problems/n-repeated-element-in-size-2n-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`抽屉原理`
>
> [力扣中文题面](https://leetcode.cn/problems/n-repeated-element-in-size-2n-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/) | 源码：[JavaScript](./961%20N-Repeated%20Element%20in%20Size%202N%20Array.js) · [Go](./961%20N-Repeated%20Element%20in%20Size%202N%20Array.go) · [Rust](./961%20N-Repeated%20Element%20in%20Size%202N%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，该数组具有以下属性：</p>

<div class="original__bRMd">
<div>
<ul>
	<li><code>nums.length == 2 * n</code>.</li>
	<li><code>nums</code> 包含 <code>n + 1</code> 个 <strong>不同的</strong> 元素，其中 <code>n</code> 个值在数组中出现 <strong>恰好一次</strong>。</li>
	<li><code>nums</code> 中恰有一个元素重复 <code>n</code> 次</li>
</ul>

<p>找出并返回重复了 <code>n</code><em> </em>次的那个元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,3]
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,2,5,3,2]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,1,5,2,5,3,5,4]
<strong>输出：</strong>5
</pre>
</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5000</code></li>
	<li><code>nums.length == 2 * n</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code> 由 <code>n + 1</code> 个<strong> 不同的</strong> 元素组成，且其中一个元素恰好重复 <code>n</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 长度为 $2n$ 的数组中恰有一个元素出现 $n$ 次，其余各一次。第一次碰到已见过的值即为答案，用集合记录即可。

由于数组 $\textit{nums}$ 一共有 $2n$ 个元素，其中有 $n + 1$ 个不同的元素，且有一个元素重复了 $n$ 次，说明数组中的其余 $n$ 个元素都是不同的。

因此，我们只需要遍历数组 $\textit{nums}$，用哈希表 $s$ 记录遍历过的元素。当遍历到某个元素 $x$ 时，如果 $x$ 在哈希表 $s$ 中已经存在，说明 $x$ 是重复的元素，直接返回 $x$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> An array of length $2n$ has one value repeated $n$ times and $n$ unique others. The first value already in a set is the answer.

Since the array $\textit{nums}$ has a total of $2n$ elements, with $n + 1$ distinct elements, and one element repeated $n$ times, this means the remaining $n$ elements in the array are all distinct.

Therefore, we only need to iterate through the array $\textit{nums}$ and use a hash table $s$ to record the elements we've encountered. When we encounter an element $x$, if $x$ already exists in the hash table $s$, it means $x$ is the repeated element, and we can directly return $x$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 2N 数组 nums"]) --> A["初始化空集合 seen"]
    A --> B["遍历元素 x"]
    B --> C{"x 已存在于 seen?"}
    C -->|"是"| D(["直接返回重复元素 x"])
    C -->|"否"| E["将 x 加入 seen"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[961 N-Repeated Element in Size 2N Array.js](./961%20N-Repeated%20Element%20in%20Size%202N%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var repeatedNTimes = function (nums) {
    const s = new Set();
    for (const x of nums) {
        if (s.has(x)) {
            return x;
        }
        s.add(x);
    }
};
```

### Go

> 源码：[961 N-Repeated Element in Size 2N Array.go](./961%20N-Repeated%20Element%20in%20Size%202N%20Array.go)

```go
// @desc see:https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/

func repeatedNTimes(nums []int) int {
	s := map[int]bool{}
	for i := 0; ; i++ {
		if s[nums[i]] {
			return nums[i]
		}
		s[nums[i]] = true
	}
}
```

### Rust

> 源码：[961 N-Repeated Element in Size 2N Array.rs](./961%20N-Repeated%20Element%20in%20Size%202N%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/

impl Solution {
    pub fn repeated_n_times(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied().enumerate();

        loop {
            let (i, num) = iter.next().unwrap();

            for &prev in &nums[i.saturating_sub(3)..i] {
                if num == prev {
                    return num;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #961](https://leetcode.cn/problems/n-repeated-element-in-size-2n-array/description/) · [LeetCode #961](https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/)。
