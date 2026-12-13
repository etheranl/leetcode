# [3145. 大数组元素的乘积 (Find Products of Elements of Big Array)](https://leetcode.cn/problems/find-products-of-elements-of-big-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-products-of-elements-of-big-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-products-of-elements-of-big-array/description/) | 源码：[JavaScript](./3145%20Find%20Products%20of%20Elements%20of%20Big%20Array.js) · [Go](./3145%20Find%20Products%20of%20Elements%20of%20Big%20Array.go) · [Rust](./3145%20Find%20Products%20of%20Elements%20of%20Big%20Array.rs)

## 题目描述

<p>一个非负整数 <code>x</code>&nbsp;的 <strong>强数组</strong>&nbsp;指的是满足元素为 2 的幂且元素总和为 <code>x</code> 的最短有序数组。下表说明了如何确定 <strong>强数组</strong> 的示例。可以证明，<code>x</code>&nbsp;对应的强数组是独一无二的。</p>

<table border="1">
	<tbody>
		<tr>
			<th>数字</th>
			<th>二进制表示</th>
			<th>强数组</th>
		</tr>
		<tr>
			<td>1</td>
			<td>0000<u>1</u></td>
			<td>[1]</td>
		</tr>
		<tr>
			<td>8</td>
			<td>0<u>1</u>000</td>
			<td>[8]</td>
		</tr>
		<tr>
			<td>10</td>
			<td>0<u>1</u>0<u>1</u>0</td>
			<td>[2, 8]</td>
		</tr>
		<tr>
			<td>13</td>
			<td>0<u>11</u>0<u>1</u></td>
			<td>[1, 4, 8]</td>
		</tr>
		<tr>
			<td>23</td>
			<td><u>1</u>0<u>111</u></td>
			<td>[1, 2, 4, 16]</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p>我们将每一个升序的正整数 <code>i</code>&nbsp;（即1，2，3等等）的 <strong>强数组</strong>&nbsp;连接得到数组&nbsp;<code>big_nums</code>&nbsp;，<code>big_nums</code>&nbsp;开始部分为&nbsp;<code>[<u>1</u>, <u>2</u>, <u>1, 2</u>, <u>4</u>, <u>1, 4</u>, <u>2, 4</u>, <u>1, 2, 4</u>, <u>8</u>, ...]</code>&nbsp;。</p>

<p>给你一个二维整数数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [from<sub>i</sub>, to<sub>i</sub>, mod<sub>i</sub>]</code>&nbsp;，你需要计算&nbsp;<code>(big_nums[from<sub>i</sub>] * big_nums[from<sub>i</sub> + 1] * ... * big_nums[to<sub>i</sub>]) % mod<sub>i</sub></code>&nbsp;。</p>

<p>请你返回一个整数数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是第 <code>i</code>&nbsp;个查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><b>输入：</b>queries = [[1,3,7]]</p>

<p><b>输出：</b>[4]</p>

<p><strong>解释：</strong></p>

<p>只有一个查询。</p>

<p><code>big_nums[1..3] = [2,1,2]</code>&nbsp;。它们的乘积为 4。结果为&nbsp;<code>4 % 7 = 4</code>。</p>

<p><strong>示例 2：</strong></p>

<p><b>输入：</b>queries = [[2,5,3],[7,7,4]]</p>

<p><b>输出：</b>[2,2]</p>

<p><strong>解释：</strong></p>

<p>有两个查询。</p>

<p>第一个查询：<code>big_nums[2..5] = [1,2,4,1]</code>&nbsp;。它们的乘积为 8 。结果为&nbsp; <code>8 % 3 = 2</code>。</p>

<p>第二个查询：<code>big_nums[7] = 2</code>&nbsp;。结果为 <code>2 % 4 = 2</code>。</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length &lt;= 500</code></li>
	<li><code>queries[i].length == 3</code></li>
	<li><code>0 &lt;= queries[i][0] &lt;= queries[i][1] &lt;= 10<sup>15</sup></code></li>
	<li><code>1 &lt;= queries[i][2] &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：二分查找 + 位运算

> **思考**
>
> 强数组把每个正整数的置位幂次顺次拼接， $\textit{bignums}[L..R]$ 的乘积是 $2$ 的幂次和。区间可达 $10^{15}$，不能物化数组。
>
> 幂次前缀和 $f(i)$ 满足区间和 $f(R+1)-f(L)$。 $1..x$ 的强数组长度与幂次和可由最高位分段闭式累加，从而对下标二分出对应的 $x$。
>
> 预处理到 $50$ 位的前缀计数 $\textit{cnt}$ 与幂次和 $s$，二分最大的 $x$ 使其强数组长度小于 $i$，再补上剩余若干低位。每个询问返回 $2^{f(R+1)-f(L)}\bmod \textit{mod}$。

连续的正整数数字对应的强整数数组连接得到数组 $\textit{bignums}$，题目需要我们求出对于每个查询 $[\textit{left}, \textit{right}, \textit{mod}]$，子数组 $\textit{bignums}[\textit{left}..\textit{right}]$ 的乘积对 $\textit{mod}$ 取模的结果。由于子数组每个元素都是 $2$ 的幂，这等价于求子数组的幂次之和 $\textit{power}$，然后计算 $2^{\textit{power}} \bmod \textit{mod}$。例如，对于子数组 $[1, 4, 8]$，即 $[2^0, 2^2, 2^3]$，其幂次之和为 $0 + 2 + 3 = 5$，所以 $2^5 \bmod \textit{mod}$ 就是我们要求的结果。

因此，我们不妨将 $\textit{bignums}$ 转换为幂次数组，即对于子数组 $[1, 4, 8]$，我们将其转换为 $[0, 2, 3]$。这样，问题转换为求幂次数组的子数组之和，即 $\textit{power} = f(\textit{right} + 1) - f(\textit{left})$，其中 $f(i)$ 表示 $\textit{bignums}[0..i)$ 的幂次之和，也即是前缀和。

接下来，就是根据下标 $i$ 计算 $f(i)$ 的值。我们可以使用二分查找的方法，先找到强数组长度和小于 $i$ 的最大数字，然后再计算剩下的数字的幂次之和。

我们根据题目描述，列出数字 $0..14$ 的强整数：

| $\textit{nums}$ | 8($2^3$)                              | 4($2^2$)                              | 2($2^1$)                              | ($2^0$)                               |
| --------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- |
| 0               | 0                                     | 0                                     | 0                                     | 0                                     |
| 1               | <span style="color: red;">0</span>    | <span style="color: red;">0</span>    | <span style="color: red;">0</span>    | <span style="color: red;">1</span>    |
| 2               | <span style="color: blue;">0</span>   | <span style="color: blue;">0</span>   | <span style="color: blue;">1</span>   | <span style="color: blue;">0</span>   |
| 3               | <span style="color: blue;">0</span>   | <span style="color: blue;">0</span>   | <span style="color: blue;">1</span>   | <span style="color: blue;">1</span>   |
| 4               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">0</span>  | <span style="color: green;">0</span>  |
| 5               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  |
| 6               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">1</span>  | <span style="color: green;">0</span>  |
| 7               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">1</span>  | <span style="color: green;">1</span>  |
| 8               | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> |
| 9               | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> |
| 10              | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> |
| 11              | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> |
| 12              | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> |
| 13              | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> |
| 14              | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> |

将数字按照 $[2^i, 2^{i+1}-1]$ 的区间划分为不同的颜色，可以发现，区间 $[2^i, 2^{i+1}-1]$ 的数字，相当于在区间 $[0, 2^i-1]$ 的数字基础上，每个数字加上 $2^i$。我们可以根据这个规律，计算出 $\textit{bignums}$ 的前 $i$ 组的所有数字的强数组个数之和 $\textit{cnt}[i]$ 和幂次之和 $s[i]$。

接下来，对于任何数字，我们考虑如何计算其强数组的个数和幂次之和。我们可以通过二进制的方式，从最高位开始，诸位计算。例如，对于数字 $13 = 2^3 + 2^2 + 2^0$，前 $2^3$ 个数字的结果可以由 $\textit{textit}{\textit{cnt}}[3]$ 和 $s[3]$ 计算得到，而剩下的 $[2^3, 13]$ 的结果，相当于给 $[0, 13-2^3]$ 的所有数字，即 $[0, 5]$ 的所有数字的强数组增加 $3$，问题转换为计算 $[0, 5]$ 的所有数字的强数组的个数和幂次之和。这样，我们可以计算出任意数字的强数组的个数和幂次之和。

最后，我们可以根据 $\textit{power}$ 的值，利用快速幂的方法，计算出 $2^{\textit{power}} \bmod \textit{mod}$ 的结果。

时间复杂度 $O(q \log M)$，空间复杂度 $O(\log M)$。其中 $q$ 为查询的个数，而 $M$ 为数字的上界，本题中 $M \le 10^{15}$。

## Solution Explanation (English)

### Solution 1: Binary Search + Bit Manipulation

> **Thinking**
>
> The big array concatenates the set-bit powers of every positive integer. A product over $[L,R]$ is a power of two whose exponent is a range sum, and indices reach $10^{15}$.
>
> Prefix power sums $f(i)$ give the range as $f(R+1)-f(L)$. Length and power-sum of $1..x$ have closed forms by highest bit, so the $x$ owning an index can be binary-searched.
>
> Precompute $50$-bit prefix counts and sums, search the largest $x$ whose strong array is shorter than $i$, then add the leftover low bits. Each query returns $2^{f(R+1)-f(L)}\bmod \textit{mod}$.

The continuous positive integer numbers correspond to the strong integer array, forming the array $\textit{bignums}$. The problem requires us to find the result of the product of the subarray $\textit{bignums}[\textit{left}..\textit{right}]$ modulo $\textit{mod}$ for each query $[\textit{left}, \textit{right}, \textit{mod}]$. Since each element of the subarray is a power of 2, this is equivalent to finding the sum of the powers $\textit{power}$ of the subarray, and then calculating $2^{\textit{power}} \bmod \textit{mod}$. For example, for the subarray $[1, 4, 8]$, i.e., $[2^0, 2^2, 2^3]$, the sum of the powers is $0 + 2 + 3 = 5$, so $2^5 \bmod \textit{mod}$ is the result we need.

Therefore, we can convert $\textit{bignums}$ into an array of powers. For example, for the subarray $[1, 4, 8]$, we convert it to $[0, 2, 3]$. Thus, the problem is transformed into finding the sum of the subarray of powers, i.e., $\textit{power} = f(\textit{right} + 1) - f(\textit{left})$, where $f(i)$ represents the sum of the powers of $\textit{bignums}[0..i)$, which is the prefix sum.

Next, we calculate the value of $f(i)$ based on the index $i$. We can use binary search to find the largest number whose strong array length is less than $i$, and then calculate the sum of the powers of the remaining numbers.

According to the problem description, we list the strong integers for numbers $0..14$:

| $\textit{nums}$ | 8($2^3$)                              | 4($2^2$)                              | 2($2^1$)                              | ($2^0$)                               |
| --------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- |
| 0               | 0                                     | 0                                     | 0                                     | 0                                     |
| 1               | <span style="color: red;">0</span>    | <span style="color: red;">0</span>    | <span style="color: red;">0</span>    | <span style="color: red;">1</span>    |
| 2               | <span style="color: blue;">0</span>   | <span style="color: blue;">0</span>   | <span style="color: blue;">1</span>   | <span style="color: blue;">0</span>   |
| 3               | <span style="color: blue;">0</span>   | <span style="color: blue;">0</span>   | <span style="color: blue;">1</span>   | <span style="color: blue;">1</span>   |
| 4               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">0</span>  | <span style="color: green;">0</span>  |
| 5               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  |
| 6               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">1</span>  | <span style="color: green;">0</span>  |
| 7               | <span style="color: green;">0</span>  | <span style="color: green;">1</span>  | <span style="color: green;">1</span>  | <span style="color: green;">1</span>  |
| 8               | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> |
| 9               | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> |
| 10              | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> |
| 11              | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> |
| 12              | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">0</span> |
| 13              | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> | <span style="color: yellow;">1</span> |
| 14              | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">1</span> | <span style="color: yellow;">0</span> |

By dividing the numbers into different colors according to the interval $[2^i, 2^{i+1}-1]$, we can see that the numbers in the interval $[2^i, 2^{i+1}-1]$ are equivalent to adding $2^i$ to each number in the interval $[0, 2^i-1]$. Based on this pattern, we can calculate the total number of strong arrays $\textit{cnt}[i]$ and the sum of powers $s[i]$ for the first $i$ groups of numbers in $\textit{bignums}$.

Next, for any number, we consider how to calculate the number of strong arrays and the sum of powers. We can use the binary method, calculating from the highest bit. For example, for the number $13 = 2^3 + 2^2 + 2^0$, the result of the first $2^3$ numbers can be obtained from $\textit{cnt}[3]$ and $s[3]$, and the result of the remaining $[2^3, 13]$ is equivalent to adding $3$ to all numbers in $[0, 13-2^3]$, i.e., $[0, 5]$. The problem is transformed into calculating the number of strong arrays and the sum of powers for $[0, 5]$. In this way, we can calculate the number of strong arrays and the sum of powers for any number.

Finally, based on the value of $\textit{power}$, we use the fast exponentiation method to calculate the result of $2^{\textit{power}} \bmod \textit{mod}$.

The time complexity is $O(q \log M)$, and the space complexity is $O(\log M)$, where $q$ is the number of queries, and $M$ is the upper bound of the number, with $M \le 10^{15}$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间查询数组 queries"]) --> A["预处理各二进制位的幂次计数与指数和前缀"]
    A --> B["对每次查询 [L, R, mod] 计算区间指数前缀和差"]
    B --> C["二分查找第 k 个元素所在整数 x 及位内偏移"]
    C --> D["分段统计 1..x 的指数和并补足余位指数"]
    D --> E["计算区间幂次和 expSum = f(R+1) - f(L)"]
    E --> Z(["快速幂计算 2^expSum mod m 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3145 Find Products of Elements of Big Array.js](./3145%20Find%20Products%20of%20Elements%20of%20Big%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-products-of-elements-of-big-array/description/
 */

/**
 * @param {number[][]} queries
 * @return {number[]}
 */
var findProductsOfElements = function(queries) {
  const M = 50;
  const pow2 = new Array(M + 1);
  const cnt = new Array(M + 1);
  const sumExp = new Array(M + 1);
  pow2[0] = 1n;
  cnt[0] = 0n;
  sumExp[0] = 0n;
  for (let i = 1; i <= M; i++) {
    pow2[i] = pow2[i - 1] * 2n;
    cnt[i] = cnt[i - 1] * 2n + pow2[i - 1];
    sumExp[i] = sumExp[i - 1] * 2n + pow2[i - 1] * BigInt(i - 1);
  }

  function numIdxAndSum(x) {
    let idx = 0n;
    let total = 0n;
    for (let i = M; i >= 0 && x > 0n; i--) {
      if (x >= pow2[i]) {
        idx += cnt[i];
        total += sumExp[i];
        x -= pow2[i];
        total += (x + 1n) * BigInt(i);
        idx += x + 1n;
      }
    }
    return [idx, total];
  }

  function prefixExpSum(k) {
    let lo = 0n;
    let hi = pow2[M];
    while (lo < hi) {
      const mid = (lo + hi + 1n) >> 1n;
      const [idx] = numIdxAndSum(mid);
      if (idx < k) {
        lo = mid;
      } else {
        hi = mid - 1n;
      }
    }
    let [idx, total] = numIdxAndSum(lo);
    let rem = k - idx;
    const x = lo + 1n;
    for (let bit = 0; rem > 0n; bit++) {
      if ((x & pow2[bit]) !== 0n) {
        total += BigInt(bit);
        rem--;
      }
    }
    return total;
  }

  function modPow2(exp, mod) {
    if (mod === 1) return 0;
    let ans = 1;
    let base = 2 % mod;
    while (exp > 0n) {
      if ((exp & 1n) === 1n) ans = (ans * base) % mod;
      base = (base * base) % mod;
      exp >>= 1n;
    }
    return ans;
  }

  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const left = BigInt(queries[i][0]);
    const right = BigInt(queries[i][1]);
    const mod = queries[i][2];
    const exp = prefixExpSum(right + 1n) - prefixExpSum(left);
    ans[i] = modPow2(exp, mod);
  }
  return ans;
};
```

### Go

> 源码：[3145 Find Products of Elements of Big Array.go](./3145%20Find%20Products%20of%20Elements%20of%20Big%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-products-of-elements-of-big-array/description/

const m = 50

var cnt [m + 1]int64
var s [m + 1]int64
var p int64 = 1

func init() {
	cnt[0] = 0
	s[0] = 0
	for i := 1; i <= m; i++ {
		cnt[i] = cnt[i-1]*2 + p
		s[i] = s[i-1]*2 + p*(int64(i)-1)
		p *= 2
	}
}

func numIdxAndSum(x int64) (int64, int64) {
	var idx, totalSum int64
	for x > 0 {
		i := 63 - bits.LeadingZeros64(uint64(x))
		idx += cnt[i]
		totalSum += s[i]
		x -= 1 << i
		totalSum += (x + 1) * int64(i)
		idx += x + 1
	}
	return idx, totalSum
}

func f(i int64) int64 {
	l, r := int64(0), int64(1)<<m
	for l < r {
		mid := (l + r + 1) >> 1
		idx, _ := numIdxAndSum(mid)
		if idx < i {
			l = mid
		} else {
			r = mid - 1
		}
	}

	_, totalSum := numIdxAndSum(l)
	idx, _ := numIdxAndSum(l)
	i -= idx
	x := l + 1
	for j := int64(0); j < i; j++ {
		y := x & -x
		totalSum += int64(bits.TrailingZeros64(uint64(y)))
		x -= y
	}
	return totalSum
}

func qpow(a, n, mod int64) int64 {
	ans := int64(1) % mod
	a = a % mod
	for n > 0 {
		if n&1 == 1 {
			ans = (ans * a) % mod
		}
		a = (a * a) % mod
		n >>= 1
	}
	return ans
}

func findProductsOfElements(queries [][]int64) []int {
	ans := make([]int, len(queries))
	for i, q := range queries {
		left, right, mod := q[0], q[1], q[2]
		power := f(right+1) - f(left)
		ans[i] = int(qpow(2, power, mod))
	}
	return ans
}
```

### Rust

> 源码：[3145 Find Products of Elements of Big Array.rs](./3145%20Find%20Products%20of%20Elements%20of%20Big%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-products-of-elements-of-big-array/description/

impl Solution {
    pub fn find_products_of_elements(queries: Vec<Vec<i64>>) -> Vec<i32> {
        const M: usize = 50;
        let mut cnt = [0i64; M + 1];
        let mut s = [0i64; M + 1];
        let mut p = 1i64;
        for i in 1..=M {
            cnt[i] = cnt[i - 1] * 2 + p;
            s[i] = s[i - 1] * 2 + p * (i as i64 - 1);
            p *= 2;
        }

        let num_idx_and_sum = |mut x: i64| -> (i64, i64) {
            let (mut idx, mut total_sum) = (0i64, 0i64);
            while x > 0 {
                let i = (63 - (x as u64).leading_zeros()) as usize;
                idx += cnt[i];
                total_sum += s[i];
                x -= 1i64 << i;
                total_sum += (x + 1) * (i as i64);
                idx += x + 1;
            }
            (idx, total_sum)
        };

        let f = |i: i64| -> i64 {
            let (mut l, mut r) = (0i64, 1i64 << M);
            while l < r {
                let mid = (l + r + 1) >> 1;
                let (idx, _) = num_idx_and_sum(mid);
                if idx < i {
                    l = mid;
                } else {
                    r = mid - 1;
                }
            }
            let (idx, mut total_sum) = num_idx_and_sum(l);
            let rem = i - idx;
            let mut x = l + 1;
            for _ in 0..rem {
                total_sum += x.trailing_zeros() as i64;
                x &= x - 1;
            }
            total_sum
        };

        let qpow = |mut a: i64, mut n: i64, m: i64| -> i64 {
            let mut ans = 1 % m;
            a %= m;
            while n > 0 {
                if n & 1 == 1 {
                    ans = (ans * a) % m;
                }
                a = (a * a) % m;
                n >>= 1;
            }
            ans
        };

        queries
            .into_iter()
            .map(|q| {
                let (left, right, m) = (q[0], q[1], q[2]);
                let power = f(right + 1) - f(left);
                qpow(2, power, m) as i32
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3145](https://leetcode.cn/problems/find-products-of-elements-of-big-array/description/) · [LeetCode #3145](https://leetcode.com/problems/find-products-of-elements-of-big-array/description/)。
