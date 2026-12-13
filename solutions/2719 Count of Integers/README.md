# [2719. 统计整数数目 (Count of Integers)](https://leetcode.cn/problems/count-of-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-integers/description/) | 源码：[JavaScript](./2719%20Count%20of%20Integers.js) · [Go](./2719%20Count%20of%20Integers.go) · [Rust](./2719%20Count%20of%20Integers.rs)

## 题目描述

<p>给你两个数字字符串&nbsp;<code>num1</code>&nbsp;和&nbsp;<code>num2</code>&nbsp;，以及两个整数&nbsp;<code>max_sum</code> 和&nbsp;<code>min_sum</code>&nbsp;。如果一个整数&nbsp;<code>x</code>&nbsp;满足以下条件，我们称它是一个好整数：</p>

<ul>
	<li><code>num1 &lt;= x &lt;= num2</code></li>
	<li><code>min_sum &lt;= digit_sum(x) &lt;= max_sum</code>.</li>
</ul>

<p>请你返回好整数的数目。答案可能很大，请返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余后的结果。</p>

<p>注意，<code>digit_sum(x)</code>&nbsp;表示&nbsp;<code>x</code>&nbsp;各位数字之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num1 = "1", num2 = "12", min_sum = 1, max_sum = 8
<b>输出：</b>11
<b>解释：</b>总共有 11 个整数的数位和在 1 到 8 之间，分别是 1,2,3,4,5,6,7,8,10,11 和 12 。所以我们返回 11 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num1 = "1", num2 = "5", min_sum = 1, max_sum = 5
<b>输出：</b>5
<b>解释：</b>数位和在 1 到 5 之间的 5 个整数分别为 1,2,3,4 和 5 。所以我们返回 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1 &lt;= num2 &lt;= 10<sup>22</sup></code></li>
	<li><code>1 &lt;= min_sum &lt;= max_sum &lt;= 400</code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 统计 $[\textit{num1},\textit{num2}]$ 中数位和落在 $[\textit{min\_sum},\textit{max\_sum}]$ 的个数。区间长度可达 $10^{22}$ 量级，枚举整数不可行。
>
> 转化为 $[0,\textit{num2}]$ 与 $[0,\textit{num1}-1]$ 的差。数位 DP 按高位到低位填写，状态为 $(\textit{pos},s,\textit{limit})$：已放位数、当前数位和、是否贴上界。末位时判断 $s$ 是否落在给定闭区间，记忆化后对 $10^9+7$ 取模。

题目实际上求的是区间 $[\textit{num1},..\textit{num2}]$ 中，数位和在 $[\textit{min\_sum},..\textit{max\_sum}]$ 的数的个数。对于这种区间 $[l,..r]$ 的问题，我们可以考虑转化为求 $[1,..r]$ 和 $[1,..l-1]$ 的答案，然后相减即可。

对于 $[1,..r]$ 的答案，我们可以使用数位 DP 来求解。我们设计一个函数 $\textit{dfs}(\textit{pos}, s, \textit{limit})$ 表示当前处理到第 $\textit{pos}$ 位，数位和为 $s$，当前数是否有上界限制 $\textit{limit}$ 的方案数。其中 $\textit{pos}$ 从高到低枚举。

对于 $\textit{dfs}(\textit{pos}, s, \textit{limit})$，我们可以枚举当前数位 $i$ 的值，然后递归计算 $\textit{dfs}(\textit{pos}+1, s+i, \textit{limit} \land i = up)$，其中 $up$ 表示当前数位的上界。如果 $\textit{limit}$ 为真，那么 $up$ 就是当前数位的上界，否则 $up$ 为 $9$。如果 $\textit{pos}$ 大于等于 $\textit{num}$ 的长度，那么我们就可以判断 $s$ 是否在 $[\textit{min\_sum},..\textit{max\_sum}]$ 的范围内，如果在就返回 $1$，否则返回 $0$。

时间复杂度 $O(10\textit{nmax\_sum})$，空间复杂度 $O(\textit{nmax\_sum})$。其中 $n$ 表示 $\textit{num}$ 的长度。

相似题目：

- [2801. 统计范围内的步进数字数目](https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2801.Count%20Stepping%20Numbers%20in%20Range/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Count integers in $[\textit{num1},\textit{num2}]$ whose digit sums lie in $[\textit{min\_sum},\textit{max\_sum}]$. The interval can be as long as $10^{22}$, so enumeration is impossible.
>
> Subtract the answer for $[0,\textit{num1}-1]$ from $[0,\textit{num2}]$. A digit DP walks from the high end with state $(\textit{pos},s,\textit{limit})$ — position, digit sum, and whether we are against the upper bound. At the end we test the sum interval and reduce modulo $10^9+7$.

The problem is actually asking for the number of integers in the range $[\textit{num1},..\textit{num2}]$ whose digit sum is in the range $[\textit{min\_sum},..\textit{max\_sum}]$. For this kind of range $[l,..r]$ problem, we can consider transforming it into finding the answers for $[1,..r]$ and $[1,..l-1]$, and then subtracting the latter from the former.

For the answer to $[1,..r]$, we can use digit DP to solve it. We design a function $\textit{dfs}(\textit{pos}, s, \textit{limit})$, which represents the number of schemes when we are currently processing the $\textit{pos}$th digit, the digit sum is $s$, and whether the current number has an upper limit $\textit{limit}$. Here, $\textit{pos}$ is enumerated from high to low.

For $\textit{dfs}(\textit{pos}, s, \textit{limit})$, we can enumerate the value of the current digit $i$, and then recursively calculate $\textit{dfs}(\textit{pos}+1, s+i, \textit{limit} \land i = up)$, where $up$ represents the upper limit of the current digit. If $\textit{limit}$ is true, then $up$ is the upper limit of the current digit, otherwise $up$ is $9$. If $\textit{pos}$ is greater than or equal to the length of $\textit{num}$, then we can judge whether $s$ is in the range $[\textit{min\_sum},..\textit{max\_sum}]$. If it is, return $1$, otherwise return $0$.

The time complexity is $O(10\textit{nmax\_sum})$, and the space complexity is $O(\textit{nmax\_sum})$, where $n$ represents the length of $\textit{num}$.

Similar problems:

- [2801. Count Stepping Numbers in Range](https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2801.Count%20Stepping%20Numbers%20in%20Range/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上下界 num1, num2 与数位和区间"]) --> A["转化为 count(num2) - count(num1 - 1)"]
    A --> B["记忆化数位 DFS 状态 (pos, sum, limit)"]
    B --> C{"pos == len?"}
    C -->|"是"| D["返回 sum ≥ min_sum ? 1 : 0"]
    C -->|"否"| E["枚举当前位 d（剪枝 sum + d 大于 max_sum）并累加转移"]
    E --> Z(["取模返回区间合法整数总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2719 Count of Integers.js](./2719%20Count%20of%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-integers/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @param {number} min_sum
 * @param {number} max_sum
 * @return {number}
 */
function count(num1, num2, min_sum, max_sum) {
    const mod = 1e9 + 7;
    const f = Array.from({
        length: 23
    }, ()=>Array(220).fill(-1));
    let num = num2;
    const dfs = (pos, s, limit)=>{
        if (pos >= num.length) {
            return s >= min_sum && s <= max_sum ? 1 : 0;
        }
        if (!limit && f[pos][s] !== -1) {
            return f[pos][s];
        }
        let ans = 0;
        const up = limit ? +num[pos] : 9;
        for(let i = 0; i <= up; i++){
            ans = (ans + dfs(pos + 1, s + i, limit && i === up)) % mod;
        }
        if (!limit) {
            f[pos][s] = ans;
        }
        return ans;
    };
    const a = dfs(0, 0, true);
    num = (BigInt(num1) - 1n).toString();
    f.forEach((v)=>v.fill(-1));
    const b = dfs(0, 0, true);
    return (a - b + mod) % mod;
}
```

### Go

> 源码：[2719 Count of Integers.go](./2719%20Count%20of%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/count-of-integers/description/

func count(num1 string, num2 string, min_sum int, max_sum int) int {
	const mod = 1e9 + 7
	f := [23][220]int{}
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	num := num2
	var dfs func(int, int, bool) int
	dfs = func(pos, s int, limit bool) int {
		if pos >= len(num) {
			if s >= min_sum && s <= max_sum {
				return 1
			}
			return 0
		}
		if !limit && f[pos][s] != -1 {
			return f[pos][s]
		}
		var ans int
		up := 9
		if limit {
			up = int(num[pos] - '0')
		}
		for i := 0; i <= up; i++ {
			ans = (ans + dfs(pos+1, s+i, limit && i == up)) % mod
		}
		if !limit {
			f[pos][s] = ans
		}
		return ans
	}
	a := dfs(0, 0, true)
	t := []byte(num1)
	for i := len(t) - 1; i >= 0; i-- {
		if t[i] != '0' {
			t[i]--
			break
		}
		t[i] = '9'
	}
	num = string(t)
	f = [23][220]int{}
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	b := dfs(0, 0, true)
	return (a - b + mod) % mod
}
```

### Rust

> 源码：[2719 Count of Integers.rs](./2719%20Count%20of%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-integers/description/

impl Solution {
    pub fn count(num1: String, num2: String, min_sum: i32, max_sum: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2719](https://leetcode.cn/problems/count-of-integers/description/) · [LeetCode #2719](https://leetcode.com/problems/count-of-integers/description/)。
