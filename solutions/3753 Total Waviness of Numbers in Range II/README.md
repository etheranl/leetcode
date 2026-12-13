# [3753. 范围内总波动值 II (Total Waviness of Numbers in Range II)](https://leetcode.cn/problems/total-waviness-of-numbers-in-range-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/total-waviness-of-numbers-in-range-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/) | 源码：[JavaScript](./3753%20Total%20Waviness%20of%20Numbers%20in%20Range%20II.js) · [Go](./3753%20Total%20Waviness%20of%20Numbers%20in%20Range%20II.go) · [Rust](./3753%20Total%20Waviness%20of%20Numbers%20in%20Range%20II.rs)

## 题目描述

<p>给你两个整数 <code>num1</code> 和 <code>num2</code>，表示一个 <strong>闭</strong> 区间 <code>[num1, num2]</code>。</p>

<p>一个数字的 <strong>波动值</strong> 定义为该数字中 <strong>峰</strong> 和 <strong>谷</strong> 的总数：</p>

<ul>
	<li>如果一个数位 <strong>严格大于</strong> 其两个相邻数位，则该数位为 <strong>峰</strong>。</li>
	<li>如果一个数位 <strong>严格小于</strong> 其两个相邻数位，则该数位为 <strong>谷</strong>。</li>
	<li>数字的第一个和最后一个数位 <strong>不能</strong> 是峰或谷。</li>
	<li>任何少于 3 位的数字，其波动值均为 0。</li>
</ul>
返回范围 <code>[num1, num2]</code> 内所有数字的波动值之和。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 120, num2 = 130</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>在范围 <code>[120, 130]</code> 内：</p>

<ul>
	<li><code>120</code>：中间数位 2 是峰，波动值 = 1。</li>
	<li><code>121</code>：中间数位 2 是峰，波动值 = 1。</li>
	<li><code>130</code>：中间数位 3 是峰，波动值 = 1。</li>
	<li>范围内所有其他数字的波动值均为 0。</li>
</ul>

<p>因此，总波动值为 <code>1 + 1 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 198, num2 = 202</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>在范围 <code>[198, 202]</code> 内：</p>

<ul>
	<li><code>198</code>：中间数位 9 是峰，波动值 = 1。</li>
	<li><code>201</code>：中间数位 0 是谷，波动值 = 1。</li>
	<li><code>202</code>：中间数位 0 是谷，波动值 = 1。</li>
	<li>范围内所有其他数字的波动值均为 0。</li>
</ul>

<p>因此，总波动值为 <code>1 + 1 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 4848, num2 = 4848</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>数字 <code>4848</code>：第二个数位 8 是峰，第三个数位 4 是谷，波动值为 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1 &lt;= num2 &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 上界到 $10^{15}$，不能再逐个数模拟。区间和化为 $\textit{calc}(\textit{num2})-\textit{calc}(\textit{num1}-1)$。从高位填数时，峰谷只取决于已经写下的前两位，状态记录位置、前两位、是否已开始、是否贴上界，同时累加个数与波动值。

题目要求区间 $[\textit{num1}, \textit{num2}]$ 内所有数的波动值之和。将区间问题转化为 $\textit{calc}(\textit{num2}) - \textit{calc}(\textit{num1} - 1)$，其中 $\textit{calc}(x)$ 表示 $[1, x]$ 内的波动值之和。

用数位 DP 从高位到低位填数。设 $\textit{dfs}(\textit{pos}, \textit{prev2}, \textit{prev1}, \textit{started}, \textit{limit})$ 表示当前填到第 $\textit{pos}$ 位、前两位数字为 $\textit{prev2}$ 和 $\textit{prev1}$（尚未填过的用 $10$ 表示）、是否已经开始填非前导零 $\textit{started}$、是否受到上界限制 $\textit{limit}$ 时，能够形成的数字个数以及这些数字的波动值之和。

枚举当前位数字 $d$。若已经填了至少两位，且 $\textit{prev1}$ 严格大于（或小于）两侧的 $\textit{prev2}$ 和 $d$，则 $\textit{prev1}$ 是一个峰（或谷），该位贡献 $1$ 的波动值，需要乘以后续能填出的数字个数。

时间复杂度 $O(\log x)$，空间复杂度 $O(\log x)$。其中 $x$ 为上界。

相似题目：

- [3751. 范围内总波动值 I](https://github.com/doocs/leetcode/blob/main/solution/3700-3799/3751.Total%20Waviness%20of%20Numbers%20in%20Range%20I/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> The bound is $10^{15}$, so per-number simulation no longer works. The range sum is $\textit{calc}(\textit{num2})-\textit{calc}(\textit{num1}-1)$. Filling digits from the high end, peaks and valleys depend only on the last two written digits. The DP state stores the position, those two digits, whether the number has started, and whether it is tight, and it accumulates both the count and the waviness.

We need the total waviness of all numbers in $[\textit{num1}, \textit{num2}]$. Convert the range query to $\textit{calc}(\textit{num2}) - \textit{calc}(\textit{num1} - 1)$, where $\textit{calc}(x)$ is the total waviness in $[1, x]$.

Use digit DP from the most significant digit. Let $\textit{dfs}(\textit{pos}, \textit{prev2}, \textit{prev1}, \textit{started}, \textit{limit})$ be the number of valid numbers and their total waviness when we are filling position $\textit{pos}$, the previous two digits are $\textit{prev2}$ and $\textit{prev1}$ (use $10$ if a digit is not yet filled), $\textit{started}$ indicates whether a non-leading zero has been placed, and $\textit{limit}$ indicates whether we are still bounded by the upper limit.

Enumerate the current digit $d$. If at least two digits have been placed and $\textit{prev1}$ is strictly greater (or smaller) than both $\textit{prev2}$ and $d$, then $\textit{prev1}$ is a peak (or valley) and contributes $1$ to waviness, multiplied by the number of ways to fill the remaining digits.

The time complexity is $O(\log x)$, and the space complexity is $O(\log x)$, where $x$ is the upper bound.

Similar problems:

- [3751. Total Waviness of Numbers in Range I](https://github.com/doocs/leetcode/blob/main/solution/3700-3799/3751.Total%20Waviness%20of%20Numbers%20in%20Range%20I/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [num1, num2]"]) --> A["拆分为 calc(num2) - calc(num1 - 1)"]
    A --> B["calc 中设计 dfs(pos, prev1, prev2, started, tight)"]
    B --> C["枚举当前位数字 d，根据 prev2, prev1 判是否新增峰谷"]
    C --> D["累加返回子状态方案数 cnt 与总波动值 wav"]
    D --> E["记忆化缓存非贴边状态结果"]
    E --> Z(["返回区间总波动值差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3753 Total Waviness of Numbers in Range II.js](./3753%20Total%20Waviness%20of%20Numbers%20in%20Range%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var totalWaviness = function(num1, num2) {
    const calc = (x) => {
        if (x < 100) return 0n;
        const s = String(x);
        const n = s.length;
        const memoCnt = new BigInt64Array(n * 121).fill(-1n);
        const memoWav = new BigInt64Array(n * 121);

        const dfs = (pos, prev2, prev1, limit) => {
            if (pos === n) return [prev1 !== 10 ? 1n : 0n, 0n];
            const key = (pos * 11 + prev2) * 11 + prev1;
            if (!limit && memoCnt[key] !== -1n) {
                return [memoCnt[key], memoWav[key]];
            }
            const up = limit ? s.charCodeAt(pos) - 48 : 9;
            let c = 0n;
            let w = 0n;
            for (let d = 0; d <= up; d++) {
                const nlimit = limit && d === up;
                let np2, np1, add = 0;
                if (prev1 === 10) {
                    np2 = 10;
                    np1 = d === 0 ? 10 : d;
                } else {
                    np2 = prev1;
                    np1 = d;
                    if (
                        prev2 !== 10 &&
                        ((prev1 > prev2 && prev1 > d) || (prev1 < prev2 && prev1 < d))
                    ) {
                        add = 1;
                    }
                }
                const [tc, tw] = dfs(pos + 1, np2, np1, nlimit);
                c += tc;
                w += add ? tw + tc : tw;
            }
            if (!limit) {
                memoCnt[key] = c;
                memoWav[key] = w;
            }
            return [c, w];
        };

        return dfs(0, 10, 10, true)[1];
    };

    return Number(calc(num2) - calc(num1 - 1));
};
```

### Go

> 源码：[3753 Total Waviness of Numbers in Range II.go](./3753%20Total%20Waviness%20of%20Numbers%20in%20Range%20II.go)

```go
// @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/

func totalWaviness(num1 int64, num2 int64) int64 {
	return calc(num2) - calc(num1-1)
}

func calc(x int64) int64 {
	if x < 0 {
		return 0
	}
	s := strconv.FormatInt(x, 10)
	n := len(s)
	var fCnt, fWav [20][11][11][2]int64
	var vis [20][11][11][2]bool
	var dfs func(pos, prev2, prev1, started int, limit bool) (int64, int64)
	dfs = func(pos, prev2, prev1, started int, limit bool) (int64, int64) {
		if pos == n {
			return int64(started), 0
		}
		if !limit && vis[pos][prev2][prev1][started] {
			return fCnt[pos][prev2][prev1][started], fWav[pos][prev2][prev1][started]
		}
		up := 9
		if limit {
			up = int(s[pos] - '0')
		}
		var c, w int64
		for d := 0; d <= up; d++ {
			nlimit := limit && d == up
			ns, np2, np1, add := started, prev1, d, 0
			if started == 0 {
				if d == 0 {
					ns, np2, np1 = 0, 10, 10
				} else {
					ns, np2, np1 = 1, 10, d
				}
			} else if prev2 != 10 && ((prev1 > prev2 && prev1 > d) || (prev1 < prev2 && prev1 < d)) {
				add = 1
			}
			tc, tw := dfs(pos+1, np2, np1, ns, nlimit)
			c += tc
			w += tw + tc*int64(add)
		}
		if !limit {
			vis[pos][prev2][prev1][started] = true
			fCnt[pos][prev2][prev1][started] = c
			fWav[pos][prev2][prev1][started] = w
		}
		return c, w
	}
	_, wav := dfs(0, 10, 10, 0, true)
	return wav
}
```

### Rust

> 源码：[3753 Total Waviness of Numbers in Range II.rs](./3753%20Total%20Waviness%20of%20Numbers%20in%20Range%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/

impl Solution {
    pub fn total_waviness(num1: i64, num2: i64) -> i64 {
        fn dfs(
            s: &[u8],
            pos: usize,
            prev2: usize,
            prev1: usize,
            started: usize,
            limit: bool,
            memo: &mut [[[[Option<(i64, i64)>; 2]; 11]; 11]; 20],
        ) -> (i64, i64) {
            if pos == s.len() {
                return (started as i64, 0);
            }
            if !limit {
                if let Some(res) = memo[pos][prev2][prev1][started] {
                    return res;
                }
            }
            let up = if limit { (s[pos] - b'0') as usize } else { 9 };
            let (mut c, mut w) = (0i64, 0i64);
            for d in 0..=up {
                let nlimit = limit && d == up;
                let (ns, np2, np1, add) = if started == 0 {
                    if d == 0 {
                        (0, 10, 10, 0)
                    } else {
                        (1, 10, d, 0)
                    }
                } else {
                    let add = if prev2 != 10
                        && ((prev1 > prev2 && prev1 > d) || (prev1 < prev2 && prev1 < d))
                    {
                        1
                    } else {
                        0
                    };
                    (1, prev1, d, add)
                };
                let (tc, tw) = dfs(s, pos + 1, np2, np1, ns, nlimit, memo);
                c += tc;
                w += tw + tc * add;
            }
            if !limit {
                memo[pos][prev2][prev1][started] = Some((c, w));
            }
            (c, w)
        }

        fn calc(x: i64) -> i64 {
            if x < 0 {
                return 0;
            }
            let s = x.to_string();
            let mut memo = [[[[None; 2]; 11]; 11]; 20];
            dfs(s.as_bytes(), 0, 10, 10, 0, true, &mut memo).1
        }

        calc(num2) - calc(num1 - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3753](https://leetcode.cn/problems/total-waviness-of-numbers-in-range-ii/description/) · [LeetCode #3753](https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/)。
