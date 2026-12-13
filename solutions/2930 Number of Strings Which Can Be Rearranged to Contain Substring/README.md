# [2930. 重新排列后包含指定子字符串的字符串数目 (Number of Strings Which Can Be Rearranged to Contain Substring)](https://leetcode.cn/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/) | 源码：[JavaScript](./2930%20Number%20of%20Strings%20Which%20Can%20Be%20Rearranged%20to%20Contain%20Substring.js) · [Go](./2930%20Number%20of%20Strings%20Which%20Can%20Be%20Rearranged%20to%20Contain%20Substring.go) · [Rust](./2930%20Number%20of%20Strings%20Which%20Can%20Be%20Rearranged%20to%20Contain%20Substring.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;。</p>

<p>如果一个字符串&nbsp;<code>s</code>&nbsp;只包含小写英文字母，<strong>且</strong>&nbsp;将 <code>s</code>&nbsp;的字符重新排列后，新字符串包含&nbsp;<strong>子字符串</strong>&nbsp;<code>"leet"</code> ，那么我们称字符串 <code>s</code>&nbsp;是一个 <strong>好</strong>&nbsp;字符串。</p>

<p>比方说：</p>

<ul>
	<li>字符串&nbsp;<code>"lteer"</code>&nbsp;是好字符串，因为重新排列后可以得到&nbsp;<code>"leetr"</code>&nbsp;。</li>
	<li><code>"letl"</code>&nbsp;不是好字符串，因为无法重新排列并得到子字符串&nbsp;<code>"leet"</code>&nbsp;。</li>
</ul>

<p>请你返回长度为 <code>n</code>&nbsp;的好字符串 <strong>总</strong>&nbsp;数目。</p>

<p>由于答案可能很大，将答案对<strong>&nbsp;</strong><code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><strong>子字符串</strong>&nbsp;是一个字符串中一段连续的字符序列。</p>

<div class="notranslate" style="all: initial;">&nbsp;</div>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 4
<b>输出：</b>12
<b>解释：</b>总共有 12 个字符串重新排列后包含子字符串 "leet" ："eelt" ，"eetl" ，"elet" ，"elte" ，"etel" ，"etle" ，"leet" ，"lete" ，"ltee" ，"teel" ，"tele" 和 "tlee" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 10
<b>输出：</b>83943898
<b>解释：</b>长度为 10 的字符串重新排列后包含子字符串 "leet" 的方案数为 526083947580 。所以答案为 526083947580 % (10<sup>9</sup> + 7) = 83943898 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 长度为 $n$ 的小写串经重排后须能含 $\textit{leet}$，即字母表至少 $1$ 个 $l$、 $2$ 个 $e$、 $1$ 个 $t$。直接构造满足计数的串再乘排列会重复。按位填写并记录三者是否已凑齐，状态数为 $n \times 2 \times 3 \times 2$。
>
> $\textit{dfs}(i,l,e,t)$ 对剩余长度枚举：放其他字母、 $l$、 $e$ 或 $t$，上界分别截断到 $1,2,1$。 $n \le 10^5$ 时记忆化次数与状态同阶，再乘常数字母选择。

我们设计一个函数 $\textit{dfs}(i, l, e, t)$，表示当前剩余字符串长度为 $i$，且已至少有 $l$ 个字符 `'l'`, $e$ 个字符 `'e'` 和 $t$ 个字符 `'t'`，构成的字符串是一个好字符串的方案数。那么答案为 $\textit{dfs}(n, 0, 0, 0)$。

函数 $\textit{dfs}(i, l, e, t)$ 的执行逻辑如下：

如果 $i = 0$，说明当前字符串已经构造完毕，如果 $l = 1$, $e = 2$ 且 $t = 1$，说明当前字符串是一个好字符串，返回 $1$，否则返回 $0$。

否则，我们可以考虑在当前位置添加除 `'l'`, `'e'`, `'t'` 以外的任意一个小写字母，一共有 $23$ 种，那么此时得到的方案数为 $\textit{dfs}(i - 1, l, e, t) \times 23$。

我们也可以考虑在当前位置添加 `'l'`，此时得到的方案数为 $\textit{dfs}(i - 1, \min(1, l + 1), e, t)$。同理，添加 `'e'` 和 `'t'` 的方案数分别为 $\textit{dfs}(i - 1, l, \min(2, e + 1), t)$ 和 $\textit{dfs}(i - 1, l, e, \min(1, t + 1))$。累加起来，并对 $10^9 + 7$ 取模，即可得到 $\textit{dfs}(i, l, e, t)$ 的值。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A length-$n$ lowercase string must be rearrangeable to contain $\textit{leet}$, i.e. at least one $l$, two $e$, and one $t$. Building counted strings and multiplying by permutations overcounts. Filling positions while tracking whether those three quotas are met uses $n \times 2 \times 3 \times 2$ states.
>
> $\textit{dfs}(i,l,e,t)$ tries “other”, $l$, $e$, or $t$, capping the last three at $1,2,1$. For $n \le 10^5$ the memo size matches the state space.

We design a function $\textit{dfs}(i, l, e, t)$, which represents the number of good strings that can be formed when the remaining string length is $i$, and there are at least $l$ characters 'l', $e$ characters 'e' and $t$ characters 't'. The answer is $\textit{dfs}(n, 0, 0, 0)$.

The execution logic of the function $\textit{dfs}(i, l, e, t)$ is as follows:

If $i = 0$, it means that the current string has been constructed. If $l = 1$, $e = 2$ and $t = 1$, it means that the current string is a good string, return $1$, otherwise return $0$.

Otherwise, we can consider adding any lowercase letter other than 'l', 'e', 't' at the current position, there are 23 in total, so the number of schemes obtained at this time is $\textit{dfs}(i - 1, l, e, t) \times 23$.

We can also consider adding 'l' at the current position, and the number of schemes obtained at this time is $\textit{dfs}(i - 1, \min(1, l + 1), e, t)$. Similarly, the number of schemes for adding 'e' and 't' are $\textit{dfs}(i - 1, l, \min(2, e + 1), t)$ and $\textit{dfs}(i - 1, l, e, \min(1, t + 1))$ respectively. Add them up and take the modulus of $10^9 + 7$ to get the value of $\textit{dfs}(i, l, e, t)$.

To avoid repeated calculations, we can use memoization search.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串长度 n"]) --> A["建记忆化表 f[n+1][2][3][2]"]
    A --> B["执行 dfs(i, l, e, t) 按位填字母"]
    B --> C{"剩余长度 i == 0?"}
    C -->|"是"| D["判断是否凑齐 l=1, e=2, t=1"]
    C -->|"否"| E["枚举放其他 23 字母或 l, e, t 并截断计数"]
    E --> F["累加方案数取模并缓存"]
    D --> Z(["返回 dfs(n, 0, 0, 0)"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2930 Number of Strings Which Can Be Rearranged to Contain Substring.js](./2930%20Number%20of%20Strings%20Which%20Can%20Be%20Rearranged%20to%20Contain%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function stringCount(n) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: 2
        }, ()=>Array.from({
                length: 3
            }, ()=>Array.from({
                    length: 2
                }, ()=>-1))));
    const dfs = (i, l, e, t)=>{
        if (i === 0) {
            return l === 1 && e === 2 && t === 1 ? 1 : 0;
        }
        if (f[i][l][e][t] !== -1) {
            return f[i][l][e][t];
        }
        const a = dfs(i - 1, l, e, t) * 23 % mod;
        const b = dfs(i - 1, Math.min(1, l + 1), e, t);
        const c = dfs(i - 1, l, Math.min(2, e + 1), t);
        const d = dfs(i - 1, l, e, Math.min(1, t + 1));
        return f[i][l][e][t] = (a + b + c + d) % mod;
    };
    return dfs(n, 0, 0, 0);
}
```

### Go

> 源码：[2930 Number of Strings Which Can Be Rearranged to Contain Substring.go](./2930%20Number%20of%20Strings%20Which%20Can%20Be%20Rearranged%20to%20Contain%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/

func stringCount(n int) int {
	const mod int = 1e9 + 7
	f := make([][2][3][2]int, n+1)
	for i := range f {
		for j := range f[i] {
			for k := range f[i][j] {
				for l := range f[i][j][k] {
					f[i][j][k][l] = -1
				}
			}
		}
	}
	var dfs func(i, l, e, t int) int
	dfs = func(i, l, e, t int) int {
		if i == 0 {
			if l == 1 && e == 2 && t == 1 {
				return 1
			}
			return 0
		}
		if f[i][l][e][t] == -1 {
			a := dfs(i-1, l, e, t) * 23 % mod
			b := dfs(i-1, min(1, l+1), e, t)
			c := dfs(i-1, l, min(2, e+1), t)
			d := dfs(i-1, l, e, min(1, t+1))
			f[i][l][e][t] = (a + b + c + d) % mod
		}
		return f[i][l][e][t]
	}
	return dfs(n, 0, 0, 0)
}
```

### Rust

> 源码：[2930 Number of Strings Which Can Be Rearranged to Contain Substring.rs](./2930%20Number%20of%20Strings%20Which%20Can%20Be%20Rearranged%20to%20Contain%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/

impl Solution {
    pub fn string_count(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut dp = [[[0i64; 2]; 3]; 2];
        dp[1][2][1] = 1;
        for _ in 0..n {
            let mut next = [[[0i64; 2]; 3]; 2];
            for l in 0..2 {
                for e in 0..3 {
                    for t in 0..2 {
                        let a = dp[l][e][t] * 23 % MOD;
                        let b = dp[1.min(l + 1)][e][t];
                        let c = dp[l][2.min(e + 1)][t];
                        let d = dp[l][e][1.min(t + 1)];
                        next[l][e][t] = (a + b + c + d) % MOD;
                    }
                }
            }
            dp = next;
        }
        dp[0][0][0] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2930](https://leetcode.cn/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/) · [LeetCode #2930](https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/)。
