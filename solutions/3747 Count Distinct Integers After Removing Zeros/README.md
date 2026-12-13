# [3747. 统计移除零后不同整数的数目 (Count Distinct Integers After Removing Zeros)](https://leetcode.cn/problems/count-distinct-integers-after-removing-zeros/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-distinct-integers-after-removing-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/description/) | 源码：[JavaScript](./3747%20Count%20Distinct%20Integers%20After%20Removing%20Zeros.js) · [Go](./3747%20Count%20Distinct%20Integers%20After%20Removing%20Zeros.go) · [Rust](./3747%20Count%20Distinct%20Integers%20After%20Removing%20Zeros.rs)

## 题目描述

<p>给你一个&nbsp;<strong>正&nbsp;</strong>整数 <code>n</code>。</p>

<p>对于从 1 到 <code>n</code> 的每个整数 <code>x</code>，我们记下通过移除 <code>x</code> 的十进制表示中的所有零而得到的整数。</p>

<p>返回一个整数，表示记下的&nbsp;<strong>不同&nbsp;</strong>整数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 10</span></p>

<p><strong>输出：</strong><span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>我们记下的整数是 1, 2, 3, 4, 5, 6, 7, 8, 9, 1。有 9 个不同的整数 (1, 2, 3, 4, 5, 6, 7, 8, 9)。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>我们记下的整数是 1, 2, 3。有 3 个不同的整数 (1, 2, 3)。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> $n\le 10^{15}$，不能枚举每个 $x$ 再去零。去掉零之后得到的数必不含 $0$，且不大于原数，因而区间 $[1,n]$ 上去零后的不同结果，恰好是该区间内不含数字 $0$ 的整数。数位 DP 统计无零整数即可。

题目实际上是要我们统计区间 $[1, n]$ 之间，数字中不含 0 的整数个数。我们可以使用数位 DP 来解决这个问题。

我们设计一个函数 $\textit{dfs}(i, \textit{zero}, \textit{lead}, \textit{limit})$，表示当前处理到数字的第 $i$ 位，用 $\textit{zero}$ 表示当前数字中是否已经出现过非零数字，用 $\textit{lead}$ 表示当前是否还在处理前导零，而 $\textit{limit}$ 表示当前数字是否受上界限制的方案数。答案为 $\textit{dfs}(0, 0, 1, 1)$。

函数 $\textit{dfs}(i, \textit{zero}, \textit{lead}, \textit{limit})$ 中，如果 $i$ 大于等于数字的长度，那么我们就可以判断 $\textit{zero}$ 和 $\textit{lead}$，如果 $\textit{zero}$ 为假且 $\textit{lead}$ 为假，说明当前数字中不含 0，我们就返回 $1$，否则返回 $0$。

对于 $\textit{dfs}(i, \textit{zero}, \textit{lead}, \textit{limit})$，我们可以枚举当前数位 $d$ 的值，然后递归计算 $\textit{dfs}(i+1, \textit{nxt\_zero}, \textit{nxt\_lead}, \textit{nxt\_limit})$，其中 $\textit{nxt\_zero}$ 表示当前数字中是否已经出现过非零数字， $\textit{nxt\_lead}$ 表示当前是否还在处理前导零，而 $\textit{nxt\_limit}$ 表示当前数字是否受上界限制。如果 $\textit{limit}$ 为真，那么 $up$ 就是当前数位的上界，否则 $up$ 为 $9$。

时间复杂度 $O(D \log_{10} n)$，空间复杂度 $O(\log_{10} n)$。其中 $D$ 表示数字 0 到 9 的个数。

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> $n\le 10^{15}$ forbids stripping zeros from every $x$. After zeros are removed the result contains no $0$ and is at most the original number, so the distinct images in $[1,n]$ are exactly the zero-free integers in that range, which a digit DP counts.

The problem essentially asks us to count the number of integers in the range $[1, n]$ that do not contain the digit 0. We can solve this problem using digit DP.

We design a function $\textit{dfs}(i, \textit{zero}, \textit{lead}, \textit{limit})$, which represents the number of valid solutions when we are currently processing the $i$-th digit of the number. We use $\textit{zero}$ to indicate whether a non-zero digit has appeared in the current number, $\textit{lead}$ to indicate whether we are still processing leading zeros, and $\textit{limit}$ to indicate whether the current number is constrained by the upper bound. The answer is $\textit{dfs}(0, 0, 1, 1)$.

In the function $\textit{dfs}(i, \textit{zero}, \textit{lead}, \textit{limit})$, if $i$ is greater than or equal to the length of the number, we can check $\textit{zero}$ and $\textit{lead}$. If $\textit{zero}$ is false and $\textit{lead}$ is false, it means the current number does not contain 0, so we return $1$; otherwise, we return $0$.

For $\textit{dfs}(i, \textit{zero}, \textit{lead}, \textit{limit})$, we can enumerate the value of the current digit $d$, then recursively calculate $\textit{dfs}(i+1, \textit{nxt\_zero}, \textit{nxt\_lead}, \textit{nxt\_limit})$, where $\textit{nxt\_zero}$ indicates whether a non-zero digit has appeared in the current number, $\textit{nxt\_lead}$ indicates whether we are still processing leading zeros, and $\textit{nxt\_limit}$ indicates whether the current number is constrained by the upper bound. If $\textit{limit}$ is true, then $up$ is the upper bound of the current digit; otherwise, $up$ is $9$.

The time complexity is $O(D \log_{10} n)$, and the space complexity is $O(\log_{10} n)$, where $D$ represents the count of digits from 0 to 9.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["将 n 转为十进制字符串 s，初始化记忆数组 f"]
    A --> B["调用数位 DP dfs(i, zero, lead, limit)"]
    B --> C{"到达末位 i == m?"}
    C -->|"是"| D(["无前导零且未含零则返回 1，否则 0"])
    C -->|"否"| E["枚举当前位数字 d，禁止填 0（除非仍前导零）"]
    E --> F["累加下一位合法状态数并缓存到 f"]
    F --> Z(["返回 [1, n] 无零整数总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3747 Count Distinct Integers After Removing Zeros.js](./3747%20Count%20Distinct%20Integers%20After%20Removing%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countDistinct(n) {
    const s = n.toString();
    const m = s.length;
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: 2
        }, ()=>Array.from({
                length: 2
            }, ()=>Array(2).fill(-1))));
    const dfs = (i, zero, lead, limit)=>{
        if (i === m) {
            return zero === 0 && lead === 0 ? 1 : 0;
        }
        if (limit === 0 && f[i][zero][lead][limit] !== -1) {
            return f[i][zero][lead][limit];
        }
        const up = limit === 1 ? parseInt(s[i]) : 9;
        let ans = 0;
        for(let d = 0; d <= up; d++){
            const nxtZero = zero === 1 || d === 0 && lead === 0 ? 1 : 0;
            const nxtLead = lead === 1 && d === 0 ? 1 : 0;
            const nxtLimit = limit === 1 && d === up ? 1 : 0;
            ans += dfs(i + 1, nxtZero, nxtLead, nxtLimit);
        }
        if (limit === 0) {
            f[i][zero][lead][limit] = ans;
        }
        return ans;
    };
    return dfs(0, 0, 1, 1);
}
```

### Go

> 源码：[3747 Count Distinct Integers After Removing Zeros.go](./3747%20Count%20Distinct%20Integers%20After%20Removing%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/description/

func countDistinct(n int64) int64 {
	s := []byte(fmt.Sprint(n))
	m := len(s)
	var f [20][2][2][2]int64
	for i := range f {
		for j := range f[i] {
			for k := range f[i][j] {
				for t := range f[i][j][k] {
					f[i][j][k][t] = -1
				}
			}
		}
	}

	var dfs func(i, zero, lead, limit int) int64
	dfs = func(i, zero, lead, limit int) int64 {
		if i == m {
			if zero == 0 && lead == 0 {
				return 1
			}
			return 0
		}

		if limit == 0 && f[i][zero][lead][limit] != -1 {
			return f[i][zero][lead][limit]
		}

		up := 9
		if limit == 1 {
			up = int(s[i] - '0')
		}

		var ans int64 = 0
		for d := 0; d <= up; d++ {
			nxtZero := zero
			if d == 0 && lead == 0 {
				nxtZero = 1
			}
			nxtLead := 0
			if lead == 1 && d == 0 {
				nxtLead = 1
			}
			nxtLimit := 0
			if limit == 1 && d == up {
				nxtLimit = 1
			}
			ans += dfs(i+1, nxtZero, nxtLead, nxtLimit)
		}

		if limit == 0 {
			f[i][zero][lead][limit] = ans
		}
		return ans
	}

	return dfs(0, 0, 1, 1)
}
```

### Rust

> 源码：[3747 Count Distinct Integers After Removing Zeros.rs](./3747%20Count%20Distinct%20Integers%20After%20Removing%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/description/

impl Solution {
    pub fn count_distinct(n: i64) -> i64 {
        fn dfs(
            s: &[u8],
            i: usize,
            zero: usize,
            lead: usize,
            limit: bool,
            memo: &mut [[[i64; 2]; 2]; 20],
        ) -> i64 {
            if i == s.len() {
                return i64::from(zero == 0 && lead == 0);
            }
            if !limit && memo[i][zero][lead] != -1 {
                return memo[i][zero][lead];
            }
            let up = if limit { s[i] - b'0' } else { 9 };
            let mut ans = 0i64;
            for d in 0..=up {
                let nxt_zero = usize::from(zero == 1 || (d == 0 && lead == 0));
                let nxt_lead = usize::from(lead == 1 && d == 0);
                let nxt_limit = limit && d == up;
                ans += dfs(s, i + 1, nxt_zero, nxt_lead, nxt_limit, memo);
            }
            if !limit {
                memo[i][zero][lead] = ans;
            }
            ans
        }

        let s = n.to_string();
        let mut memo = [[[-1i64; 2]; 2]; 20];
        dfs(s.as_bytes(), 0, 0, 1, true, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3747](https://leetcode.cn/problems/count-distinct-integers-after-removing-zeros/description/) · [LeetCode #3747](https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/description/)。
