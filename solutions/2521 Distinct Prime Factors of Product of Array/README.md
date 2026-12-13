# [2521. 数组乘积中的不同质因数数目 (Distinct Prime Factors of Product of Array)](https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`最大公约数`、`数论`、`素性测试`、`筛法`、`素数筛法`、`质因数分解`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/description/) | 源码：[JavaScript](./2521%20Distinct%20Prime%20Factors%20of%20Product%20of%20Array.js) · [Go](./2521%20Distinct%20Prime%20Factors%20of%20Product%20of%20Array.go) · [Rust](./2521%20Distinct%20Prime%20Factors%20of%20Product%20of%20Array.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code> ，对 <code>nums</code> 所有元素求积之后，找出并返回乘积中 <strong>不同质因数</strong> 的数目。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>质数</strong> 是指大于 <code>1</code> 且仅能被 <code>1</code> 及自身整除的数字。</li>
	<li>如果 <code>val2 / val1</code> 是一个整数，则整数 <code>val1</code> 是另一个整数 <code>val2</code> 的一个因数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,4,3,7,10,6]
<strong>输出：</strong>4
<strong>解释：</strong>
nums 中所有元素的乘积是：2 * 4 * 3 * 7 * 10 * 6 = 10080 = 2<sup>5</sup> * 3<sup>2</sup> * 5 * 7 。
共有 4 个不同的质因数，所以返回 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [2,4,8,16]
<strong>输出：</strong>1
<strong>解释：</strong>
nums 中所有元素的乘积是：2 * 4 * 8 * 16 = 1024 = 2<sup>10</sup> 。
共有 1 个不同的质因数，所以返回 1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>2 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 质因数分解

> **思考**
>
> 所求是 $\prod \textit{nums}[i]$ 的不同质因数个数。先算出乘积再分解， $m_i\le 10^3$、 $n\le 10^4$ 时乘积会溢出且无必要：乘积的质因数就是各元素质因数的并。
>
> 对每个 $n$ 试除分解，把因子放入集合，最后返回集合大小。单次分解 $O(\sqrt{m})$。

对于数组中的每个元素，先对其进行质因数分解，然后将分解出的质因数加入哈希表中。最后返回哈希表的大小即可。

时间复杂度 $O(n \sqrt{m})$，空间复杂度 $O(\frac{m}{\log m})$。其中 $n$ 和 $m$ 分别为数组的长度和数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table + Prime Factorization

> **Thinking**
>
> We need the number of distinct prime factors of $\prod \textit{nums}[i]$. Forming the product first overflows and is unnecessary: the primes of the product are the union of the primes of each element.
>
> Trial-divide every $n$, insert factors into a set, and return the set size. Each factorization is $O(\sqrt{m})$.

For each element in the array, first perform prime factorization on it, and then add the decomposed prime factors to the hash table. Finally, return the size of the hash table.

The time complexity is $O(n \sqrt{m})$, and the space complexity is $O(\frac{m}{\log m})$, where $n$ and $m$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化哈希集合 set"]
    A --> B["遍历元素 n，从 i=2 试除分解"]
    B --> C{"i ≤ √n 且 n 可整除 i?"}
    C -->|"是"| D["将质因子 i 加入 set 并除尽 i"]
    D --> C
    C -->|"否"| E{"剩余 n 大于 1?"}
    E -->|"是"| F["将剩余质数 n 加入 set"]
    E -->|"否"| G["继续下个元素，最终返回 set 大小"]
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2521 Distinct Prime Factors of Product of Array.js](./2521%20Distinct%20Prime%20Factors%20of%20Product%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function distinctPrimeFactors(nums) {
    const s = new Set();
    for (let n of nums){
        let i = 2;
        while(i <= n / i){
            if (n % i === 0) {
                s.add(i);
                while(n % i === 0){
                    n = Math.floor(n / i);
                }
            }
            ++i;
        }
        if (n > 1) {
            s.add(n);
        }
    }
    return s.size;
}
```

### Go

> 源码：[2521 Distinct Prime Factors of Product of Array.go](./2521%20Distinct%20Prime%20Factors%20of%20Product%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/description/

func distinctPrimeFactors(nums []int) int {
	s := map[int]bool{}
	for _, n := range nums {
		for i := 2; i <= n/i; i++ {
			if n%i == 0 {
				s[i] = true
				for n%i == 0 {
					n /= i
				}
			}
		}
		if n > 1 {
			s[n] = true
		}
	}
	return len(s)
}
```

### Rust

> 源码：[2521 Distinct Prime Factors of Product of Array.rs](./2521%20Distinct%20Prime%20Factors%20of%20Product%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/description/

impl Solution {
    pub fn distinct_prime_factors(nums: Vec<i32>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2521](https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array/description/) · [LeetCode #2521](https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/description/)。
