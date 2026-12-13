# [2572. 无平方子集计数 (Count the Number of Square-Free Subsets)](https://leetcode.cn/problems/count-the-number-of-square-free-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`位掩码`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-square-free-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-square-free-subsets/description/) | 源码：[JavaScript](./2572%20Count%20the%20Number%20of%20Square-Free%20Subsets.js) · [Go](./2572%20Count%20the%20Number%20of%20Square-Free%20Subsets.go) · [Rust](./2572%20Count%20the%20Number%20of%20Square-Free%20Subsets.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code> 。</p>

<p>如果数组 <code>nums</code> 的子集中的元素乘积是一个 <strong>无平方因子数</strong> ，则认为该子集是一个 <strong>无平方</strong> 子集。</p>

<p><strong>无平方因子数</strong> 是无法被除 <code>1</code> 之外任何平方数整除的数字。</p>

<p>返回数组 <code>nums</code> 中 <strong>无平方</strong> 且 <strong>非空</strong> 的子集数目。因为答案可能很大，返回对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p><code>nums</code> 的 <strong>非空子集</strong> 是可以由删除 <code>nums</code> 中一些元素（可以不删除，但不能全部删除）得到的一个数组。如果构成两个子集时选择删除的下标不同，则认为这两个子集不同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,4,5]
<strong>输出：</strong>3
<strong>解释：</strong>示例中有 3 个无平方子集：
- 由第 0 个元素 [3] 组成的子集。其元素的乘积是 3 ，这是一个无平方因子数。
- 由第 3 个元素 [5] 组成的子集。其元素的乘积是 5 ，这是一个无平方因子数。
- 由第 0 个和第 3 个元素 [3,5] 组成的子集。其元素的乘积是 15 ，这是一个无平方因子数。
可以证明给定数组中不存在超过 3 个无平方子集。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>1
<strong>解释：</strong>示例中有 1 个无平方子集：
- 由第 0 个元素 [1] 组成的子集。其元素的乘积是 1 ，这是一个无平方因子数。
可以证明给定数组中不存在超过 1 个无平方子集。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length&nbsp;&lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 子集乘积无平方因子，空集不计， $\textit{nums}[i]\in[1,30]$。 $2^n$ 在 $n\le 10^3$ 时不可枚举，但取值只有 $30$ 种，且含平方因子的数不能出现。
>
> 不超过 $30$ 的质数共 $10$ 个，子集的质因数集合可用 $10$ 位掩码表示。 $f[\textit{state}]$ 为凑出该掩码的方案数； $1$ 可任意选取，故 $f[0]=2^{\textit{cnt}[1]}$。按 $0$-$1$ 背包从大到小转移每个无平方的 $x$。全部状态之和减去空集即为答案。

注意到题目中 $\textit{nums}[i]$ 的范围为 $[1, 30]$，因此我们可以预处理出所有小于等于 $30$ 的质数，即 $[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]$。

无平方子集中，所有元素的乘积可以表示为一个或多个互不相同的质数的乘积，也即是说，每个质因数最多只能出现一次。因此，我们可以使用一个二进制数来表示一个子集中的质因数，其中二进制数的第 $i$ 位表示质数 $\textit{primes}[i]$ 是否出现在子集中。

我们可以使用状态压缩动态规划的方法来求解本题。设 $f[i]$ 表示二进制数 $i$ 表示的子集中的质因数的乘积为一个或多个互不相同的质数的乘积的方案数。初始时 $f[0]=1$。

我们在 $[2,..30]$ 的范围内枚举一个数 $x$，如果 $x$ 不在 $\textit{nums}$ 中，或者 $x$ 为 $4, 9, 25$ 的倍数，那么我们可以直接跳过。否则，我们可以将 $x$ 的质因数用一个二进制数 $\textit{mask}$ 表示，然后我们从大到小枚举当前的状态 $\textit{state}$，如果 $\textit{state}$ 与 $\textit{mask}$ 按位与的结果为 $\textit{mask}$，那么我们可以从状态 $f[\textit{state} \oplus \textit{mask}]$ 转移到状态 $f[\textit{state}]$，转移方程为 $f[\textit{state}] = f[\textit{state}] + \textit{cnt}[x] \times f[\textit{state} \oplus \textit{mask}]$，其中 $\textit{cnt}[x]$ 表示 $x$ 在 $\textit{nums}$ 中出现的次数。

注意，我们没有从数字 $1$ 开始枚举，因为我们可以选择任意个数字 $1$，加入到无平方子集中。也可以只选择任意个数字 $1$，不加入到无平方子集中，这两种情况都是合法的。那么答案就是 $(\sum_{i=0}^{2^{10}-1} f[i]) - 1$。

时间复杂度 $O(n + C \times M)$，空间复杂度 $O(M)$。其中 $n$ 为 $\textit{nums}$ 的长度；而 $C$ 和 $M$ 分别为题目中 $\textit{nums}[i]$ 的范围和状态的个数，本题中 $C=30$, $M=2^{10}$。

相似题目：

- [1994. 好子集的数目](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1994.The%20Number%20of%20Good%20Subsets/README.md)

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming

> **Thinking**
>
> Count nonempty subsets whose product is square-free. Values lie in $[1,30]$, so $2^n$ is unnecessary: only thirty distinct numbers exist, and any number with a squared factor is forbidden.
>
> Ten primes sit below $30$, so a subset's prime set is a $10$-bit mask. $f[\textit{state}]$ is the number of ways to form that mask; ones may be taken freely, hence $f[0]=2^{\textit{cnt}[1]}$. Each square-free $x$ is a $0$-$1$ item transferred from high masks down. Sum every state and drop the empty subset.

Note that in the problem, the range of $\textit{nums}[i]$ is $[1, 30]$. Therefore, we can preprocess all prime numbers less than or equal to $30$, which are $[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]$.

In the subset without square numbers, the product of all elements can be represented as the product of one or more distinct prime numbers, that is, each prime factor can appear at most once. Therefore, we can use a binary number to represent the prime factors in a subset, where the $i$-th bit of the binary number indicates whether the prime number $\textit{primes}[i]$ appears in the subset.

We can use the method of state compression dynamic programming to solve this problem. Let $f[i]$ represent the number of schemes where the product of prime factors in the subset represented by the binary number $i$ is the product of one or more distinct prime numbers. Initially, $f[0]=1$.

We enumerate a number $x$ in the range $[2,..30]$. If $x$ is not in $\textit{nums}$, or $x$ is a multiple of $4, 9, 25$, then we can skip it directly. Otherwise, we can represent the prime factors of $x$ with a binary number $\textit{mask}$. Then we enumerate the current state $\textit{state}$ from large to small. If the result of $\textit{state}$ and $\textit{mask}$ bitwise AND is $\textit{mask}$, then we can transition from state $f[\textit{state} \oplus \textit{mask}]$ to state $f[\textit{state}]$, the transition equation is $f[\textit{state}] = f[\textit{state}] + \textit{cnt}[x] \times f[\textit{state} \oplus \textit{mask}]$, where $\textit{cnt}[x]$ represents the number of times $x$ appears in $\textit{nums}$.

Note that we did not start enumerating from the number $1$, because we can choose any number of number $1$ and add it to the subset without square numbers. Or we can only choose any number of number $1$ and not add it to the subset without square numbers. Both situations are legal. So the answer is $(\sum_{i=0}^{2^{10}-1} f[i]) - 1$.

The time complexity is $O(n + C \times M)$, and the space complexity is $O(M)$, where $n$ is the length of $\textit{nums}$; and $C$ and $M$ are the range of $\textit{nums}[i]$ and the number of states in the problem, in this problem, $C=30$, $M=2^{10}$.

Similar problems:

- [1994. The Number of Good Subsets](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1994.The%20Number%20of%20Good%20Subsets/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["统计 1 至 30 各数频次并预设 10 个质数表"]
    A --> B["初始化状压数组 f[0] = 2^cnt[1]"]
    B --> C["枚举 2 至 30 内无平方因子的整数 x"]
    C --> D["计算 x 的 10 位质因数状态掩码 mask"]
    D --> E["倒序遍历状态 state，若无交集 state & mask == 0"]
    E --> F["转移 f[state 或 mask] += cnt[x] × f[state]"]
    F --> Z(["累加所有状态方案并减去空集 1 后返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2572 Count the Number of Square-Free Subsets.js](./2572%20Count%20the%20Number%20of%20Square-Free%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-square-free-subsets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function squareFreeSubsets(nums) {
    const primes = [
        2,
        3,
        5,
        7,
        11,
        13,
        17,
        19,
        23,
        29
    ];
    const cnt = Array(31).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    const mod = Math.pow(10, 9) + 7;
    const n = primes.length;
    const f = Array(1 << n).fill(0);
    f[0] = 1;
    for(let i = 0; i < cnt[1]; ++i){
        f[0] = f[0] * 2 % mod;
    }
    for(let x = 2; x < 31; ++x){
        if (cnt[x] === 0 || x % 4 === 0 || x % 9 === 0 || x % 25 === 0) {
            continue;
        }
        let mask = 0;
        for(let i = 0; i < n; ++i){
            if (x % primes[i] === 0) {
                mask |= 1 << i;
            }
        }
        for(let state = (1 << n) - 1; state > 0; --state){
            if ((state & mask) === mask) {
                f[state] = (f[state] + cnt[x] * f[state ^ mask]) % mod;
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < 1 << n; ++i){
        ans = (ans + f[i]) % mod;
    }
    ans -= 1;
    return ans >= 0 ? ans : ans + mod;
}
```

### Go

> 源码：[2572 Count the Number of Square-Free Subsets.go](./2572%20Count%20the%20Number%20of%20Square-Free%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-square-free-subsets/description/

func squareFreeSubsets(nums []int) (ans int) {
	primes := []int{2, 3, 5, 7, 11, 13, 17, 19, 23, 29}
	cnt := [31]int{}
	for _, x := range nums {
		cnt[x]++
	}
	const mod int = 1e9 + 7
	n := 10
	f := make([]int, 1<<n)
	f[0] = 1
	for i := 0; i < cnt[1]; i++ {
		f[0] = f[0] * 2 % mod
	}
	for x := 2; x < 31; x++ {
		if cnt[x] == 0 || x%4 == 0 || x%9 == 0 || x%25 == 0 {
			continue
		}
		mask := 0
		for i, p := range primes {
			if x%p == 0 {
				mask |= 1 << i
			}
		}
		for state := 1<<n - 1; state > 0; state-- {
			if state&mask == mask {
				f[state] = (f[state] + f[state^mask]*cnt[x]) % mod
			}
		}
	}
	ans = -1
	for _, v := range f {
		ans = (ans + v) % mod
	}
	return
}
```

### Rust

> 源码：[2572 Count the Number of Square-Free Subsets.rs](./2572%20Count%20the%20Number%20of%20Square-Free%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-square-free-subsets/description/

impl Solution {
    pub fn square_free_subsets(nums: Vec<i32>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2572](https://leetcode.cn/problems/count-the-number-of-square-free-subsets/description/) · [LeetCode #2572](https://leetcode.com/problems/count-the-number-of-square-free-subsets/description/)。
