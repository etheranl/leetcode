# [600. 不含连续1的非负整数 (Non-negative Integers without Consecutive Ones)](https://leetcode.cn/problems/non-negative-integers-without-consecutive-ones/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/non-negative-integers-without-consecutive-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/description/) | 源码：[JavaScript](./600%20Non-negative%20Integers%20without%20Consecutive%20Ones.js) · [Go](./600%20Non-negative%20Integers%20without%20Consecutive%20Ones.go) · [Rust](./600%20Non-negative%20Integers%20without%20Consecutive%20Ones.rs)

## 题目描述

<p>给定一个正整数 <code>n</code> ，请你统计在&nbsp;<code>[0, n]</code> 范围的非负整数中，有多少个整数的二进制表示中不存在 <strong>连续的 1 </strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = 5
<strong>输出:</strong> 5
<strong>解释:</strong> 
下面列出范围在 [0, 5] 的非负整数与其对应的二进制表示：
0 : 0
1 : 1
2 : 10
3 : 11
4 : 100
5 : 101
其中，只有整数 3 违反规则（有两个连续的 1 ），其他 5 个满足规则。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 1
<strong>输出:</strong> 2
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> n = 2
<strong>输出:</strong> 3
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 若枚举 $[0, n]$ 并逐个检查二进制是否含连续 $1$，当 $n$ 达到 $10^9$ 时扫描量过大。合法计数只依赖已填位数与前一位是否为 $1$，与具体数值无关。
>
> 因此按二进制从高位向低位填写，状态取 $(i, \textit{pre}, \textit{limit})$：若 $\textit{pre}=1$ 则当前位不能再填 $1$； $\textit{limit}$ 保证不超过 $n$。记忆化后复杂度与位数成正比。

这道题实际上是求在给定区间 $[l,..r]$ 中，数字的二进制表示不包含连续的 $1$ 的个数。个数与数的位数以及每个二进制位上的数字有关。我们可以用数位 DP 的思路来解决这道题。数位 DP 中，数的大小对复杂度的影响很小。

对于区间 $[l,..r]$ 问题，我们一般会将其转化为 $[0,..r]$ 然后再减去 $[0,..l - 1]$ 的问题，即：

$$
\textit{ans} = \sum_{i=0}^{r} \textit{ans}_i -  \sum_{i=0}^{l-1} \textit{ans}_i
$$

不过对于本题而言，我们只需要求出区间 $[0,..r]$ 的值即可。

这里我们用记忆化搜索来实现数位 DP。基本步骤如下：

我们首先获取数字 $n$ 的二进制长度，记为 $m$。然后根据题目信息，我们设计函数 $\textit{dfs}(i, \textit{pre}, \textit{limit})$，其中：

- 数字 $i$ 表示当前搜索到的位置，我们从数字的最高位开始搜索，即二进制字符串的首字符；
- 数字 $\textit{pre}$ 表示上一个数字二进制位上的数字，对于本题， $\textit{pre}$ 的初始值为 $0$；
- 布尔值 $\textit{limit}$ 表示可填的数字的限制，如果无限制，那么可以选择 $[0,1]$，否则，只能选择 $[0, up]$。

函数的执行过程如下：

如果 $i$ 超过了数字 $n$ 的长度，即 $i \lt 0$，说明搜索结束，直接返回 $1$。否则，我们从 $0$ 到 $up$ 枚举位置 $i$ 的数字 $j$，对于每一个 $j$：

- 如果 $\textit{pre}$ 和 $j$ 都为 $1$，说明有连续的 $1$，直接跳过；
- 否则，我们递归到下一层，更新 $\textit{pre}$ 为 $j$，并将 $\textit{limit}$ 更新为 $\textit{limit}$ 与 $j$ 是否等于 $up$ 的逻辑与。

最后，我们将所有递归到下一层的结果累加，即为答案。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为题目给定的正整数。

相似题目：

- [233. 数字 1 的个数](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README.md)
- [357. 统计各位数字都不同的数字个数](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README.md)
- [788. 旋转数字](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README.md)
- [902. 最大为 N 的数字组合](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README.md)
- [1012. 至少有 1 位重复的数字](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README.md)
- [2376. 统计特殊整数](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Enumerating every integer in $[0, n]$ and checking its bits is too slow when $n$ reaches $10^9$. The count of valid numbers depends only on the remaining bits and whether the previous bit is $1$.
>
> Fill bits from high to low with state $(i, \textit{pre}, \textit{limit})$: if $\textit{pre}=1$ the current bit cannot be $1$, and $\textit{limit}$ keeps the prefix at most $n$. Memoization makes the cost linear in the bit length.

This problem essentially asks for the number of numbers in the given range $[l, ..r]$ whose binary representation does not contain consecutive $1$s. The count is related to the number of digits and the value of each binary digit. We can use the concept of Digit DP to solve this problem. In Digit DP, the size of the number has little impact on the complexity.

For the range $[l, ..r]$ problem, we generally convert it to the problem of $[0, ..r]$ and then subtract the result of $[0, ..l - 1]$, i.e.:

$$
\textit{ans} = \sum_{i=0}^{r} \textit{ans}_i -  \sum_{i=0}^{l-1} \textit{ans}_i
$$

However, for this problem, we only need to find the value for the range $[0, ..r]$.

Here, we use memoized search to implement Digit DP. The basic steps are as follows:

First, we get the binary length of the number $n$, denoted as $m$. Then, based on the problem information, we design a function $\textit{dfs}(i, \textit{pre}, \textit{limit})$, where:

- The digit $i$ represents the current position being searched, starting from the highest digit, i.e., the first character of the binary string.
- The digit $\textit{pre}$ represents the digit at the previous binary position. For this problem, the initial value of $\textit{pre}$ is $0$.
- The boolean $\textit{limit}$ indicates whether the digits that can be filled are restricted. If there is no restriction, then we can choose $[0,1]$. Otherwise, we can only choose $[0, up]$.

The function executes as follows:

If $i$ exceeds the length of the number $n$, i.e., $i < 0$, it means the search is over, directly return $1$. Otherwise, we enumerate the digits $j$ from $0$ to $up$ for the position $i$. For each $j$:

- If both $\textit{pre}$ and $j$ are $1$, it means there are consecutive $1$, so we skip it.
- Otherwise, we recurse to the next level, update $\textit{pre}$ to $j$, and update $\textit{limit}$ to the logical AND of $\textit{limit}$ and whether $j$ equals $up$.

Finally, we sum all the results from the recursive calls to the next level, which is the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the given positive integer.

Similar problems:

- [233. Number of Digit One](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README_EN.md)
- [357. Count Numbers with Unique Digits](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README_EN.md)
- [788. Rotated Digits](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README_EN.md)
- [902. Numbers At Most N Given Digit Set](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README_EN.md)
- [1012. Numbers With Repeated Digits](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README_EN.md)
- [2376. Count Special Integers](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["预处理斐波那契 fib 表各长度无连续1个数"]
    A --> B["从高位 bit = 30 向低位 0 扫描 n 二进制位"]
    B --> C{"n 的第 bit 位为 1?"}
    C -->|"否"| D["置 prevBit = 0 后继续"]
    C -->|"是"| E["count += fib[bit], 若 prevBit==1 直接返回 count"]
    E --> F["置 prevBit = 1 后继续"]
    D --> B
    F --> B
    B --> Z(["扫描完整返回 count + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[600 Non-negative Integers without Consecutive Ones.js](./600%20Non-negative%20Integers%20without%20Consecutive%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var findIntegers = function (n) {
  const fib = [1, 2];
  for (let i = 2; i < 32; i++) fib[i] = fib[i - 1] + fib[i - 2];
  let count = 0, prevBit = 0;
  for (let bit = 30; bit >= 0; bit--) {
    if (n & (1 << bit)) {
      count += fib[bit];
      if (prevBit) return count;
      prevBit = 1;
    } else prevBit = 0;
  }
  return count + 1;
};
```

### Go

> 源码：[600 Non-negative Integers without Consecutive Ones.go](./600%20Non-negative%20Integers%20without%20Consecutive%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/description/

func findIntegers(n int) int {
	m := bits.Len(uint(n))
	f := make([][2]int, m)
	for i := range f {
		f[i] = [2]int{-1, -1}
	}
	var dfs func(i, pre int, limit bool) int
	dfs = func(i, pre int, limit bool) int {
		if i < 0 {
			return 1
		}
		if !limit && f[i][pre] != -1 {
			return f[i][pre]
		}
		up := 1
		if limit {
			up = n >> i & 1
		}
		ans := 0
		for j := 0; j <= up; j++ {
			if j == 1 && pre == 1 {
				continue
			}
			ans += dfs(i-1, j, limit && j == up)
		}
		if !limit {
			f[i][pre] = ans
		}
		return ans
	}
	return dfs(m-1, 0, true)
}
```

### Rust

> 源码：[600 Non-negative Integers without Consecutive Ones.rs](./600%20Non-negative%20Integers%20without%20Consecutive%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/description/

impl Solution {
    pub fn find_integers(n: i32) -> i32 {
        let fibonacci = [
            1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1_597, 2_584, 4_181, 6_765, 10_946, 17_711,
            28_657, 46_368, 75_025, 121_393, 196_418, 317_811, 514_229, 832_040, 1_346_269, 2_178_309,
        ];

        let keep_bits = (n & (n >> 1)).leading_zeros();
        let fill_bits = 32 - keep_bits;
        let n = (n & !((1 << fill_bits) - 1)) | i32::checked_shr(0x_5555_5555, keep_bits).unwrap_or(0);
        let mut result = 1;

        for i in 0..32 - n.leading_zeros() {
            if n & (1 << i) != 0 {
                result += fibonacci[i as usize];
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #600](https://leetcode.cn/problems/non-negative-integers-without-consecutive-ones/description/) · [LeetCode #600](https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/description/)。
