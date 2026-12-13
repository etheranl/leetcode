# [1588. 所有奇数长度子数组的和 (Sum of All Odd Length Subarrays)](https://leetcode.cn/problems/sum-of-all-odd-length-subarrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-all-odd-length-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/description/) | 源码：[JavaScript](./1588%20Sum%20of%20All%20Odd%20Length%20Subarrays.js) · [Go](./1588%20Sum%20of%20All%20Odd%20Length%20Subarrays.go) · [Rust](./1588%20Sum%20of%20All%20Odd%20Length%20Subarrays.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>arr</code>&nbsp;，请你计算所有可能的奇数长度子数组的和。</p>

<p><strong>子数组</strong> 定义为原数组中的一个连续子序列。</p>

<p>请你返回 <code>arr</code>&nbsp;中 <strong>所有奇数长度子数组的和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,4,2,5,3]
<strong>输出：</strong>58
<strong>解释：</strong>所有奇数长度子数组和它们的和为：
[1] = 1
[4] = 4
[2] = 2
[5] = 5
[3] = 3
[1,4,2] = 7
[4,2,5] = 11
[2,5,3] = 10
[1,4,2,5,3] = 15
我们将所有值求和得到 1 + 4 + 2 + 5 + 3 + 7 + 11 + 10 + 15 = 58</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2]
<strong>输出：</strong>3
<strong>解释：</strong>总共只有 2 个长度为奇数的子数组，[1] 和 [2]。它们的和为 3 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [10,11,12]
<strong>输出：</strong>66
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 100</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<p>你可以设计一个 O(n) 时间复杂度的算法解决此问题吗？</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 求所有奇数长度子数组的元素和。 $n$ 通常不超过 $100$，三重循环可过，但会重复累加同一元素。以 $i$ 结尾的奇数长、偶数长子数组个数有闭式。
>
> 令 $f[i]$、 $g[i]$ 分别为以 $i$ 结尾的奇数长、偶数长子数组之和。奇数段由上一位置的偶数段接上 $\textit{arr}[i]$ 得到，个数为 $i/2+1$；偶数段对称。答案累加全部 $f[i]$。

我们定义两个长度为 $n$ 的数组 $f$ 和 $g$，其中 $f[i]$ 表示以 $\textit{arr}[i]$ 结尾的长度为奇数的子数组的和，而 $g[i]$ 表示以 $\textit{arr}[i]$ 结尾的长度为偶数的子数组的和。初始时 $f[0] = \textit{arr}[0]$，而 $g[0] = 0$。答案即为 $\sum_{i=0}^{n-1} f[i]$。

当 $i > 0$ 时，考虑 $f[i]$ 和 $g[i]$ 如何进行状态转移：

对于状态 $f[i]$，元素 $\textit{arr}[i]$ 可以与前面的 $g[i-1]$ 组成一个长度为奇数的子数组，一共可以组成的子数组个数为 $(i / 2) + 1$ 个，因此 $f[i] = g[i-1] + \textit{arr}[i] \times ((i / 2) + 1)$。

对于状态 $g[i]$，当 $i = 0$ 时，没有长度为偶数的子数组，因此 $g[0] = 0$；当 $i > 0$ 时，元素 $\textit{arr}[i]$ 可以与前面的 $f[i-1]$ 组成一个长度为偶数的子数组，一共可以组成的子数组个数为 $(i + 1) / 2$ 个，因此 $g[i] = f[i-1] + \textit{arr}[i] \times ((i + 1) / 2)$。

最终答案即为 $\sum_{i=0}^{n-1} f[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Sum every odd-length subarray. $n$ is typically at most $100$, so a triple loop would pass, yet it re-adds the same entries. The numbers of odd- and even-length subarrays ending at $i$ have closed forms.
>
> Let $f[i]$ and $g[i]$ be those two sums. An odd segment is an even segment ending at $i-1$ plus $\textit{arr}[i]$, and there are $i/2+1$ of them; even segments are symmetric. The answer is the sum of all $f[i]$.

We define two arrays $f$ and $g$ of length $n$, where $f[i]$ represents the sum of subarrays ending at $\textit{arr}[i]$ with odd lengths, and $g[i]$ represents the sum of subarrays ending at $\textit{arr}[i]$ with even lengths. Initially, $f[0] = \textit{arr}[0]$, and $g[0] = 0$. The answer is $\sum_{i=0}^{n-1} f[i]$.

When $i > 0$, consider how $f[i]$ and $g[i]$ transition:

For the state $f[i]$, the element $\textit{arr}[i]$ can form an odd-length subarray with the previous $g[i-1]$. The number of such subarrays is $(i / 2) + 1$, so $f[i] = g[i-1] + \textit{arr}[i] \times ((i / 2) + 1)$.

For the state $g[i]$, when $i = 0$, there are no even-length subarrays, so $g[0] = 0$. When $i > 0$, the element $\textit{arr}[i]$ can form an even-length subarray with the previous $f[i-1]$. The number of such subarrays is $(i + 1) / 2$, so $g[i] = f[i-1] + \textit{arr}[i] \times ((i + 1) / 2)$.

The final answer is $\sum_{i=0}^{n-1} f[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 arr"]) --> A["初始化 f[0] = arr[0]，g[0] = 0，ans = f[0]"]
    A --> B["从 i = 1 遍历至 n - 1"]
    B --> C["奇长和 f[i] = g[i-1] + arr[i] × (i/2 + 1)"]
    C --> D["偶长和 g[i] = f[i-1] + arr[i] × ((i+1)/2)"]
    D --> E["累加 ans += f[i]"]
    E -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1588 Sum of All Odd Length Subarrays.js](./1588%20Sum%20of%20All%20Odd%20Length%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-all-odd-length-subarrays/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function sumOddLengthSubarrays(arr) {
    const n = arr.length;
    const f = Array(n).fill(arr[0]);
    const g = Array(n).fill(0);
    let ans = f[0];
    for(let i = 1; i < n; ++i){
        f[i] = g[i - 1] + arr[i] * ((i >> 1) + 1);
        g[i] = f[i - 1] + arr[i] * (i + 1 >> 1);
        ans += f[i];
    }
    return ans;
}
```

### Go

> 源码：[1588 Sum of All Odd Length Subarrays.go](./1588%20Sum%20of%20All%20Odd%20Length%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-all-odd-length-subarrays/description/

func sumOddLengthSubarrays(arr []int) (ans int) {
	n := len(arr)
	f := make([]int, n)
	g := make([]int, n)
	f[0] = arr[0]
	ans = f[0]
	for i := 1; i < n; i++ {
		f[i] = g[i-1] + arr[i]*(i/2+1)
		g[i] = f[i-1] + arr[i]*((i+1)/2)
		ans += f[i]
	}
	return
}
```

### Rust

> 源码：[1588 Sum of All Odd Length Subarrays.rs](./1588%20Sum%20of%20All%20Odd%20Length%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-all-odd-length-subarrays/description/

impl Solution {
    pub fn sum_odd_length_subarrays(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut f = vec![0; n];
        let mut g = vec![0; n];
        let mut ans = arr[0];
        f[0] = arr[0];
        for i in 1..n {
            f[i] = g[i - 1] + arr[i] * ((i as i32) / 2 + 1);
            g[i] = f[i - 1] + arr[i] * (((i + 1) as i32) / 2);
            ans += f[i];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1588](https://leetcode.cn/problems/sum-of-all-odd-length-subarrays/description/) · [LeetCode #1588](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/description/)。
