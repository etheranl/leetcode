# [2999. 统计强大整数的数目 (Count the Number of Powerful Integers)](https://leetcode.cn/problems/count-the-number-of-powerful-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-powerful-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-powerful-integers/description/) | 源码：[JavaScript](./2999%20Count%20the%20Number%20of%20Powerful%20Integers.js) · [Go](./2999%20Count%20the%20Number%20of%20Powerful%20Integers.go) · [Rust](./2999%20Count%20the%20Number%20of%20Powerful%20Integers.rs)

## 题目描述

<p>给你三个整数&nbsp;<code>start</code>&nbsp;，<code>finish</code>&nbsp;和&nbsp;<code>limit</code>&nbsp;。同时给你一个下标从&nbsp;<strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;，表示一个 <strong>正</strong>&nbsp;整数。</p>

<p>如果一个 <strong>正</strong>&nbsp;整数&nbsp;<code>x</code> 末尾部分是&nbsp;<code>s</code>&nbsp;（换句话说，<code>s</code>&nbsp;是 <code>x</code>&nbsp;的 <strong>后缀</strong>），且 <code>x</code>&nbsp;中的每个数位至多是 <code>limit</code>&nbsp;，那么我们称 <code>x</code>&nbsp;是 <strong>强大的</strong>&nbsp;。</p>

<p>请你返回区间&nbsp;<code>[start..finish]</code>&nbsp;内强大整数的&nbsp;<strong>总数目</strong>&nbsp;。</p>

<p>如果一个字符串 <code>x</code>&nbsp;是 <code>y</code>&nbsp;中某个下标开始（<strong>包括</strong>&nbsp;<code>0</code>&nbsp;），到下标为&nbsp;<code>y.length - 1</code>&nbsp;结束的子字符串，那么我们称&nbsp;<code>x</code>&nbsp;是&nbsp;<code>y</code>&nbsp;的一个后缀。比方说，<code>25</code>&nbsp;是&nbsp;<code>5125</code>&nbsp;的一个后缀，但不是&nbsp;<code>512</code>&nbsp;的后缀。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>start = 1, finish = 6000, limit = 4, s = "124"
<b>输出：</b>5
<b>解释：</b>区间 [1..6000] 内的强大数字为 124 ，1124 ，2124 ，3124 和 4124 。这些整数的各个数位都 &lt;= 4 且 "124" 是它们的后缀。注意 5124 不是强大整数，因为第一个数位 5 大于 4 。
这个区间内总共只有这 5 个强大整数。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>start = 15, finish = 215, limit = 6, s = "10"
<b>输出：</b>2
<b>解释：</b>区间 [15..215] 内的强大整数为 110 和 210 。这些整数的各个数位都 &lt;= 6 且 "10" 是它们的后缀。
这个区间总共只有这 2 个强大整数。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>start = 1000, finish = 2000, limit = 4, s = "3000"
<b>输出：</b>0
<b>解释：</b>区间 [1000..2000] 内的整数都小于 3000 ，所以 "3000" 不可能是这个区间内任何整数的后缀。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= start &lt;= finish &lt;= 10<sup>15</sup></code></li>
	<li><code>1 &lt;= limit &lt;= 9</code></li>
	<li><code>1 &lt;= s.length &lt;= floor(log<sub>10</sub>(finish)) + 1</code></li>
	<li><code>s</code>&nbsp;数位中每个数字都小于等于&nbsp;<code>limit</code>&nbsp;。</li>
	<li><code>s</code>&nbsp;不包含任何前导 0 。</li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 统计 $[\textit{start},\textit{finish}]$ 中、每位 $\le \textit{limit}$ 且以 $s$ 为后缀的个数。区间计数化为 $f(\textit{finish})-f(\textit{start}-1)$。数位 DP 按位填写，高位受 $\textit{limit}$ 与上界紧约束，低 $|s|$ 位必须匹配 $s$（紧约束时还须 $s \le$ 上界剩余）。
>
> $t$ 比 $s$ 短则方案为 $0$。记忆化 $(\textit{pos},\textit{lim})$ 即可，上界长度不超过 $16$。

这道题实际上是求在给定区间 $[l,..r]$ 中，满足条件的数的个数。个数与数的位数以及每一位上的数字有关。我们可以用数位 DP 的思路来解决这道题。数位 DP 中，数的大小对复杂度的影响很小。

对于区间 $[l,..r]$ 问题，我们一般会将其转化为 $[1,..r]$ 然后再减去 $[1,..l - 1]$ 的问题，即：

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

对于本题而言，我们求出 $[1, \textit{finish}]$ 中满足条件的数的个数，然后减去 $[1, \textit{start} - 1]$ 中满足条件的数的个数，即可得到答案。

这里我们用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

基本步骤如下：

1. 先将 $\textit{start}$ 和 $\textit{finish}$ 转化为字符串，方便后续的数位 DP。
2. 设计一个函数 $\textit{dfs}(\textit{pos}, \textit{lim})$，表示从第 $\textit{pos}$ 位开始搜索，当前的限制条件为 $\textit{lim}$。
3. 如果最大的数字位数小于 $s$ 的长度，返回 0。
4. 如果当前剩余的数字位数等于 $s$ 的长度，判断当前的数字是否满足条件，返回 1 或 0。
5. 否则，我们计算当前位的上限 $up = \min(\textit{lim} ? t[\textit{pos}] : 9, \textit{limit})$。然后遍历当前位的数字 $i$，从 0 到 $up$，递归调用 $\textit{dfs}(\textit{pos} + 1, \textit{lim} \&\& i = t[\textit{pos}])$，将结果累加到答案中。
6. 如果当前的 $\textit{lim}$ 为 false，则将当前的答案存入缓存中，避免重复计算。
7. 最后返回答案。

答案为区间 $[1, \textit{finish}]$ 中满足条件的数的个数减去区间 $[1, \textit{start} - 1]$ 中满足条件的数的个数。

时间复杂度 $O(D \log M)$，空间复杂度 $O(\log M)$。其中 $M$ 为数字的上限，而 $D = 10$。

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Count integers in $[\textit{start},\textit{finish}]$ whose digits are at most $\textit{limit}$ and that end with $s$. The range is $f(\textit{finish})-f(\textit{start}-1)$. Digit DP fills from the left: high digits respect $\textit{limit}$ and a tight upper bound; the last $|s|$ digits must equal $s$ (and $s$ may not exceed the remaining bound when tight).
>
> If $t$ is shorter than $s$ the count is $0$. Memoize $(\textit{pos},\textit{lim})$; the bound has at most $16$ digits.

This problem is essentially about finding the count of numbers in the given range $[l, .., r]$ that satisfy the conditions. The count depends on the number of digits and the value of each digit. We can solve this problem using the Digit DP approach, where the size of the number has minimal impact on the complexity.

For the range $[l, .., r]$, we typically transform it into two subproblems: $[1, .., r]$ and $[1, .., l - 1]$, i.e.,

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i - \sum_{i=1}^{l-1} \textit{ans}_i
$$

For this problem, we calculate the count of numbers in $[1, \textit{finish}]$ that satisfy the conditions, and subtract the count of numbers in $[1, \textit{start} - 1]$ that satisfy the conditions to get the final answer.

We use memoization to implement Digit DP. Starting from the topmost digit, we recursively calculate the number of valid numbers, accumulate the results layer by layer, and finally return the answer from the starting point.

The basic steps are as follows:

1. Convert $\textit{start}$ and $\textit{finish}$ to strings for easier manipulation in Digit DP.
2. Design a function $\textit{dfs}(\textit{pos}, \textit{lim})$, which represents the count of valid numbers starting from the $\textit{pos}$-th digit, with the current restriction condition $\textit{lim}$.
3. If the maximum number of digits is less than the length of $s$, return 0.
4. If the remaining number of digits equals the length of $s$, check if the current number satisfies the condition and return 1 or 0.
5. Otherwise, calculate the upper limit of the current digit as $up = \min(\textit{lim} ? t[\textit{pos}] : 9, \textit{limit})$. Then iterate through the digits $i$ from 0 to $up$, recursively call $\textit{dfs}(\textit{pos} + 1, \textit{lim} \&\& i = t[\textit{pos}])$, and accumulate the results.
6. If $\textit{lim}$ is false, store the current result in the cache to avoid redundant calculations.
7. Finally, return the result.

The answer is the count of valid numbers in $[1, \textit{finish}]$ minus the count of valid numbers in $[1, \textit{start} - 1]$.

The time complexity is $O(D \log M)$, and the space complexity is $O(\log M)$, where $M$ is the upper limit of the number, and $D = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 start、finish、limit 与后缀 s"]) --> A["转化为前缀差 f(finish) - f(start - 1)"]
    A --> B{"上界串长 小于 s.length?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["数位 DP dfs(pos, lim)：高位受限枚举 0..min(limit, 上界)"]
    D --> E["低位固定匹配 s（紧约束下核验 s ≤ 上界后缀）"]
    E --> Z(["返回差值统计结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2999 Count the Number of Powerful Integers.js](./2999%20Count%20the%20Number%20of%20Powerful%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-powerful-integers/description/
 */

/**
 * @param {number} start
 * @param {number} finish
 * @param {number} limit
 * @param {string} s
 * @return {number}
 */
function numberOfPowerfulInt(start, finish, limit, s) {
    let t = (start - 1).toString();
    let f = Array(20).fill(-1);
    const dfs = (pos, lim)=>{
        if (t.length < s.length) {
            return 0;
        }
        if (!lim && f[pos] !== -1) {
            return f[pos];
        }
        if (t.length - pos === s.length) {
            if (lim) {
                return s <= t.substring(pos) ? 1 : 0;
            }
            return 1;
        }
        let ans = 0;
        const up = Math.min(lim ? +t[pos] : 9, limit);
        for(let i = 0; i <= up; i++){
            ans += dfs(pos + 1, lim && i === +t[pos]);
        }
        if (!lim) {
            f[pos] = ans;
        }
        return ans;
    };
    const a = dfs(0, true);
    t = finish.toString();
    f = Array(20).fill(-1);
    const b = dfs(0, true);
    return b - a;
}
```

### Go

> 源码：[2999 Count the Number of Powerful Integers.go](./2999%20Count%20the%20Number%20of%20Powerful%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-powerful-integers/description/

func numberOfPowerfulInt(start, finish int64, limit int, s string) int64 {
	t := strconv.FormatInt(start-1, 10)
	f := make([]int64, 20)
	for i := range f {
		f[i] = -1
	}

	var dfs func(int, bool) int64
	dfs = func(pos int, lim bool) int64 {
		if len(t) < len(s) {
			return 0
		}
		if !lim && f[pos] != -1 {
			return f[pos]
		}
		if len(t)-pos == len(s) {
			if lim {
				if s <= t[pos:] {
					return 1
				}
				return 0
			}
			return 1
		}

		ans := int64(0)
		up := 9
		if lim {
			up = int(t[pos] - '0')
		}
		up = min(up, limit)
		for i := 0; i <= up; i++ {
			ans += dfs(pos+1, lim && i == int(t[pos]-'0'))
		}
		if !lim {
			f[pos] = ans
		}
		return ans
	}

	a := dfs(0, true)
	t = strconv.FormatInt(finish, 10)
	for i := range f {
		f[i] = -1
	}
	b := dfs(0, true)
	return b - a
}
```

### Rust

> 源码：[2999 Count the Number of Powerful Integers.rs](./2999%20Count%20the%20Number%20of%20Powerful%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-powerful-integers/description/

impl Solution {
    pub fn number_of_powerful_int(start: i64, finish: i64, limit: i32, s: String) -> i64 {
        fn count(x: i64, limit: i32, s: &str) -> i64 {
            let t = x.to_string();
            if t.len() < s.len() {
                return 0;
            }

            let t_bytes: Vec<u8> = t.bytes().collect();
            let mut f = [-1_i64; 20];

            fn dfs(pos: usize, lim: bool, t: &[u8], s: &str, limit: i32, f: &mut [i64; 20]) -> i64 {
                if t.len() < s.len() {
                    return 0;
                }

                if !lim && f[pos] != -1 {
                    return f[pos];
                }

                if t.len() - pos == s.len() {
                    if lim {
                        let suffix = &t[pos..];
                        let suffix_str = String::from_utf8_lossy(suffix);
                        return if suffix_str.as_ref() >= s { 1 } else { 0 };
                    } else {
                        return 1;
                    }
                }

                let mut ans = 0;
                let up = if lim {
                    (t[pos] - b'0').min(limit as u8)
                } else {
                    limit as u8
                };

                for i in 0..=up {
                    let next_lim = lim && i == t[pos] - b'0';
                    ans += dfs(pos + 1, next_lim, t, s, limit, f);
                }

                if !lim {
                    f[pos] = ans;
                }

                ans
            }

            dfs(0, true, &t_bytes, s, limit, &mut f)
        }

        let a = count(start - 1, limit, &s);
        let b = count(finish, limit, &s);
        b - a
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2999](https://leetcode.cn/problems/count-the-number-of-powerful-integers/description/) · [LeetCode #2999](https://leetcode.com/problems/count-the-number-of-powerful-integers/description/)。
