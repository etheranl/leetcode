# [2598. 执行操作后的最大 MEX (Smallest Missing Non-negative Integer After Operations)](https://leetcode.cn/problems/smallest-missing-non-negative-integer-after-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-missing-non-negative-integer-after-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/description/) | 源码：[JavaScript](./2598%20Smallest%20Missing%20Non-negative%20Integer%20After%20Operations.js) · [Go](./2598%20Smallest%20Missing%20Non-negative%20Integer%20After%20Operations.go) · [Rust](./2598%20Smallest%20Missing%20Non-negative%20Integer%20After%20Operations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个整数 <code>value</code> 。</p>

<p>在一步操作中，你可以对 <code>nums</code> 中的任一元素加上或减去 <code>value</code> 。</p>

<ul>
	<li>例如，如果 <code>nums = [1,2,3]</code> 且 <code>value = 2</code> ，你可以选择 <code>nums[0]</code> 减去 <code>value</code> ，得到 <code>nums = [-1,2,3]</code> 。</li>
</ul>

<p>数组的 MEX (minimum excluded) 是指其中数组中缺失的最小非负整数。</p>

<ul>
	<li>例如，<code>[-1,2,3]</code> 的 MEX 是 <code>0</code> ，而 <code>[1,0,3]</code> 的 MEX 是 <code>2</code> 。</li>
</ul>

<p>返回在执行上述操作 <strong>任意次</strong> 后，<code>nums</code><em> </em>的最大 MEX <em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,-10,7,13,6,8], value = 5
<strong>输出：</strong>4
<strong>解释：</strong>执行下述操作可以得到这一结果：
- nums[1] 加上 value 两次，nums = [1,<em><strong>0</strong></em>,7,13,6,8]
- nums[2] 减去 value 一次，nums = [1,0,<em><strong>2</strong></em>,13,6,8]
- nums[3] 减去 value 两次，nums = [1,0,2,<em><strong>3</strong></em>,6,8]
nums 的 MEX 是 4 。可以证明 4 是可以取到的最大 MEX 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,-10,7,13,6,8], value = 7
<strong>输出：</strong>2
<strong>解释：</strong>执行下述操作可以得到这一结果：
- nums[2] 减去 value 一次，nums = [1,-10,<em><strong>0</strong></em>,13,6,8]
nums 的 MEX 是 2 。可以证明 2 是可以取到的最大 MEX 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, value &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 每个数可加减任意次 $\textit{value}$，即可以变成与它同余的任意整数。求操作后能达到的最小 $\textit{mex}$。
>
> 同余类 $r$ 能提供 $r,r+\textit{value},r+2\textit{value},\ldots$。从 $0$ 起依次需要余数 $0,1,\ldots$，某余数用尽时该整数即为 $\textit{mex}$。统计各余数个数后线性扫描即可。

我们用哈希表 $\textit{cnt}$ 统计数组中每个数对 $\textit{value}$ 取模后的余数的个数。

然后从 $0$ 开始遍历，对于当前遍历到的数 $i$，如果 $\textit{cnt}[i \bmod \textit{value}]$ 为 $0$，说明数组中不存在一个数对 $\textit{value}$ 取模后的余数为 $i$，那么 $i$ 就是数组的 MEX，直接返回即可。否则，将 $\textit{cnt}[i \bmod \textit{value}]$ 减 $1$，继续遍历。

时间复杂度 $O(n)$，空间复杂度 $O(\textit{value})$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Adding or subtracting $\textit{value}$ any number of times replaces a number by any integer in its residue class. We want the smallest $\textit{mex}$ after these operations.
>
> Residue $r$ can supply $r,r+\textit{value},r+2\textit{value},\ldots$. From $0$ upward we consume those residues in order; the first exhausted residue is the $\textit{mex}$. Count residues and scan.

We use a hash table $\textit{cnt}$ to count the number of remainders when each number in the array is modulo $\textit{value}$.

Then we traverse starting from $0$. For the current number $i$ being traversed, if $\textit{cnt}[i \bmod \textit{value}]$ is $0$, it means there is no number in the array whose remainder when modulo $\textit{value}$ is $i$, so $i$ is the MEX of the array, and we can return it directly. Otherwise, we decrement $\textit{cnt}[i \bmod \textit{value}]$ by $1$ and continue traversing.

The time complexity is $O(n)$, and the space complexity is $O(\textit{value})$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 value"]) --> A["初始化长度为 value 的余数计数表 cnt"]
    A --> B["统计各元素同余频次 cnt[(x % value + value) % value]"]
    B --> C["从 i = 0 开始递增枚举非负整数"]
    C --> D{"cnt[i % value] 等于 0?"}
    D -->|"是"| Z(["返回最大 MEX 值 i"])
    D -->|"否"| E["消耗一个余数 cnt[i % value] -= 1"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2598 Smallest Missing Non-negative Integer After Operations.js](./2598%20Smallest%20Missing%20Non-negative%20Integer%20After%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} value
 * @return {number}
 */
var findSmallestInteger = function (nums, value) {
    const cnt = Array(value).fill(0);
    for (const x of nums) {
        ++cnt[((x % value) + value) % value];
    }
    for (let i = 0; ; ++i) {
        if (cnt[i % value]-- === 0) {
            return i;
        }
    }
};
```

### Go

> 源码：[2598 Smallest Missing Non-negative Integer After Operations.go](./2598%20Smallest%20Missing%20Non-negative%20Integer%20After%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/description/

func findSmallestInteger(nums []int, value int) int {
	cnt := make([]int, value)
	for _, x := range nums {
		cnt[(x%value+value)%value]++
	}
	for i := 0; ; i++ {
		if cnt[i%value] == 0 {
			return i
		}
		cnt[i%value]--
	}
}
```

### Rust

> 源码：[2598 Smallest Missing Non-negative Integer After Operations.rs](./2598%20Smallest%20Missing%20Non-negative%20Integer%20After%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/description/

impl Solution {
    pub fn find_smallest_integer(nums: Vec<i32>, value: i32) -> i32 {
        let mut cnt = vec![0; value as usize];
        for &x in &nums {
            let idx = ((x % value + value) % value) as usize;
            cnt[idx] += 1;
        }

        let mut i = 0;
        loop {
            let idx = (i % value) as usize;
            if cnt[idx] == 0 {
                return i;
            }
            cnt[idx] -= 1;
            i += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2598](https://leetcode.cn/problems/smallest-missing-non-negative-integer-after-operations/description/) · [LeetCode #2598](https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/description/)。
