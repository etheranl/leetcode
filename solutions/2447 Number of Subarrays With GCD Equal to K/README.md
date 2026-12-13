# [2447. 最大公因数等于 K 的子数组数目 (Number of Subarrays With GCD Equal to K)](https://leetcode.cn/problems/number-of-subarrays-with-gcd-equal-to-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-with-gcd-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/description/) | 源码：[JavaScript](./2447%20Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K.js) · [Go](./2447%20Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K.go) · [Rust](./2447%20Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code> ，请你统计并返回 <code>nums</code>&nbsp;的子数组中元素的最大公因数等于 <code>k</code>&nbsp;的子数组数目。</p>

<p><strong>子数组</strong> 是数组中一个连续的非空序列。</p>

<p><strong>数组的最大公因数</strong>&nbsp;是能整除数组中所有元素的最大整数。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre><b>输入：</b>nums = [9,3,1,2,6,3], k = 3
<b>输出：</b>4
<b>解释：</b>nums 的子数组中，以 3 作为最大公因数的子数组如下：
- [9,<strong><em>3</em></strong>,1,2,6,3]
- [9,3,1,2,6,<em><strong>3</strong></em>]
- [<strong><em>9,3</em></strong>,1,2,6,3]
- [9,3,1,2,<em><strong>6,3</strong></em>]
</pre>

<p><b>示例 2：</b></p>

<pre><b>输入：</b>nums = [4], k = 7
<b>输出：</b>0
<b>解释：</b>不存在以 7 作为最大公因数的子数组。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：直接枚举

> **思考**
>
> $n \le 10^3$，枚举左端 $i$ 并向右延伸，维护当前 GCD。GCD 单调不增且很快降到约数，双重循环加 $\textit{gcd}$ 可过。每当 $g=k$ 则计一。

我们可以枚举 $\textit{nums}[i]$ 作为子数组的左端点，然后枚举 $\textit{nums}[j]$ 作为子数组的右端点，其中 $i \le j$。在枚举右端点的过程中，我们可以用一个变量 $g$ 来维护当前子数组的最大公因数，每次枚举到一个新的右端点时，我们更新最大公因数 $g = \gcd(g, \textit{nums}[j])$。如果 $g=k$，那么当前子数组的最大公因数等于 $k$，我们就将答案增加 $1$。

枚举结束后，返回答案即可。

时间复杂度 $O(n(n + \log M))$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Direct Enumeration

> **Thinking**
>
> With $n\le 10^3$, fix the left end $i$ and extend right, keeping a running GCD. The GCD is nonincreasing, so the double loop plus $\textit{gcd}$ is acceptable. Count whenever $g=k$.

We can enumerate $\textit{nums}[i]$ as the left endpoint of the subarray, and then enumerate $\textit{nums}[j]$ as the right endpoint of the subarray, where $i \le j$. During the enumeration of the right endpoint, we can use a variable $g$ to maintain the greatest common divisor of the current subarray. Each time we enumerate a new right endpoint, we update the greatest common divisor $g = \gcd(g, \textit{nums}[j])$. If $g=k$, then the greatest common divisor of the current subarray equals $k$, and we increase the answer by $1$.

After the enumeration ends, return the answer.

The time complexity is $O(n(n + \log M))$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标公因数 k"]) --> A["初始化 ans = 0，外层循环枚举左端点 i"]
    A --> B["置当前区间公因数 g = 0，内层循环枚举右端点 j ≥ i"]
    B --> C["更新区间最大公约数 g = gcd(g, nums[j])"]
    C --> D{"当前公约数 g == k?"}
    D -->|"是"| E["计数 ans 加 1"]
    D -->|"否"| F["继续向右扩展右端点 j"]
    E --> F
    F --> Z(["双层枚举完毕，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2447 Number of Subarrays With GCD Equal to K.js](./2447%20Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarrayGCD(nums, k) {
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        let g = 0;
        for(let j = i; j < n; ++j){
            g = gcd(g, nums[j]);
            if (g === k) {
                ++ans;
            }
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

### Go

> 源码：[2447 Number of Subarrays With GCD Equal to K.go](./2447%20Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/description/

func subarrayGCD(nums []int, k int) (ans int) {
	for i := range nums {
		g := 0
		for _, x := range nums[i:] {
			g = gcd(g, x)
			if g == k {
				ans++
			}
		}
	}
	return
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2447 Number of Subarrays With GCD Equal to K.rs](./2447%20Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/description/

impl Solution {
    pub fn subarray_gcd(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2447](https://leetcode.cn/problems/number-of-subarrays-with-gcd-equal-to-k/description/) · [LeetCode #2447](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/description/)。
