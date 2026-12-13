# [1567. 乘积为正数的最长子数组长度 (Maximum Length of Subarray With Positive Product)](https://leetcode.cn/problems/maximum-length-of-subarray-with-positive-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-of-subarray-with-positive-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/description/) | 源码：[JavaScript](./1567%20Maximum%20Length%20of%20Subarray%20With%20Positive%20Product.js) · [Go](./1567%20Maximum%20Length%20of%20Subarray%20With%20Positive%20Product.go) · [Rust](./1567%20Maximum%20Length%20of%20Subarray%20With%20Positive%20Product.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>&nbsp;，请你求出乘积为正数的最长子数组的长度。</p>

<p>一个数组的子数组是由原数组中零个或者更多个连续数字组成的数组。</p>

<p>请你返回乘积为正数的最长子数组长度。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp; 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-2,-3,4]
<strong>输出：</strong>4
<strong>解释：</strong>数组本身乘积就是正数，值为 24 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,-2,-3,-4]
<strong>输出：</strong>3
<strong>解释：</strong>最长乘积为正数的子数组为 [1,-2,-3] ，乘积为 6 。
注意，我们不能把 0 也包括到子数组中，因为这样乘积为 0 ，不是正数。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,-2,-3,0,1]
<strong>输出：</strong>2
<strong>解释：</strong>乘积为正数的最长子数组是 [-1,-2] 或者 [-2,-3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10^5</code></li>
	<li><code>-10^9 &lt;= nums[i]&nbsp;&lt;= 10^9</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 求乘积为正的最长子数组。 $n\le 10^5$，枚举两端再求积会溢出且超时。零把数组切开，负号只改变符号，适合按结尾位置记录正、负两种长度。
>
> 令 $f[i]$、 $g[i]$ 分别为以 $i$ 结尾的最长正积、负积长度。正数延续原符号；负数把正负对调；零则两长度皆断。答案取所有 $f[i]$ 的最大者。

我们定义两个长度为 $n$ 的数组 $f$ 和 $g$，其中 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾的乘积为正数的最长子数组的长度，而 $g[i]$ 表示以 $\textit{nums}[i]$ 结尾的乘积为负数的最长子数组的长度。

初始时，如果 $\textit{nums}[0] > 0$，则 $f[0] = 1$，否则 $f[0] = 0$；如果 $\textit{nums}[0] < 0$，则 $g[0] = 1$，否则 $g[0] = 0$。我们初始化答案 $\textit{ans} = f[0]$。

接下来，我们从 $i = 1$ 开始遍历数组 $\textit{nums}$，对于每个 $i$，我们有以下几种情况：

- 如果 $\textit{nums}[i] > 0$，那么 $f[i]$ 可以由 $f[i - 1]$ 转移而来，即 $f[i] = f[i - 1] + 1$，而 $g[i]$ 的值取决于 $g[i - 1]$ 是否为 $0$，如果 $g[i - 1] = 0$，则 $g[i] = 0$，否则 $g[i] = g[i - 1] + 1$；
- 如果 $\textit{nums}[i] < 0$，那么 $f[i]$ 的值取决于 $g[i - 1]$ 是否为 $0$，如果 $g[i - 1] = 0$，则 $f[i] = 0$，否则 $f[i] = g[i - 1] + 1$，而 $g[i]$ 可以由 $f[i - 1]$ 转移而来，即 $g[i] = f[i - 1] + 1$。
- 然后，我们更新答案 $\textit{ans} = \max(\textit{ans}, f[i])$。

遍历结束后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Find the longest subarray whose product is positive. $n\le 10^5$, so checking every pair overflows and times out. Zeros split the array and a minus only flips the sign, so we may store, at each end, the longest positive and negative products.
>
> Let $f[i]$ and $g[i]$ be those two lengths ending at $i$. A positive value keeps the previous signs; a negative value swaps them; a zero breaks both. The answer is the maximum $f[i]$.

We define two arrays $f$ and $g$ of length $n$, where $f[i]$ represents the length of the longest subarray ending at $\textit{nums}[i]$ with a positive product, and $g[i]$ represents the length of the longest subarray ending at $\textit{nums}[i]$ with a negative product.

Initially, if $\textit{nums}[0] > 0$, then $f[0] = 1$, otherwise $f[0] = 0$; if $\textit{nums}[0] < 0$, then $g[0] = 1$, otherwise $g[0] = 0$. We initialize the answer $\textit{ans} = f[0]$.

Next, we iterate through the array $\textit{nums}$ starting from $i = 1$. For each $i$, we have the following cases:

- If $\textit{nums}[i] > 0$, then $f[i]$ can be transferred from $f[i - 1]$, i.e., $f[i] = f[i - 1] + 1$, and the value of $g[i]$ depends on whether $g[i - 1]$ is $0$. If $g[i - 1] = 0$, then $g[i] = 0$, otherwise $g[i] = g[i - 1] + 1$;
- If $\textit{nums}[i] < 0$, then the value of $f[i]$ depends on whether $g[i - 1]$ is $0$. If $g[i - 1] = 0$, then $f[i] = 0$, otherwise $f[i] = g[i - 1] + 1$, and $g[i]$ can be transferred from $f[i - 1]$, i.e., $g[i] = f[i - 1] + 1$.
- Then, we update the answer $\textit{ans} = \max(\textit{ans}, f[i])$.

After the iteration, we return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化正积长度 f[0]、负积长度 g[0] 与 ans"]
    A --> B["从 i = 1 遍历 nums[i]"]
    B --> C{"nums[i] 的符号?"}
    C -->|"大于 0"| D["f[i] 延续 f[i-1] + 1，g[i] 若非零则加 1"]
    C -->|"小于 0"| E["正负对调：f[i] 由 g[i-1] 转移，g[i] = f[i-1] + 1"]
    C -->|"等于 0"| F["乘积中断，f[i] = 0 且 g[i] = 0"]
    D --> G["用 f[i] 更新全局最大值 ans"]
    E --> G
    F --> G
    G -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1567 Maximum Length of Subarray With Positive Product.js](./1567%20Maximum%20Length%20of%20Subarray%20With%20Positive%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function getMaxLen(nums) {
    const n = nums.length;
    const f = Array(n).fill(0);
    const g = Array(n).fill(0);
    if (nums[0] > 0) {
        f[0] = 1;
    }
    if (nums[0] < 0) {
        g[0] = 1;
    }
    let ans = f[0];
    for(let i = 1; i < n; i++){
        if (nums[i] > 0) {
            f[i] = f[i - 1] + 1;
            g[i] = g[i - 1] > 0 ? g[i - 1] + 1 : 0;
        } else if (nums[i] < 0) {
            f[i] = g[i - 1] > 0 ? g[i - 1] + 1 : 0;
            g[i] = f[i - 1] + 1;
        }
        ans = Math.max(ans, f[i]);
    }
    return ans;
}
```

### Go

> 源码：[1567 Maximum Length of Subarray With Positive Product.go](./1567%20Maximum%20Length%20of%20Subarray%20With%20Positive%20Product.go)

```go
// @desc see:https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/description/

func getMaxLen(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	g := make([]int, n)
	if nums[0] > 0 {
		f[0] = 1
	}
	if nums[0] < 0 {
		g[0] = 1
	}
	ans := f[0]

	for i := 1; i < n; i++ {
		if nums[i] > 0 {
			f[i] = f[i-1] + 1
			if g[i-1] > 0 {
				g[i] = g[i-1] + 1
			} else {
				g[i] = 0
			}
		} else if nums[i] < 0 {
			if g[i-1] > 0 {
				f[i] = g[i-1] + 1
			} else {
				f[i] = 0
			}
			g[i] = f[i-1] + 1
		}
		ans = max(ans, f[i])
	}
	return ans
}
```

### Rust

> 源码：[1567 Maximum Length of Subarray With Positive Product.rs](./1567%20Maximum%20Length%20of%20Subarray%20With%20Positive%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/description/

impl Solution {
    pub fn get_max_len(nums: Vec<i32>) -> i32 {
        let mut result = 0_u32;
        let mut negative = 0;
        let mut positive = 0;

        for num in nums {
            if num == 0 {
                negative = 0;
                positive = 0;
            } else {
                let next_negative = if negative == 0 { 0 } else { negative + 1 };
                let next_positive = positive + 1;

                if num < 0 {
                    negative = next_positive;
                    positive = next_negative;
                } else {
                    negative = next_negative;
                    positive = next_positive;
                }

                result = result.max(positive);
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1567](https://leetcode.cn/problems/maximum-length-of-subarray-with-positive-product/description/) · [LeetCode #1567](https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/description/)。
