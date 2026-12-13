# [330. 按要求补齐数组 (Patching Array)](https://leetcode.cn/problems/patching-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/patching-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/patching-array/description/) | 源码：[JavaScript](./330%20Patching%20Array.js) · [Go](./330%20Patching%20Array.go) · [Rust](./330%20Patching%20Array.rs)

## 题目描述

<p>给定一个已排序的正整数数组 <code>nums</code>&nbsp;<em>，</em>和一个正整数&nbsp;<code>n</code><em> 。</em>从&nbsp;<code>[1, n]</code>&nbsp;区间内选取任意个数字补充到&nbsp;nums&nbsp;中，使得&nbsp;<code>[1, n]</code>&nbsp;区间内的任何数字都可以用&nbsp;nums&nbsp;中某几个数字的和来表示。</p>

<p>请返回 <em>满足上述要求的最少需要补充的数字个数</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入: </strong>nums = <code>[1,3]</code>, n = <code>6</code>
<strong>输出: </strong>1 
<strong>解释:</strong>
根据 nums&nbsp;里现有的组合&nbsp;<code>[1], [3], [1,3]</code>，可以得出&nbsp;<code>1, 3, 4</code>。
现在如果我们将&nbsp;<code>2</code>&nbsp;添加到&nbsp;nums 中，&nbsp;组合变为: <code>[1], [2], [3], [1,3], [2,3], [1,2,3]</code>。
其和可以表示数字&nbsp;<code>1, 2, 3, 4, 5, 6</code>，能够覆盖&nbsp;<code>[1, 6]</code>&nbsp;区间里所有的数。
所以我们最少需要添加一个数字。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>nums = <code>[1,5,10]</code>, n = <code>20</code>
<strong>输出:</strong> 2
<strong>解释: </strong>我们需要添加&nbsp;<code>[2,4]</code>。
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入: </strong>nums = <code>[1,2,2]</code>, n = <code>5</code>
<strong>输出:</strong> 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code>&nbsp;按 <strong>升序排列</strong></li>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 已有升序数组，可插入若干正整数，使 $[1,n]$ 均可被子集和表示。若对每个缺口暴力搜索插入值，状态过多。
>
> 设当前已覆盖 $[1,x)$。若下一项 $\textit{nums}[i]\le x$，则并入后覆盖扩到 $[1,x+\textit{nums}[i])$；否则贪心插入 $x$ 本身，覆盖翻倍。插入更小的数覆盖更窄，因此每次补当前缺口最优。直到 $x>n$。

我们假设数字 $x$ 是最小的不能表示的正整数，那么 $[1,..x-1]$ 的这些数都是可以表示的。为了能表示数字 $x$，我们需要添加一个小于等于 $x$ 的数：

- 如果添加的数等于 $x$，由于 $[1,..x-1]$ 的数都可以表示，添加 $x$ 后，区间 $[1,..2x-1]$ 内的数都可以表示，最小的不能表示的正整数变成了 $2x$。
- 如果添加的数小于 $x$，不妨设为 $x'$，由于 $[1,..x-1]$ 的数都可以表示，添加 $x'$ 后，区间 $[1,..x+x'-1]$ 内的数都可以表示，最小的不能表示的正整数变成了 $x+x' \lt 2x$。

因此，我们应该贪心地添加数字 $x$，这样可以覆盖的区间更大。

我们用一个变量 $x$ 记录当前不能表示的最小正整数，初始化为 $1$，此时 $[1,..x-1]$ 是空的，表示当前没有任何数可以被覆盖；用一个变量 $i$ 记录当前遍历到的数组下标。

循环进行以下操作：

- 如果 $i$ 在数组范围内且 $\textit{nums}[i] \le x$，说明当前数字可以被覆盖，因此将 $x$ 的值加上 $\textit{nums}[i]$，并将 $i$ 的值加 $1$。
- 否则，说明 $x$ 没有被覆盖，因此需要在数组中补充一个数 $x$，然后 $x$ 更新为 $2x$。
- 重复上述操作，直到 $x$ 的值大于 $n$。

最终答案即为补充的数的数量。

时间复杂度 $O(m + \log n)$，空间复杂度 $O(1)$。其中 $m$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Given a sorted array, insert as few positives as needed so every integer in $[1,n]$ is a subset sum. Searching every gap is too large.
>
> Suppose $[1,x)$ is already covered. If the next $\textit{nums}[i]\le x$, merge it and extend to $[1,x+\textit{nums}[i])$; otherwise insert $x$ itself and double the range. A smaller insert covers less, so filling the current gap is optimal. Stop when $x>n$.

Let's assume that the number $x$ is the smallest positive integer that cannot be represented. Then all the numbers in $[1,..x-1]$ can be represented. In order to represent the number $x$, we need to add a number that is less than or equal to $x$:

- If the added number equals $x$, since all numbers in $[1,..x-1]$ can be represented, after adding $x$, all numbers in the range $[1,..2x-1]$ can be represented, and the smallest positive integer that cannot be represented becomes $2x$.
- If the added number is less than $x$, let's assume it's $x'$, since all numbers in $[1,..x-1]$ can be represented, after adding $x'$, all numbers in the range $[1,..x+x'-1]$ can be represented, and the smallest positive integer that cannot be represented becomes $x+x' \lt 2x$.

Therefore, we should greedily add the number $x$ to cover a larger range.

We use a variable $x$ to record the current smallest positive integer that cannot be represented, initialized to $1$. At this time, $[1,..x-1]$ is empty, indicating that no number can be covered; we use a variable $i$ to record the current index of the array being traversed.

We perform the following operations in a loop:

- If $i$ is within the range of the array and $\textit{nums}[i] \le x$, it means that the current number can be covered, so we add the value of $\textit{nums}[i]$ to $x$, and increment $i$ by $1$.
- Otherwise, it means that $x$ is not covered, so we need to supplement a number $x$ in the array, and then update $x$ to $2x$.
- Repeat the above operations until the value of $x$ is greater than $n$.

The final answer is the number of supplemented numbers.

The time complexity is $O(m + \log n)$, and the space complexity is $O(1)$, where $m$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组 nums 与上限 n"]) --> A["设已覆盖范围 [1, reach), 初始 reach = 1, patches = 0"]
    A --> B{"reach ≤ n?"}
    B -->|"否"| Z(["返回最少补充数 patches"])
    B -->|"是"| C{"i 小于 len 且 nums[i] ≤ reach?"}
    C -->|"是"| D["直接吸收当前数: reach += nums[i++]"]
    C -->|"否"| E["贪心补入 reach: reach *= 2, patches++"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[330 Patching Array.js](./330%20Patching%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/patching-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number}
 */
var minPatches = function (nums, n) {
  let reach = 1, i = 0, patches = 0;
  while (reach <= n) {
    if (i < nums.length && nums[i] <= reach) reach += nums[i++];
    else {
      reach += reach;
      patches++;
    }
  }
  return patches;
};
```

### Go

> 源码：[330 Patching Array.go](./330%20Patching%20Array.go)

```go
// @desc see:https://leetcode.com/problems/patching-array/description/

func minPatches(nums []int, n int) (ans int) {
	x := 1
	for i := 0; x <= n; {
		if i < len(nums) && nums[i] <= x {
			x += nums[i]
			i++
		} else {
			ans++
			x <<= 1
		}
	}
	return
}
```

### Rust

> 源码：[330 Patching Array.rs](./330%20Patching%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/patching-array/description/

impl Solution {
    pub fn min_patches(nums: Vec<i32>, n: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut result = 0;
        let mut max = 1;
        let mut iter = nums.into_iter();

        while max <= n {
            if let Some(num) = iter.next().map(i32::cast_unsigned) {
                while num > max {
                    max *= 2;
                    result += 1;

                    if max > n {
                        return result;
                    }
                }

                max += num;
            } else {
                loop {
                    max *= 2;
                    result += 1;

                    if max > n {
                        return result;
                    }
                }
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
- 题目来源：[力扣中文 #330](https://leetcode.cn/problems/patching-array/description/) · [LeetCode #330](https://leetcode.com/problems/patching-array/description/)。
