# [1250. 检查「好数组」 (Check If It Is a Good Array)](https://leetcode.cn/problems/check-if-it-is-a-good-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`最大公约数`、`数论`、`欧几里得算法`、`扩展欧几里得算法`、`裴蜀定理`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-it-is-a-good-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-it-is-a-good-array/description/) | 源码：[JavaScript](./1250%20Check%20If%20It%20Is%20a%20Good%20Array.js) · [Go](./1250%20Check%20If%20It%20Is%20a%20Good%20Array.go) · [Rust](./1250%20Check%20If%20It%20Is%20a%20Good%20Array.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code>，你需要从中任选一些子集，然后将子集中每一个数乘以一个 <strong>任意整数</strong>，并求出他们的和。</p>

<p>假如该和结果为&nbsp;<code>1</code>，那么原数组就是一个「<strong>好数组</strong>」，则返回 <code>True</code>；否则请返回 <code>False</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [12,5,7,23]
<strong>输出：</strong>true
<strong>解释：</strong>挑选数字 5 和 7。
5*3 + 7*(-2) = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [29,6,10]
<strong>输出：</strong>true
<strong>解释：</strong>挑选数字 29, 6 和 10。
29*1 + 6*(-3) + 10*(-1) = 1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [3,6]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学（裴蜀定理）

> **思考**
>
> 裴蜀定理： $a_1 x_1+\cdots+a_n x_n=1$ 有整数解当且仅当 $\gcd(a_1,\ldots,a_n)=1$。 $n \le 10^5$，不能枚举子集。
>
> 对全数组求一次最大公约数即可。任一互质子族存在时，全体的公约数也必为 $1$，故无需单独寻找那一组数。

我们先可以考虑选取两个数的情况，若选取的数是 $a$ 和 $b$，那么根据题目的要求，我们需要满足 $a \times x + b \times y = 1$，其中 $x$ 和 $y$ 是任意整数。

根据裴蜀定理，可以得知，如果 $a$ 和 $b$ 互质，那么上述等式一定有解。实际上，裴蜀定理也可以推广到多个数的情况，即如果 $a_1, a_2, \cdots, a_i$ 互质，那么 $a_1 \times x_1 + a_2 \times x_2 + \cdots + a_i \times x_i = 1$ 一定有解，其中 $x_1, x_2, \cdots, x_i$ 是任意整数。

因此，我们只需要判断在数组 `nums` 中是否存在 $i$ 个互质的数即可。两个数互质的充要条件是它们的最大公约数为 $1$。如果数组 `nums` 存在 $i$ 个互质的数，那么数组 `nums` 中的所有数的最大公约数也为 $1$。

所以我们将题目转化为：判断数组 `nums` 中的所有数的最大公约数是否为 $1$。遍历数组 `nums`，求出数组 `nums` 中的所有数的最大公约数即可。

时间复杂度 $O(n + \log m)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $m$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Mathematics (Bézout's Identity)

> **Thinking**
>
> Bézout's identity: $a_1 x_1+\cdots+a_n x_n=1$ has integer solutions iff $\gcd(a_1,\ldots,a_n)=1$. $n \le 10^5$ forbids subset search.
>
> One gcd over the whole array suffices. If any coprime subset exists, the gcd of all numbers is $1$ as well, so we need not isolate that subset.

First, consider the situation where we select two numbers. If the selected numbers are $a$ and $b$, then according to the problem's requirements, we need to satisfy $a \times x + b \times y = 1$, where $x$ and $y$ are any integers.

According to Bézout's Identity, if $a$ and $b$ are coprime, then the above equation definitely has a solution. In fact, Bézout's Identity can also be extended to the case of multiple numbers. That is, if $a_1, a_2, \cdots, a_i$ are coprime, then $a_1 \times x_1 + a_2 \times x_2 + \cdots + a_i \times x_i = 1$ definitely has a solution, where $x_1, x_2, \cdots, x_i$ are any integers.

Therefore, we only need to determine whether there exist $i$ coprime numbers in the array `nums`. The necessary and sufficient condition for two numbers to be coprime is that their greatest common divisor is $1$. If there exist $i$ coprime numbers in the array `nums`, then the greatest common divisor of all numbers in the array `nums` is also $1$.

So we transform the problem into: determining whether the greatest common divisor of all numbers in the array `nums` is $1$. We can do this by traversing the array `nums` and finding the greatest common divisor of all numbers in the array `nums`.

The time complexity is $O(n + \log m)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$, and $m$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["由裴蜀定理转化为求全体元素最大公约数"]
    A --> B["使用欧几里得算法逐项归约 gcd"]
    B --> C{"最终最大公约数等于 1?"}
    C -->|"是"| D(["存在互质组合，返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1250 Check If It Is a Good Array.js](./1250%20Check%20If%20It%20Is%20a%20Good%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-it-is-a-good-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isGoodArray(nums) {
    return nums.reduce(gcd) === 1;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

### Go

> 源码：[1250 Check If It Is a Good Array.go](./1250%20Check%20If%20It%20Is%20a%20Good%20Array.go)

```go
// @desc see:https://leetcode.com/problems/check-if-it-is-a-good-array/description/

func isGoodArray(nums []int) bool {
	g := 0
	for _, x := range nums {
		g = gcd(x, g)
	}
	return g == 1
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1250 Check If It Is a Good Array.rs](./1250%20Check%20If%20It%20Is%20a%20Good%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-it-is-a-good-array/description/

impl Solution {
    fn gcd(mut lhs: u32, mut rhs: u32) -> u32 {
        while rhs != 0 {
            let new_rhs = lhs % rhs;

            lhs = rhs;
            rhs = new_rhs;
        }

        lhs
    }

    pub fn is_good_array(nums: Vec<i32>) -> bool {
        let mut iter = nums.into_iter().map(i32::cast_unsigned);
        let mut gcd = iter.next().unwrap();

        for num in iter {
            gcd = Self::gcd(gcd, num);
        }

        gcd == 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1250](https://leetcode.cn/problems/check-if-it-is-a-good-array/description/) · [LeetCode #1250](https://leetcode.com/problems/check-if-it-is-a-good-array/description/)。
