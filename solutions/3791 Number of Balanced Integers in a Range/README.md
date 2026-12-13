# [3791. 给定范围内平衡整数的数目 (Number of Balanced Integers in a Range)](https://leetcode.cn/problems/number-of-balanced-integers-in-a-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-balanced-integers-in-a-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-balanced-integers-in-a-range/description/) | 源码：[JavaScript](./3791%20Number%20of%20Balanced%20Integers%20in%20a%20Range.js) · [Go](./3791%20Number%20of%20Balanced%20Integers%20in%20a%20Range.go) · [Rust](./3791%20Number%20of%20Balanced%20Integers%20in%20a%20Range.rs)

## 题目描述

<p>给你两个整数 <code>low</code> 和 <code>high</code>。</p>

<p>如果一个整数同时满足以下&nbsp;<strong>两个&nbsp;</strong>条件，则称其为&nbsp;<strong>平衡&nbsp;</strong>整数：</p>

<ul>
	<li>它 <strong>至少</strong> 包含两位数字。</li>
	<li><strong>偶数位置上的数字之和&nbsp;</strong>等于&nbsp;<strong>奇数位置上的数字之和</strong>（最左边的数字位置为 1）。</li>
</ul>

<p>返回一个整数，表示区间 <code>[low, high]</code>（包含两端）内平衡整数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">low = 1, high = 100</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>1 到 100 之间共有 9 个平衡数，分别是 11、22、33、44、55、66、77、88 和 99。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">low = 120, high = 129</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>只有 121 是平衡的，因为偶数位置与奇数位置上的数字之和都为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">low = 1234, high = 1234</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>1234 不是平衡的，因为奇数位置上的数字之和 <code>(1 + 3 = 4)</code> 不等于偶数位置上的数字之和 <code>(2 + 4 = 6)</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= low &lt;= high &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 平衡数至少两位且奇偶位数字和相等。区间计数用数位 DP： $\textit{calc}(\textit{high})-\textit{calc}(\textit{low}-1)$，状态为位置、奇偶位差、是否贴上界；长度不足两位的在最后判 $\textit{diff}=0$ 时再结合下界 $11$ 排除。

首先，如果 $\textit{high} < 11$，则区间内不存在平衡整数，直接返回 $0$。否则，我们将 $\textit{low}$ 更新为 $\max(\textit{low}, 11)$。

然后我们设计一个函数 $\textit{dfs}(\textit{pos}, \textit{diff}, \textit{lim})$，表示当前处理到数字的第 $\textit{pos}$ 位，奇数位置与偶数位置数字之和的差值为 $\textit{diff}$，并且当前位是否受到上界限制 $\textit{lim}$ 的影响，返回从当前状态出发，能够构造出的平衡整数的数量。

函数的执行逻辑如下：

- 如果 $\textit{pos}$ 超过了数字的长度，说明已经处理完所有位数，如果 $\textit{diff} = 0$，则说明当前数字是平衡整数，返回 $1$，否则返回 $0$。
- 计算当前位的上界 $up$，如果受到限制，则为数字的当前位，否则为 $9$。
- 遍历当前位可以取的所有数字 $i$，对于每个数字 $i$，递归调用 $\textit{dfs}(\textit{pos} + 1, \textit{diff} + i \times (\text{1 if } \textit{pos} \bmod 2 = 0 \text{ else } -1), \textit{lim} \land i = up)$，累加结果。
- 返回累加的结果。

我们首先计算区间 $[1, \textit{low} - 1]$ 内的平衡整数数量 $a$，然后计算区间 $[1, \textit{high}]$ 内的平衡整数数量 $b$，最后返回 $b - a$。

为了避免重复计算，我们使用缓存来存储已经计算过的状态。

时间复杂度 $O(D^2 \log^2 M)$，空间复杂度 $O(D \log^2 M)$。其中 $M$ 为 $\textit{high}$ 的值，而 $D = 10$。

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> A balanced integer has at least two digits and equal odd/even place-sums. Range counting is a digit DP $\textit{calc}(\textit{high})-\textit{calc}(\textit{low}-1)$ whose state is the position, the running difference, and tightness; numbers shorter than two digits are excluded by raising the lower bound to $11$.

First, if $\textit{high} < 11$, there are no balanced integers in the range, so we directly return $0$. Otherwise, we update $\textit{low}$ to $\max(\textit{low}, 11)$.

Then we design a function $\textit{dfs}(\textit{pos}, \textit{diff}, \textit{lim})$, which represents processing the $\textit{pos}$-th digit of the number, where $\textit{diff}$ is the difference between the sum of digits at odd positions and the sum of digits at even positions, and $\textit{lim}$ indicates whether the current digit is constrained by the upper bound. The function returns the number of balanced integers that can be constructed from the current state.

The execution logic of the function is as follows:

- If $\textit{pos}$ exceeds the length of the number, it means all digits have been processed. If $\textit{diff} = 0$, the current number is a balanced integer, return $1$; otherwise, return $0$.
- Calculate the upper bound $up$ for the current digit. If constrained, it equals the current digit of the number; otherwise, it is $9$.
- Iterate through all possible digits $i$ for the current position. For each digit $i$, recursively call $\textit{dfs}(\textit{pos} + 1, \textit{diff} + i \times (\text{1 if } \textit{pos} \bmod 2 = 0 \text{ else } -1), \textit{lim} \land i = up)$, and accumulate the results.
- Return the accumulated result.

We first calculate the number of balanced integers $a$ in the range $[1, \textit{low} - 1]$, then calculate the number of balanced integers $b$ in the range $[1, \textit{high}]$, and finally return $b - a$.

To avoid redundant calculations, we use memoization to store previously computed states.

The time complexity is $O(D^2 \log^2 M)$, and the space complexity is $O(D \log^2 M)$, where $M$ is the value of $\textit{high}$, and $D = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [low, high]"]) --> A{"high 小于 11?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C["将 low 钳位为 max(low, 11)"]
    C --> D["转为计算 calc(high) - calc(low - 1)"]
    D --> E["记忆化数位 DP dfs(pos, diff, lim) 枚举当前位"]
    E --> F["到达末尾时返回 diff == 0 ? 1 : 0"]
    F --> Z(["返回两前缀计数差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3791 Number of Balanced Integers in a Range.js](./3791%20Number%20of%20Balanced%20Integers%20in%20a%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-balanced-integers-in-a-range/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
function countBalanced(low, high) {
    if (high < 11) {
        return 0;
    }
    if (low < 11) {
        low = 11;
    }
    const base = 90;
    let num;
    let f;
    function dfs(pos, diff, lim) {
        if (pos >= num.length) {
            return diff === 0 ? 1 : 0;
        }
        if (!lim && f[pos][diff + base] !== -1) {
            return f[pos][diff + base];
        }
        const up = lim ? num.charCodeAt(pos) - 48 : 9;
        let res = 0;
        for(let i = 0; i <= up; ++i){
            res += dfs(pos + 1, diff + i * (pos % 2 === 0 ? 1 : -1), lim && i === up);
        }
        if (!lim) {
            f[pos][diff + base] = res;
        }
        return res;
    }
    num = String(low - 1);
    f = Array.from({
        length: num.length
    }, ()=>Array(base << 1 | 1).fill(-1));
    const a = dfs(0, 0, true);
    num = String(high);
    f = Array.from({
        length: num.length
    }, ()=>Array(base << 1 | 1).fill(-1));
    const b = dfs(0, 0, true);
    return b - a;
}
```

### Go

> 源码：[3791 Number of Balanced Integers in a Range.go](./3791%20Number%20of%20Balanced%20Integers%20in%20a%20Range.go)

```go
// @desc see:https://leetcode.com/problems/number-of-balanced-integers-in-a-range/description/

func countBalanced(low int64, high int64) int64 {
	if high < 11 {
		return 0
	}
	if low < 11 {
		low = 11
	}
	const base = 90

	var num []byte
	var f [20][181]int64

	var dfs func(pos int, diff int, lim bool) int64
	dfs = func(pos int, diff int, lim bool) int64 {
		if pos >= len(num) {
			if diff == 0 {
				return 1
			}
			return 0
		}
		if !lim && f[pos][diff+base] != -1 {
			return f[pos][diff+base]
		}
		up := 9
		if lim {
			up = int(num[pos] - '0')
		}
		var res int64 = 0
		for i := 0; i <= up; i++ {
			if pos%2 == 0 {
				res += dfs(pos+1, diff+i, lim && i == up)
			} else {
				res += dfs(pos+1, diff-i, lim && i == up)
			}
		}
		if !lim {
			f[pos][diff+base] = res
		}
		return res
	}

	num = []byte(fmt.Sprint(low - 1))
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	a := dfs(0, 0, true)

	num = []byte(fmt.Sprint(high))
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	b := dfs(0, 0, true)

	return b - a
}
```

### Rust

> 源码：[3791 Number of Balanced Integers in a Range.rs](./3791%20Number%20of%20Balanced%20Integers%20in%20a%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-balanced-integers-in-a-range/description/

impl Solution {
    pub fn count_balanced(low: i64, high: i64) -> i64 {
        if high < 11 {
            return 0;
        }
        let low = low.max(11);

        fn dfs(
            pos: usize,
            diff: i32,
            lim: bool,
            digits: &[u8],
            memo: &mut [[i64; 181]; 20],
        ) -> i64 {
            if pos >= digits.len() {
                return i64::from(diff == 0);
            }
            let idx = (diff + 90) as usize;
            if !lim && memo[pos][idx] != -1 {
                return memo[pos][idx];
            }
            let up = if lim { (digits[pos] - b'0') as i32 } else { 9 };
            let mut res = 0;
            for d in 0..=up {
                let next_diff = if pos % 2 == 0 { diff + d } else { diff - d };
                res += dfs(pos + 1, next_diff, lim && d == up, digits, memo);
            }
            if !lim {
                memo[pos][idx] = res;
            }
            res
        }

        fn count_up_to(n: i64) -> i64 {
            let digits = n.to_string().into_bytes();
            let mut memo = [[-1i64; 181]; 20];
            dfs(0, 0, true, &digits, &mut memo)
        }

        count_up_to(high) - count_up_to(low - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3791](https://leetcode.cn/problems/number-of-balanced-integers-in-a-range/description/) · [LeetCode #3791](https://leetcode.com/problems/number-of-balanced-integers-in-a-range/description/)。
