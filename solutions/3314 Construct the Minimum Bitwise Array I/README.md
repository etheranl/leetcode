# [3314. 构造最小位运算数组 I (Construct the Minimum Bitwise Array I)](https://leetcode.cn/problems/construct-the-minimum-bitwise-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-the-minimum-bitwise-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/description/) | 源码：[JavaScript](./3314%20Construct%20the%20Minimum%20Bitwise%20Array%20I.js) · [Go](./3314%20Construct%20the%20Minimum%20Bitwise%20Array%20I.go) · [Rust](./3314%20Construct%20the%20Minimum%20Bitwise%20Array%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的 <span data-keyword="prime-number">质数</span> 数组&nbsp;<code>nums</code>&nbsp;。你的任务是返回一个长度为 <code>n</code>&nbsp;的数组 <code>ans</code>&nbsp;，对于每个下标 <code>i</code>&nbsp;，以下<strong>&nbsp;条件</strong>&nbsp;均成立：</p>

<ul>
	<li><code>ans[i] OR (ans[i] + 1) == nums[i]</code></li>
</ul>

<p>除此以外，你需要 <strong>最小化</strong>&nbsp;结果数组里每一个&nbsp;<code>ans[i]</code>&nbsp;。</p>

<p>如果没法找到符合 <strong>条件</strong>&nbsp;的&nbsp;<code>ans[i]</code>&nbsp;，那么&nbsp;<code>ans[i] = -1</code>&nbsp;。</p>

<p><strong>质数</strong>&nbsp;指的是一个大于 1 的自然数，且它只有 1 和自己两个因数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,5,7]</span></p>

<p><span class="example-io"><b>输出：</b>[-1,1,4,3]</span></p>

<p><b>解释：</b></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>&nbsp;，不存在&nbsp;<code>ans[0]</code>&nbsp;满足&nbsp;<code>ans[0] OR (ans[0] + 1) = 2</code>&nbsp;，所以&nbsp;<code>ans[0] = -1</code>&nbsp;。</li>
	<li>对于&nbsp;<code>i = 1</code>&nbsp;，满足 <code>ans[1] OR (ans[1] + 1) = 3</code>&nbsp;的最小&nbsp;<code>ans[1]</code>&nbsp;为&nbsp;<code>1</code>&nbsp;，因为&nbsp;<code>1 OR (1 + 1) = 3</code>&nbsp;。</li>
	<li>对于&nbsp;<code>i = 2</code>&nbsp;，满足 <code>ans[2] OR (ans[2] + 1) = 5</code>&nbsp;的最小 <code>ans[2]</code>&nbsp;为&nbsp;<code>4</code>&nbsp;，因为&nbsp;<code>4 OR (4 + 1) = 5</code>&nbsp;。</li>
	<li>对于&nbsp;<code>i = 3</code>&nbsp;，满足&nbsp;<code>ans[3] OR (ans[3] + 1) = 7</code>&nbsp;的最小&nbsp;<code>ans[3]</code>&nbsp;为&nbsp;<code>3</code>&nbsp;，因为&nbsp;<code>3 OR (3 + 1) = 7</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [11,13,31]</span></p>

<p><span class="example-io"><b>输出：</b>[9,12,15]</span></p>

<p><b>解释：</b></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>&nbsp;，满足&nbsp;<code>ans[0] OR (ans[0] + 1) = 11</code> 的最小&nbsp;<code>ans[0]</code>&nbsp;为&nbsp;<code>9</code>&nbsp;，因为&nbsp;<code>9 OR (9 + 1) = 11</code>&nbsp;。</li>
	<li>对于&nbsp;<code>i = 1</code>&nbsp;，满足&nbsp;<code>ans[1] OR (ans[1] + 1) = 13</code>&nbsp;的最小&nbsp;<code>ans[1]</code>&nbsp;为&nbsp;<code>12</code>&nbsp;，因为&nbsp;<code>12 OR (12 + 1) = 13</code>&nbsp;。</li>
	<li>对于&nbsp;<code>i = 2</code>&nbsp;，满足&nbsp;<code>ans[2] OR (ans[2] + 1) = 31</code>&nbsp;的最小&nbsp;<code>ans[2]</code>&nbsp;为&nbsp;<code>15</code>&nbsp;，因为&nbsp;<code>15 OR (15 + 1) = 31</code>&nbsp;。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>2 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>nums[i]</code>&nbsp;是一个质数。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $a \lor (a+1)$ 总会把 $a$ 最低的 $0$ 置 $1$，结果必为奇数。本题元素为质数，偶数只有 $2$，故 $2$ 无解。
>
> 对奇数 $x$，最小的 $a$ 是把 $x$ 中最低 $0$ 的下一位 $1$ 打掉，使 $a \lor (a+1)$ 仍等于 $x$。
>
> 从低到高找第一个为 $0$ 的位 $i$，令 $a = x \oplus 2^{i-1}$。 $n \le 100$ 且 $x \le 10^3$，逐位扫描即可。

对于一个整数 $a$，满足 $a \lor (a + 1)$ 的结果一定为奇数，因此，如果 $\textit{nums}[i]$ 是偶数，那么 $\textit{ans}[i]$ 一定不存在，直接返回 $-1$。本题中 $\textit{nums}[i]$ 是质数，判断是否是偶数，只需要判断是否等于 $2$ 即可。

如果 $\textit{nums}[i]$ 是奇数，假设 $\textit{nums}[i] = \texttt{0b1101101}$，由于 $a \lor (a + 1) = \textit{nums}[i]$，等价于将 $a$ 的最后一个为 $0$ 的二进制位变为 $1$。那么求解 $a$，就等价于将 $\textit{nums}[i]$ 的最后一个 $0$ 的下一位 $1$ 变为 $0$。我们只需要从低位（下标为 $1$）开始遍历，找到第一个为 $0$ 的二进制位，如果是第 $i$ 位，那么我们就将 $\textit{nums}[i]$ 的第 $i - 1$ 位变为 $1$，即 $\textit{ans}[i] = \textit{nums}[i] \oplus 2^{i - 1}$。

遍历所有的 $\textit{nums}[i]$，即可得到答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> $a \lor (a+1)$ always turns on the lowest zero of $a$, so the result is odd. The only even prime here is $2$, which has no solution.
>
> For an odd $x$, the smallest $a$ is obtained by turning off the one just below $x$'s lowest zero, which still satisfies $a \lor (a+1)=x$.
>
> Scan bits from low to high, take the first zero at position $i$, and set $a = x \oplus 2^{i-1}$. The constraints make a 32-bit scan cheap.

For an integer $a$, the result of $a \lor (a + 1)$ is always odd. Therefore, if $\textit{nums}[i]$ is even, then $\textit{ans}[i]$ does not exist, and we directly return $-1$. In this problem, $\textit{nums}[i]$ is a prime number, so to check if it is even, we only need to check if it equals $2$.

If $\textit{nums}[i]$ is odd, suppose $\textit{nums}[i] = \texttt{0b1101101}$. Since $a \lor (a + 1) = \textit{nums}[i]$, this is equivalent to changing the last $0$ bit of $a$ to $1$. To solve for $a$, we need to change the bit after the last $0$ in $\textit{nums}[i]$ to $0$. We start traversing from the least significant bit (index $1$) and find the first $0$ bit. If it is at position $i$, we change the $(i - 1)$-th bit of $\textit{nums}[i]$ to $1$, i.e., $\textit{ans}[i] = \textit{nums}[i] \oplus 2^{i - 1}$.

By traversing all elements in $\textit{nums}$, we can obtain the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入质数数组 nums"]) --> A["遍历每个元素 x"]
    A --> B{"x = 2 唯一偶质数?"}
    B -->|"是"| C["无解，结果追加 -1"]
    B -->|"否"| D["从第 1 位起找首个比特为 0 的位置 i"]
    D --> E["翻转第 i-1 位：计算 x XOR (1 左移 i - 1) 并追加"]
    C --> A
    E --> A
    A --> Z(["返回构造的最小位运算数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3314 Construct the Minimum Bitwise Array I.js](./3314%20Construct%20the%20Minimum%20Bitwise%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function minBitwiseArray(nums) {
    const ans = [];
    for (const x of nums){
        if (x === 2) {
            ans.push(-1);
        } else {
            for(let i = 1; i < 32; ++i){
                if (x >> i & 1 ^ 1) {
                    ans.push(x ^ 1 << i - 1);
                    break;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3314 Construct the Minimum Bitwise Array I.go](./3314%20Construct%20the%20Minimum%20Bitwise%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/description/

func minBitwiseArray(nums []int) (ans []int) {
	for _, x := range nums {
		if x == 2 {
			ans = append(ans, -1)
		} else {
			for i := 1; i < 32; i++ {
				if x>>i&1 == 0 {
					ans = append(ans, x^1<<(i-1))
					break
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[3314 Construct the Minimum Bitwise Array I.rs](./3314%20Construct%20the%20Minimum%20Bitwise%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/description/

impl Solution {
    pub fn min_bitwise_array(nums: Vec<i32>) -> Vec<i32> {
        let mut ans = Vec::with_capacity(nums.len());
        for x in nums {
            if x == 2 {
                ans.push(-1);
            } else {
                for i in 1..32 {
                    if (((x >> i) & 1) ^ 1) == 1 {
                        ans.push(x ^ (1 << (i - 1)));
                        break;
                    }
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
- 题目来源：[力扣中文 #3314](https://leetcode.cn/problems/construct-the-minimum-bitwise-array-i/description/) · [LeetCode #3314](https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/description/)。
