# [2176. 统计数组中相等且可以被整除的数对 (Count Equal and Divisible Pairs in an Array)](https://leetcode.cn/problems/count-equal-and-divisible-pairs-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-equal-and-divisible-pairs-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/description/) | 源码：[JavaScript](./2176%20Count%20Equal%20and%20Divisible%20Pairs%20in%20an%20Array.js) · [Go](./2176%20Count%20Equal%20and%20Divisible%20Pairs%20in%20an%20Array.go) · [Rust](./2176%20Count%20Equal%20and%20Divisible%20Pairs%20in%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，请你返回满足&nbsp;<code>0 &lt;= i &lt; j &lt; n</code>&nbsp;，<code>nums[i] == nums[j]</code> 且&nbsp;<code>(i * j)</code>&nbsp;能被&nbsp;<code>k</code>&nbsp;整除的数对&nbsp;<code>(i, j)</code>&nbsp;的&nbsp;<strong>数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,1,2,2,2,1,3], k = 2
<b>输出：</b>4
<strong>解释：</strong>
总共有 4 对数符合所有要求：
- nums[0] == nums[6] 且 0 * 6 == 0 ，能被 2 整除。
- nums[2] == nums[3] 且 2 * 3 == 6 ，能被 2 整除。
- nums[2] == nums[4] 且 2 * 4 == 8 ，能被 2 整除。
- nums[3] == nums[4] 且 3 * 4 == 12 ，能被 2 整除。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4], k = 1
<b>输出：</b>0
<b>解释：</b>由于数组中没有重复数值，所以没有数对 (i,j) 符合所有要求。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 统计 $i<j$、 $\textit{nums}[i]=\textit{nums}[j]$ 且 $i\cdot j$ 能被 $k$ 整除的对数。 $n\le 100$，二重枚举即可。
>
> 固定 $j$ 再扫前面的 $i$，同时检查值相等与乘积取模。
>
> 无需额外下标结构。

我们先在 $[0, n)$ 的范围内枚举下标 $j$，然后在 $[0, j)$ 的范围内枚举下标 $i$，统计满足 $\textit{nums}[i] = \textit{nums}[j]$ 且 $(i \times j) \bmod k = 0$ 的数对个数。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Count pairs $i<j$ with equal values and $i\cdot j$ divisible by $k$. $n\le 100$ allows a double loop.
>
> Fix $j$ and scan earlier $i$, testing equality and the modular product.
>
> No extra index structure is required.

We first enumerate the index $j$ in the range $[0, n)$, and then enumerate the index $i$ in the range $[0, j)$. We count the number of pairs that satisfy $\textit{nums}[i] = \textit{nums}[j]$ and $(i \times j) \bmod k = 0$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["初始化 ans = 0，外层枚举 j = 1 至 n - 1"]
    A --> B["内层枚举 i = 0 至 j - 1"]
    B --> C{"nums[i] = nums[j] 且 (i × j) mod k = 0?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| E["继续下一组下标对"]
    D --> E
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2176 Count Equal and Divisible Pairs in an Array.js](./2176%20Count%20Equal%20and%20Divisible%20Pairs%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countPairs(nums, k) {
    let ans = 0;
    for(let j = 1; j < nums.length; ++j){
        for(let i = 0; i < j; ++i){
            if (nums[i] === nums[j] && i * j % k === 0) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2176 Count Equal and Divisible Pairs in an Array.go](./2176%20Count%20Equal%20and%20Divisible%20Pairs%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/description/

func countPairs(nums []int, k int) (ans int) {
	for j, y := range nums {
		for i, x := range nums[:j] {
			if x == y && (i*j%k) == 0 {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2176 Count Equal and Divisible Pairs in an Array.rs](./2176%20Count%20Equal%20and%20Divisible%20Pairs%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/description/

impl Solution {
    pub fn count_pairs(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 0;
        for j in 1..nums.len() {
            for (i, &x) in nums[..j].iter().enumerate() {
                if x == nums[j] && (i * j) as i32 % k == 0 {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2176](https://leetcode.cn/problems/count-equal-and-divisible-pairs-in-an-array/description/) · [LeetCode #2176](https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/description/)。
