# [2827. 范围中美丽整数的数目 (Number of Beautiful Integers in the Range)](https://leetcode.cn/problems/number-of-beautiful-integers-in-the-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-beautiful-integers-in-the-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/description/) | 源码：[JavaScript](./2827%20Number%20of%20Beautiful%20Integers%20in%20the%20Range.js) · [Go](./2827%20Number%20of%20Beautiful%20Integers%20in%20the%20Range.go) · [Rust](./2827%20Number%20of%20Beautiful%20Integers%20in%20the%20Range.rs)

## 题目描述

<p>给你正整数&nbsp;<code>low</code>&nbsp;，<code>high</code>&nbsp;和&nbsp;<code>k</code>&nbsp;。</p>

<p>如果一个数满足以下两个条件，那么它是 <strong>美丽的</strong>&nbsp;：</p>

<ul>
	<li>偶数数位的数目与奇数数位的数目相同。</li>
	<li>这个整数可以被&nbsp;<code>k</code>&nbsp;整除。</li>
</ul>

<p>请你返回范围&nbsp;<code>[low, high]</code>&nbsp;中美丽整数的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>low = 10, high = 20, k = 3
<b>输出：</b>2
<b>解释：</b>给定范围中有 2 个美丽数字：[12,18]
- 12 是美丽整数，因为它有 1 个奇数数位和 1 个偶数数位，而且可以被 k = 3 整除。
- 18 是美丽整数，因为它有 1 个奇数数位和 1 个偶数数位，而且可以被 k = 3 整除。
以下是一些不是美丽整数的例子：
- 16 不是美丽整数，因为它不能被 k = 3 整除。
- 15 不是美丽整数，因为它的奇数数位和偶数数位的数目不相等。
给定范围内总共有 2 个美丽整数。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>low = 1, high = 10, k = 1
<b>输出：</b>1
<b>解释：</b>给定范围中有 1 个美丽数字：[10]
- 10 是美丽整数，因为它有 1 个奇数数位和 1 个偶数数位，而且可以被 k = 1 整除。
给定范围内总共有 1 个美丽整数。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>low = 5, high = 5, k = 2
<b>输出：</b>0
<b>解释：</b>给定范围中有 0 个美丽数字。
- 5 不是美丽整数，因为它的奇数数位和偶数数位的数目不相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt; low &lt;= high &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt; k &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 美丽整数要求偶数位与奇数位个数相等且能被 $k$ 整除，区间上界很大，不宜枚举。化为 $F(\textit{high})-F(\textit{low}-1)$ 后做数位 DP：余数 $\textit{mod}$、奇偶个数差 $\textit{diff}$（以 $10$ 为偏移避免负数）、前导零与上界。前导零不计入奇偶差。

我们注意到，题目求的是区间 $[\textit{low}, \textit{high}]$ 内的美丽整数的个数，对于这种区间 $[l,..r]$ 的问题，我们通常可以考虑转化为求 $[1, r]$ 和 $[1, l-1]$ 的答案，然后相减即可。另外，题目中只涉及到不同数位之间的关系，而不涉及具体的数值，因此我们可以考虑使用数位 DP 来解决。

我们设计一个函数 $\textit{dfs}(\textit{pos}, \textit{mod}, \textit{diff}, \textit{lead}, \textit{limit})$，表示当前处理到第 $\textit{pos}$ 位，当前数字模 $k$ 的结果为 $\textit{mod}$，当前数字的奇偶数位差为 $\textit{diff}$，当前数字是否有前导零为 $\textit{lead}$，当前数字是否达到上界为 $\textit{limit}$ 时的方案数。

函数 $\textit{dfs}(\textit{pos}, \textit{mod}, \textit{diff}, \textit{lead}, \textit{limit})$ 的执行逻辑如下：

如果 $\textit{pos}$ 超出了 $\textit{num}$ 的长度，说明我们已经处理完了所有数位，如果此时 $\textit{mod}=0$，并且 $\textit{diff}=0$，说明当前数字满足题目要求，我们返回 $1$，否则返回 $0$。

否则，我们计算得到当前数位的上界 $up$，然后在 $[0,..up]$ 范围内枚举当前数位的数字 $i$：

- 如果 $i=0$ 且 $\textit{lead}$ 为真，说明当前数字只包含前导零，我们递归计算 $\textit{dfs}(\textit{pos} + 1, \textit{mod}, \textit{diff}, 1, \textit{limit}\ \text{and}\ i=up)$ 的值并累加到答案中；
- 否则，我们根据 $i$ 的奇偶性更新 $\textit{diff}$ 的值，然后递归计算 $\textit{dfs}(\textit{pos} + 1, (\textit{mod} \times 10 + i) \bmod k, \textit{diff}, 0, \textit{limit}\ \text{and}\ i=up)$ 的值并累加到答案中。

最终我们返回答案。

在主函数中，我们分别计算 $[1, \textit{high}]$ 和 $[1, \textit{low}-1]$ 的答案 $a$ 和 $b$，最终答案为 $a-b$。

时间复杂度 $O(k|\Sigma| \log^2 M)$，空间复杂度 $O(k \log^2 M)$。其中 $M$ 表示 $\textit{high}$ 数字的大小，而 $|\Sigma|$ 表示数字集合。

相似题目：

- [2719. 统计整数数目](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2719.Count%20of%20Integers/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> A beautiful integer has equally many even and odd digits and is divisible by $k$. The range is large, so we compute $F(\textit{high})-F(\textit{low}-1)$ with digit DP on remainder $\textit{mod}$, odd-even difference $\textit{diff}$ (offset by $10$), leading zeros, and the upper bound. Leading zeros do not affect $\textit{diff}$.

We notice that the problem is asking for the number of beautiful integers in the interval $[\textit{low}, \textit{high}]$. For such an interval $[l,..r]$ problem, we can usually consider transforming it into finding the answers for $[1, r]$ and $[1, l-1]$, and then subtracting the latter from the former. Moreover, the problem only involves the relationship between different digits, not the specific values, so we can consider using Digit DP to solve it.

We design a function $\textit{dfs}(\textit{pos}, \textit{mod}, \textit{diff}, \textit{lead}, \textit{limit})$, which represents the number of schemes when we are currently processing the $\textit{pos}$-th digit, the result of the current number modulo $k$ is $\textit{mod}$, the difference between the odd and even digits of the current number is $\textit{diff}$, whether the current number has leading zeros is $\textit{lead}$, and whether the current number has reached the upper limit is $\textit{limit}$.

The execution logic of the function $\textit{dfs}(\textit{pos}, \textit{mod}, \textit{diff}, \textit{lead}, \textit{limit})$ is as follows:

If $\textit{pos}$ exceeds the length of $\textit{num}$, it means that we have processed all the digits. If $\textit{mod}=0$ and $\textit{diff}=0$ at this time, it means that the current number meets the requirements of the problem, so we return $1$, otherwise we return $0$.

Otherwise, we calculate the upper limit $up$ of the current digit, and then enumerate the digit $i$ in the range $[0,..up]$:

- If $i=0$ and $\textit{lead}$ is true, it means that the current number only contains leading zeros. We recursively calculate the value of $\textit{dfs}(\textit{pos} + 1, \textit{mod}, \textit{diff}, 1, \textit{limit}\ \text{and}\ i=up)$ and add it to the answer.
- Otherwise, we update the value of $\textit{diff}$ according to the parity of $i$, and then recursively calculate the value of $\textit{dfs}(\textit{pos} + 1, (\textit{mod} \times 10 + i) \bmod k, \textit{diff}, 0, \textit{limit}\ \text{and}\ i=up)$ and add it to the answer.

Finally, we return the answer.

In the main function, we calculate the answers $a$ and $b$ for $[1, \textit{high}]$ and $[1, \textit{low}-1]$ respectively. The final answer is $a-b$.

The time complexity is $O(k|\Sigma| \log^2 M)$, and the space complexity is $O(k \log^2 M)$, where $M$ represents the size of the number $\textit{high}$, and $|\Sigma|$ represents the digit set.

Similar problems:

- [2719. Count of Integers](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2719.Count%20of%20Integers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 low, high 与 k"]) --> A["区间问题转为 F(high) 减 F(low 减 1)"]
    A --> B["定义 dfs(pos, mod, diff, lead, limit)"]
    B --> C{"到达末位 pos == len?"}
    C -->|"是"| D["非前导零且 mod == 0 且 diff == 10 时返回 1"]
    C -->|"否"| E["枚举数字 d，更新余数 mod 与奇偶差 diff"]
    E --> F["非前导零不贴上界时记忆化到三维数组 f"]
    D --> Z(["汇总 F(high) - F(low 减 1) 返回"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2827 Number of Beautiful Integers in the Range.js](./2827%20Number%20of%20Beautiful%20Integers%20in%20the%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @param {number} k
 * @return {number}
 */
function numberOfBeautifulIntegers(low, high, k) {
    let s = String(high);
    let f = Array(11).fill(0).map(()=>Array(21).fill(0).map(()=>Array(21).fill(-1)));
    const dfs = (pos, mod, diff, lead, limit)=>{
        if (pos >= s.length) {
            return mod == 0 && diff == 10 ? 1 : 0;
        }
        if (!lead && !limit && f[pos][mod][diff] != -1) {
            return f[pos][mod][diff];
        }
        let ans = 0;
        const up = limit ? Number(s[pos]) : 9;
        for(let i = 0; i <= up; ++i){
            if (i === 0 && lead) {
                ans += dfs(pos + 1, mod, diff, true, limit && i === up);
            } else {
                const nxt = diff + (i % 2 ? 1 : -1);
                ans += dfs(pos + 1, (mod * 10 + i) % k, nxt, false, limit && i === up);
            }
        }
        if (!lead && !limit) {
            f[pos][mod][diff] = ans;
        }
        return ans;
    };
    const a = dfs(0, 0, 10, true, true);
    s = String(low - 1);
    f = Array(11).fill(0).map(()=>Array(21).fill(0).map(()=>Array(21).fill(-1)));
    const b = dfs(0, 0, 10, true, true);
    return a - b;
}
```

### Go

> 源码：[2827 Number of Beautiful Integers in the Range.go](./2827%20Number%20of%20Beautiful%20Integers%20in%20the%20Range.go)

```go
// @desc see:https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/description/

func numberOfBeautifulIntegers(low int, high int, k int) int {
	s := strconv.Itoa(high)
	f := g(len(s), k, 21)

	var dfs func(pos, mod, diff int, lead, limit bool) int
	dfs = func(pos, mod, diff int, lead, limit bool) int {
		if pos >= len(s) {
			if mod == 0 && diff == 10 {
				return 1
			}
			return 0
		}
		if !lead && !limit && f[pos][mod][diff] != -1 {
			return f[pos][mod][diff]
		}
		up := 9
		if limit {
			up = int(s[pos] - '0')
		}
		ans := 0
		for i := 0; i <= up; i++ {
			if i == 0 && lead {
				ans += dfs(pos+1, mod, diff, true, limit && i == up)
			} else {
				nxt := diff + 1
				if i%2 == 0 {
					nxt -= 2
				}
				ans += dfs(pos+1, (mod*10+i)%k, nxt, false, limit && i == up)
			}
		}
		if !lead && !limit {
			f[pos][mod][diff] = ans
		}
		return ans
	}

	a := dfs(0, 0, 10, true, true)
	s = strconv.Itoa(low - 1)
	f = g(len(s), k, 21)
	b := dfs(0, 0, 10, true, true)
	return a - b
}

func g(m, n, k int) [][][]int {
	f := make([][][]int, m)
	for i := 0; i < m; i++ {
		f[i] = make([][]int, n)
		for j := 0; j < n; j++ {
			f[i][j] = make([]int, k)
			for d := 0; d < k; d++ {
				f[i][j][d] = -1
			}
		}
	}
	return f
}
```

### Rust

> 源码：[2827 Number of Beautiful Integers in the Range.rs](./2827%20Number%20of%20Beautiful%20Integers%20in%20the%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/description/

impl Solution {
    pub fn number_of_beautiful_integers(low: i32, high: i32, k: i32) -> i32 {
        fn dfs(
            pos: usize,
            rem: usize,
            diff: usize,
            lead: bool,
            limit: bool,
            s: &[u8],
            k: usize,
            memo: &mut [Vec<Vec<i32>>],
        ) -> i32 {
            if pos >= s.len() {
                return i32::from(rem == 0 && diff == 10);
            }
            if !lead && !limit && memo[pos][rem][diff] != -1 {
                return memo[pos][rem][diff];
            }
            let up = if limit { (s[pos] - b'0') as usize } else { 9 };
            let mut ans = 0;
            for i in 0..=up {
                let next_limit = limit && i == up;
                if i == 0 && lead {
                    ans += dfs(pos + 1, rem, diff, true, next_limit, s, k, memo);
                } else {
                    let nxt = if i % 2 == 0 { diff - 1 } else { diff + 1 };
                    ans += dfs(
                        pos + 1,
                        (rem * 10 + i) % k,
                        nxt,
                        false,
                        next_limit,
                        s,
                        k,
                        memo,
                    );
                }
            }
            if !lead && !limit {
                memo[pos][rem][diff] = ans;
            }
            ans
        }

        let ku = k as usize;
        let s_high = high.to_string().into_bytes();
        let mut memo = vec![vec![vec![-1; 21]; ku]; s_high.len()];
        let a = dfs(0, 0, 10, true, true, &s_high, ku, &mut memo);

        let s_low = (low - 1).to_string().into_bytes();
        let mut memo = vec![vec![vec![-1; 21]; ku]; s_low.len()];
        let b = dfs(0, 0, 10, true, true, &s_low, ku, &mut memo);
        a - b
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2827](https://leetcode.cn/problems/number-of-beautiful-integers-in-the-range/description/) · [LeetCode #2827](https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/description/)。
