# [2801. 统计范围内的步进数字数目 (Count Stepping Numbers in Range)](https://leetcode.cn/problems/count-stepping-numbers-in-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-stepping-numbers-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-stepping-numbers-in-range/description/) | 源码：[JavaScript](./2801%20Count%20Stepping%20Numbers%20in%20Range.js) · [Go](./2801%20Count%20Stepping%20Numbers%20in%20Range.go) · [Rust](./2801%20Count%20Stepping%20Numbers%20in%20Range.rs)

## 题目描述

<p>给你两个正整数&nbsp;<code>low</code> 和&nbsp;<code>high</code>&nbsp;，都用字符串表示，请你统计闭区间 <code>[low, high]</code>&nbsp;内的 <strong>步进数字</strong>&nbsp;数目。</p>

<p>如果一个整数相邻数位之间差的绝对值都 <strong>恰好</strong>&nbsp;是 <code>1</code>&nbsp;，那么这个数字被称为 <strong>步进数字</strong>&nbsp;。</p>

<p>请你返回一个整数，表示闭区间&nbsp;<code>[low, high]</code>&nbsp;之间步进数字的数目。</p>

<p>由于答案可能很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><b>注意：</b>步进数字不能有前导 0 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>low = "1", high = "11"
<b>输出：</b>10
<strong>解释：</strong>区间 [1,11] 内的步进数字为 1 ，2 ，3 ，4 ，5 ，6 ，7 ，8 ，9 和 10 。总共有 10 个步进数字。所以输出为 10 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>low = "90", high = "101"
<b>输出：</b>2
<strong>解释：</strong>区间 [90,101] 内的步进数字为 98 和 101 。总共有 2 个步进数字。所以输出为 2 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= int(low) &lt;= int(high) &lt; 10<sup>100</sup></code></li>
	<li><code>1 &lt;= low.length, high.length &lt;= 100</code></li>
	<li><code>low</code> 和&nbsp;<code>high</code>&nbsp;只包含数字。</li>
	<li><code>low</code> 和&nbsp;<code>high</code>&nbsp;都不含前导 0 。</li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> $\textit{low}$ 与 $\textit{high}$ 以数字串给出，直接枚举区间内每个整数并检查相邻数位之差是否为 $1$，在位数很大时不可行。区间计数可改为 $F(\textit{high})-F(\textit{low}-1)$。步进数只约束相邻数位，与具体数值无关，适合数位 DP。按位置 $\textit{pos}$、前一位 $\textit{pre}$、前导零 $\textit{lead}$ 与上界 $\textit{limit}$ 记忆化：前导零不参与相邻比较，非前导零仅当尚无前一位或 $|i-\textit{pre}|=1$ 时转移。

我们注意到，题目求的是区间 $[\textit{low}, \textit{high}]$ 内的步进数的个数，对于这种区间 $[l,..r]$ 的问题，我们通常可以考虑转化为求 $[1, r]$ 和 $[1, l-1]$ 的答案，然后相减即可。另外，题目中只涉及到不同数位之间的关系，而不涉及具体的数值，因此我们可以考虑使用数位 DP 来解决。

我们设计一个函数 $\textit{dfs}(\textit{pos}, \textit{pre}, \textit{lead}, \textit{limit})$，表示当前处理到第 $\textit{pos}$ 位，前一位数字是 $\textit{pre}$，当前数字是否只包含前导零 $\textit{lead}$，当前数字是否达到上界 $\textit{limit}$ 的方案数。其中，而 $\textit{pos}$ 的范围是 $[0, \textit{len}(\textit{num}))$。

函数 $\textit{dfs}(\textit{pos}, \textit{pre}, \textit{lead}, \textit{limit})$ 的执行逻辑如下：

如果 $\textit{pos}$ 超出了 $\textit{num}$ 的长度，说明我们已经处理完了所有数位，如果此时 $\textit{lead}$ 为真，说明当前数字只包含前导零，不是一个合法的数字，我们可以返回 $0$ 表示方案数为 $0$；否则我们返回 $1$ 表示方案数为 $1$。

否则，我们计算得到当前数位的上界 $up$，然后在 $[0,..up]$ 范围内枚举当前数位的数字 $i$：

- 如果 $i=0$ 且 $\textit{lead}$ 为真，说明当前数字只包含前导零，我们递归计算 $\textit{dfs}(\textit{pos}+1,\textit{pre}, \textit{true}, \textit{limit}\ \text{and}\ i=up)$ 的值并累加到答案中；
- 否则，如果 $\textit{pre}$ 为 $-1$，或者 $i$ 和 $\textit{pre}$ 之间的差的绝对值为 $1$，说明当前数字是一个合法的步进数，我们递归计算 $\textit{dfs}(\textit{pos}+1,i, \textit{false}, \textit{limit}\ \text{and}\ i=up)$ 的值并累加到答案中。

最终我们返回答案。

在主函数中，我们分别计算 $[1, \textit{high}]$ 和 $[1, \textit{low}-1]$ 的答案 $a$ 和 $b$，最终答案为 $a-b$。注意答案的取模运算。

时间复杂度 $O(|\Sigma|^2 \log M)$，空间复杂度 $O(|\Sigma| \log M)$。其中 $M$ 表示 $\textit{high}$ 数字的大小，而 $|\Sigma|$ 表示数字集合。

相似题目：

- [2719. 统计整数数目](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2719.Count%20of%20Integers/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> $\textit{low}$ and $\textit{high}$ are given as digit strings, so enumerating every integer in the range is infeasible. The count on $[\textit{low},\textit{high}]$ equals $F(\textit{high})-F(\textit{low}-1)$. A stepping number only constrains adjacent digits, which is a standard digit-DP setting. We memoize on position $\textit{pos}$, previous digit $\textit{pre}$, leading-zero flag $\textit{lead}$, and upper-bound flag $\textit{limit}$: leading zeros skip the adjacency check, and a nonzero digit $i$ is allowed only when there is no previous digit or $|i-\textit{pre}|=1$.

We notice that the problem is asking for the number of stepping numbers in the interval $[\textit{low}, \textit{high}]$. For such an interval $[l,..r]$ problem, we can usually consider transforming it into finding the answers for $[1, r]$ and $[1, l-1]$, and then subtracting the latter from the former. Moreover, the problem only involves the relationship between different digits, not the specific values, so we can consider using Digit DP to solve it.

We design a function $\textit{dfs}(\textit{pos}, \textit{pre}, \textit{lead}, \textit{limit})$, which represents the number of schemes when we are currently processing the $\textit{pos}$-th digit, the previous digit is $\textit{pre}$, whether the current number only contains leading zeros is $\textit{lead}$, and whether the current number has reached the upper limit is $\textit{limit}$. The range of $\textit{pos}$ is $[0, \textit{len}(\textit{num}))$.

The execution logic of the function $\textit{dfs}(\textit{pos}, \textit{pre}, \textit{lead}, \textit{limit})$ is as follows:

If $\textit{pos}$ exceeds the length of $\textit{num}$, it means that we have processed all the digits. If $\textit{lead}$ is true at this time, it means that the current number only contains leading zeros and is not a valid number. We can return $0$ to indicate that the number of schemes is $0$; otherwise, we return $1$ to indicate that the number of schemes is $1$.

Otherwise, we calculate the upper limit $up$ of the current digit, and then enumerate the digit $i$ in the range $[0,..up]$:

- If $i=0$ and $\textit{lead}$ is true, it means that the current number only contains leading zeros. We recursively calculate the value of $\textit{dfs}(\textit{pos}+1,\textit{pre}, \textit{true}, \textit{limit}\ \text{and}\ i=up)$ and add it to the answer.
- Otherwise, if $\textit{pre}$ is $-1$, or the absolute difference between $i$ and $\textit{pre}$ is $1$, it means that the current number is a valid stepping number. We recursively calculate the value of $\textit{dfs}(\textit{pos}+1,i, \textit{false}, \textit{limit}\ \text{and}\ i=up)$ and add it to the answer.

Finally, we return the answer.

In the main function, we calculate the answers $a$ and $b$ for $[1, \textit{high}]$ and $[1, \textit{low}-1]$ respectively. The final answer is $a-b$. Note the modulo operation of the answer.

The time complexity is $O(|\Sigma|^2 \log M)$, and the space complexity is $O(|\Sigma| \log M)$, where $M$ represents the size of the number $\textit{high}$, and $|\Sigma|$ represents the digit set.

Similar problems:

- [2719. Count of Integers](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2719.Count%20of%20Integers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 low 与 high"]) --> A["区间计数转化为 F(high) 减 F(low 减 1)"]
    A --> B["定义 dfs(pos, pre, lead, limit) 与记忆化数组 f"]
    B --> C{"当前为前导零 lead?"}
    C -->|"是"| D["枚举下一位 d，继续前导零或开启新数"]
    C -->|"否"| E["仅枚举与 pre 差值为 1 的数位 d"]
    D --> F["累加合法方案数并取模 1e9+7"]
    E --> F
    F --> Z(["返回两界相减结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2801 Count Stepping Numbers in Range.js](./2801%20Count%20Stepping%20Numbers%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-stepping-numbers-in-range/description/
 */

/**
 * @param {string} low
 * @param {string} high
 * @return {number}
 */
function countSteppingNumbers(low, high) {
    const mod = 1e9 + 7;
    const m = high.length;
    let f = Array(m + 1).fill(0).map(()=>Array(10).fill(-1));
    let num = high;
    const dfs = (pos, pre, lead, limit)=>{
        if (pos >= num.length) {
            return lead ? 0 : 1;
        }
        if (!lead && !limit && f[pos][pre] !== -1) {
            return f[pos][pre];
        }
        let ans = 0;
        const up = limit ? +num[pos] : 9;
        for(let i = 0; i <= up; i++){
            if (i == 0 && lead) {
                ans += dfs(pos + 1, pre, true, limit && i == up);
            } else if (pre == -1 || Math.abs(pre - i) == 1) {
                ans += dfs(pos + 1, i, false, limit && i == up);
            }
            ans %= mod;
        }
        if (!lead && !limit) {
            f[pos][pre] = ans;
        }
        return ans;
    };
    const a = dfs(0, -1, true, true);
    num = (BigInt(low) - 1n).toString();
    f = Array(m + 1).fill(0).map(()=>Array(10).fill(-1));
    const b = dfs(0, -1, true, true);
    return (a - b + mod) % mod;
}
```

### Go

> 源码：[2801 Count Stepping Numbers in Range.go](./2801%20Count%20Stepping%20Numbers%20in%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-stepping-numbers-in-range/description/

func countSteppingNumbers(low string, high string) int {
	const mod = 1e9 + 7
	f := [110][10]int{}
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	num := high
	var dfs func(int, int, bool, bool) int
	dfs = func(pos, pre int, lead bool, limit bool) int {
		if pos >= len(num) {
			if lead {
				return 0
			}
			return 1
		}
		if !lead && !limit && f[pos][pre] != -1 {
			return f[pos][pre]
		}
		var ans int
		up := 9
		if limit {
			up = int(num[pos] - '0')
		}
		for i := 0; i <= up; i++ {
			if i == 0 && lead {
				ans += dfs(pos+1, pre, true, limit && i == up)
			} else if pre == -1 || abs(pre-i) == 1 {
				ans += dfs(pos+1, i, false, limit && i == up)
			}
			ans %= mod
		}
		if !lead && !limit {
			f[pos][pre] = ans
		}
		return ans
	}
	a := dfs(0, -1, true, true)
	t := []byte(low)
	for i := len(t) - 1; i >= 0; i-- {
		if t[i] != '0' {
			t[i]--
			break
		}
		t[i] = '9'
	}
	num = string(t)
	f = [110][10]int{}
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	b := dfs(0, -1, true, true)
	return (a - b + mod) % mod
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2801 Count Stepping Numbers in Range.rs](./2801%20Count%20Stepping%20Numbers%20in%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-stepping-numbers-in-range/description/

impl Solution {
    pub fn count_stepping_numbers(low: String, high: String) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn count_le(num: &[u8]) -> i64 {
            fn dfs(
                pos: usize,
                pre: i32,
                lead: bool,
                limit: bool,
                num: &[u8],
                memo: &mut [[i64; 10]],
            ) -> i64 {
                if pos >= num.len() {
                    return if lead { 0 } else { 1 };
                }
                if !lead && !limit && memo[pos][pre as usize] != -1 {
                    return memo[pos][pre as usize];
                }
                let up = if limit { (num[pos] - b'0') as i32 } else { 9 };
                let mut ans = 0i64;
                for i in 0..=up {
                    if i == 0 && lead {
                        ans = (ans + dfs(pos + 1, pre, true, limit && i == up, num, memo)) % MOD;
                    } else if pre == -1 || (pre - i).abs() == 1 {
                        ans = (ans + dfs(pos + 1, i, false, limit && i == up, num, memo)) % MOD;
                    }
                }
                if !lead && !limit {
                    memo[pos][pre as usize] = ans;
                }
                ans
            }

            let mut memo = vec![[-1i64; 10]; num.len()];
            dfs(0, -1, true, true, num, &mut memo)
        }

        let a = count_le(high.as_bytes());
        let mut t = low.into_bytes();
        for b in t.iter_mut().rev() {
            if *b != b'0' {
                *b -= 1;
                break;
            }
            *b = b'9';
        }
        let b = count_le(&t);
        ((a - b + MOD) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2801](https://leetcode.cn/problems/count-stepping-numbers-in-range/description/) · [LeetCode #2801](https://leetcode.com/problems/count-stepping-numbers-in-range/description/)。
