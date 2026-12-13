# [41. 缺失的第一个正数 (First Missing Positive)](https://leetcode.cn/problems/first-missing-positive/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/first-missing-positive/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-missing-positive/description/) | 源码：[JavaScript](./41%20First%20Missing%20Positive.js) · [Go](./41%20First%20Missing%20Positive.go) · [Rust](./41%20First%20Missing%20Positive.rs)

## 题目描述

<p>给你一个未排序的整数数组 <code>nums</code> ，请你找出其中没有出现的最小的正整数。</p>
请你实现时间复杂度为 <code>O(n)</code> 并且只使用常数级别额外空间的解决方案。

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,0]
<strong>输出：</strong>3
<strong>解释：</strong>范围 [1,2] 中的数字都在数组中。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,-1,1]
<strong>输出：</strong>2
<strong>解释：</strong>1 在数组中，但 2 没有。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,8,9,11,12]
<strong>输出：</strong>1
<strong>解释：</strong>最小的正数 1 没有出现。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：原地交换

> **思考**
>
> 题目要求 $O(n)$ 时间且只用常数额外空间。若用哈希集合记下出现过的数，再从 $1$ 起逐个查询缺失值，时间满足，但额外空间为 $O(n)$， $n \le 10^5$，无法满足空间约束。
>
> 真正需要记录的是 $[1, n]$ 中哪些值出现过：缺失的最小正整数一定落在 $[1, n+1]$，超出该范围的数可以忽略。数组下标本身即可充当这张出现表。
>
> 因此，当 $x \in [1, n]$ 时，将 $x$ 交换到下标 $x-1$。原地交换把原数组当作哈希，再线性扫描即可找到第一个空洞。

我们假设数组 $\textit{nums}$ 长度为 $n$，那么最小的正整数一定在 $[1, .., n + 1]$ 之间。我们可以遍历数组，将数组中的每个数 $x$ 交换到它应该在的位置上，即 $x$ 应该在的位置为 $x - 1$。如果 $x$ 不在 $[1, n + 1]$ 之间，那么我们就不用管它。

遍历结束后，我们再遍历数组，如果 $i+1$ 不等于 $\textit{nums}[i]$，那么 $i+1$ 就是我们要找的最小的正整数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: In-place Swap

> **Thinking**
>
> The first idea is a hash set of seen numbers, then probe $1, 2, 3, \ldots$. Correct and $O(n)$ time, but $O(n)$ extra space. The problem asks for $O(n)$ time and constant extra space; $n \le 10^5$ makes the set fail the space bound.
>
> The bottleneck is recording whether $1..n$ appear with extra memory. The missing positive must lie in $[1, n+1]$, so we only care about $1..n$ — the array indices themselves can be that table.
>
> Swap value $x$ to index $x-1$ when $x \in [1, n]$. In-place swap turns the array into a hash; one more scan finds the first hole.

We assume the length of the array $\textit{nums}$ is $n$, then the smallest positive integer must be in the range $[1, .., n + 1]$. We can traverse the array and swap each number $x$ to its correct position, that is, the position $x - 1$. If $x$ is not in the range $[1, n + 1]$, then we can ignore it.

After the traversal, we traverse the array again. If $i+1$ is not equal to $\textit{nums}[i]$, then $i+1$ is the smallest positive integer we are looking for.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums (长度 n)"]) --> A["遍历下标 i = 0..n-1"]
    A --> B{"nums[i] 在 [1, n] 且未归位?"}
    B -->|"是"| C["交换 nums[i] 与目标槽位 nums[nums[i]-1]"]
    C --> B
    B -->|"否"| A
    A -->|"置换结束"| D["扫描找首个 nums[i] ≠ i + 1"]
    D --> Z(["返回 i + 1, 全匹配则返回 n + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[41 First Missing Positive.js](./41%20First%20Missing%20Positive.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-missing-positive/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var firstMissingPositive = function (nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  }
  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;
  return n + 1;
};
```

### Go

> 源码：[41 First Missing Positive.go](./41%20First%20Missing%20Positive.go)

```go
// @desc see:https://leetcode.com/problems/first-missing-positive/description/

func firstMissingPositive(nums []int) int {
	n := len(nums)
	for i := range nums {
		for 0 < nums[i] && nums[i] <= n && nums[i] != nums[nums[i]-1] {
			nums[i], nums[nums[i]-1] = nums[nums[i]-1], nums[i]
		}
	}
	for i, x := range nums {
		if x != i+1 {
			return i + 1
		}
	}
	return n + 1
}
```

### Rust

> 源码：[41 First Missing Positive.rs](./41%20First%20Missing%20Positive.rs)

```rust
// @desc see:https://leetcode.com/problems/first-missing-positive/description/

impl Solution {
    pub fn first_missing_positive(mut nums: Vec<i32>) -> i32 {
        let n = nums.len();
        for i in 0..n {
            while nums[i] > 0 && nums[i] <= n as i32 && nums[i] != nums[nums[i] as usize - 1] {
                let j = nums[i] as usize - 1;
                nums.swap(i, j);
            }
        }
        for i in 0..n {
            if nums[i] != (i + 1) as i32 {
                return (i + 1) as i32;
            }
        }
        return (n + 1) as i32;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #41](https://leetcode.cn/problems/first-missing-positive/description/) · [LeetCode #41](https://leetcode.com/problems/first-missing-positive/description/)。
