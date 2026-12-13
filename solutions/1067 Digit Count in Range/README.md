# [1067. 范围内的数字计数 (Digit Count in Range) 🔒](https://leetcode.cn/problems/digit-count-in-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/digit-count-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/digit-count-in-range/description/) | 源码：[JavaScript](./1067%20Digit%20Count%20in%20Range.js) · [Go](./1067%20Digit%20Count%20in%20Range.go) · [Rust](./1067%20Digit%20Count%20in%20Range.rs)

## 题目描述

<p>给定一个在 <code>0</code>&nbsp;到&nbsp;<code>9</code> 之间的整数&nbsp;<code>d</code>，和两个正整数&nbsp;<code>low</code>&nbsp;和&nbsp;<code>high</code>&nbsp;分别作为上下界。返回&nbsp;<code>d</code> 在&nbsp;<code>low</code>&nbsp;和&nbsp;<code>high</code>&nbsp;之间的整数中出现的次数，包括边界&nbsp;<code>low</code> 和&nbsp;<code>high</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>d = 1, low = 1, high = 13
<strong>输出：</strong>6
<strong>解释： </strong>
数字 <code>d=1</code> 在 <code>1,10,11,12,13 中出现 6 次</code>。注意 <code>d=1</code> 在数字 11 中出现两次。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>d = 3, low = 100, high = 250
<strong>输出：</strong>35
<strong>解释：</strong>
数字 <code>d=3</code> 在 <code>103,113,123,130,131,...,238,239,243 出现 35 次。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>0 &lt;= d &lt;= 9</code></li>
	<li><code>1 &lt;= low &lt;= high &lt;= 2&times;10^8</code></li>
</ol>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> $[\textit{low},\textit{high}]$ 上统计数位 $d$ 的出现次数， $\textit{high}\le 2\times 10^8$，枚举每个数不可行。区间计数化为 $f(\textit{high})-f(\textit{low}-1)$，其中 $f(n)$ 是 $1..n$ 中 $d$ 出现的次数。
>
> 按位填写时记录已出现次数、是否仍为前导零、是否贴上界。前导零不把 $0$ 计入 $d=0$ 的次数。
>
> 把 $n$ 拆成数位数组后记忆化 $\textit{dfs}(\textit{pos},\textit{cnt},\textit{lead},\textit{limit})$。

这道题实际上是求在给定区间 $[l,..r]$ 中，数字中出现 $d$ 的个数。个数与数的位数以及每一位上的数字有关。我们可以用数位 DP 的思路来解决这道题。数位 DP 中，数的大小对复杂度的影响很小。

对于区间 $[l,..r]$ 问题，我们一般会将其转化为 $[1,..r]$ 然后再减去 $[1,..l - 1]$ 的问题，即：

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

这里我们用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

基本步骤如下：

1. 将数字 $n$ 转为 int 数组 $a$，其中 $a[1]$ 为最低位，而 $a[\textit{len}]$ 为最高位；
1. 根据题目信息，设计函数 $\textit{dfs}()$，对于本题，我们定义 $\textit{dfs}(\textit{pos}, \textit{cnt}, \textit{lead}, \textit{limit})$，答案为 $\textit{dfs}(\textit{len}, 0, \textit{true}, \textit{true})$。

其中：

- $\textit{pos}$ 表示数字的位数，从末位或者第一位开始，一般根据题目的数字构造性质来选择顺序。对于本题，我们选择从高位开始，因此， $\textit{pos}$ 的初始值为 $\textit{len}$；
- $\textit{cnt}$ 表示当前数字中包含 $d$ 的个数；
- $\textit{lead}$ 表示当前数字是否有前导零，如果有前导零，则 $\textit{lead}$ 为 `true`，否则为 `false`，初始化为 `true`；
- $\textit{limit}$ 表示可填的数字的限制，如果无限制，那么可以选择 $[0,1,..9]$，否则，只能选择 $[0,..a[\textit{pos}]]$。如果 $\textit{limit}$ 为 `true` 且已经取到了能取到的最大值，那么下一个 $\textit{limit}$ 同样为 `true`；如果 $\textit{limit}$ 为 `true` 但是还没有取到最大值，或者 $\textit{limit}$ 为 `false`，那么下一个 $\textit{limit}$ 为 `false`。

关于函数的实现细节，可以参考下面的代码。

时间复杂度 $O(\log m + \log n)$。其中 $m$, $n$ 分别为题目中的 $\textit{low}$ 和 $\textit{high}$。

相似题目：

- [233. 数字 1 的个数](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Counting digit $d$ on $[\textit{low},\textit{high}]$ cannot enumerate values up to $2\times 10^8$. The range is $f(\textit{high})-f(\textit{low}-1)$, where $f(n)$ counts occurrences in $1..n$.
>
> Digit DP tracks how many times $d$ is already used, leading zeros, and the upper bound. Leading zeros must not count a $0$ when $d=0$.
>
> Split $n$ into digits and memoize $\textit{dfs}(\textit{pos},\textit{cnt},\textit{lead},\textit{limit})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 d, low, high"]) --> A["区间计数转化为 f(high) - f(low - 1)"]
    A --> B["将上界 n 拆为数位数组并定义记忆化 dfs"]
    B --> C["按状态 (pos, cnt, lead, limit) 从高位填数"]
    C --> D{"非前导零且当前位 == d?"}
    D -->|"是"| E["计数 cnt 加 1 后继续向低位递归"]
    D -->|"否"| F["保持 cnt 继续向低位递归"]
    E -->|"累加方案数"| Z(["返回 f(high) - f(low - 1)"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1067 Digit Count in Range.js](./1067%20Digit%20Count%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/digit-count-in-range/description/
 */

/**
 * @param {number} d
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var digitsCount = function(d, low, high) {
  return countDigits(high) - countDigits(low - 1);

  function countDigits(num) {
    if (num < 0) return 0;

    const str = num.toString();
    const n = str.length;
    let count = 0;

    for (let pos = 0; pos < n; pos++) {
      const left = pos > 0 ? parseInt(str.substring(0, pos)) : 0;
      const current = parseInt(str[pos]);
      const right = pos < n - 1 ? parseInt(str.substring(pos + 1)) : 0;
      const rightLength = n - pos - 1;
      const rightPower = Math.pow(10, rightLength);

      if (d === 0) {
        if (pos === 0) {
          continue;
        }

        if (current > d) {
          count += (left - 1) * rightPower + rightPower;
        } else if (current === d) {
          count += (left - 1) * rightPower + right + 1;
        } else {
          if (left > 0) {
            count += (left - 1) * rightPower + rightPower;
          }
        }
      } else {
        if (current > d) {
          count += (left + 1) * rightPower;
        } else if (current === d) {
          count += left * rightPower + right + 1;
        } else {
          count += left * rightPower;
        }
      }
    }

    return count;
  }
};
```

### Go

> 源码：[1067 Digit Count in Range.go](./1067%20Digit%20Count%20in%20Range.go)

```go
// @desc see:https://leetcode.com/problems/digit-count-in-range/description/

func digitsCount(d int, low int, high int) int {
	f := func(n int) int {
		a := make([]int, 11)
		dp := make([][]int, 11)
		for i := range dp {
			dp[i] = make([]int, 11)
			for j := range dp[i] {
				dp[i][j] = -1
			}
		}
		l := 0
		for n > 0 {
			l++
			a[l] = n % 10
			n /= 10
		}

		var dfs func(int, int, bool, bool) int
		dfs = func(pos, cnt int, lead, limit bool) int {
			if pos <= 0 {
				return cnt
			}
			if !lead && !limit && dp[pos][cnt] != -1 {
				return dp[pos][cnt]
			}
			up := 9
			if limit {
				up = a[pos]
			}
			ans := 0
			for i := 0; i <= up; i++ {
				if i == 0 && lead {
					ans += dfs(pos-1, cnt, lead, limit && i == up)
				} else {
					t := cnt
					if d == i {
						t++
					}
					ans += dfs(pos-1, t, false, limit && i == up)
				}
			}
			if !lead && !limit {
				dp[pos][cnt] = ans
			}
			return ans
		}

		return dfs(l, 0, true, true)
	}
	return f(high) - f(low-1)
}
```

### Rust

> 源码：[1067 Digit Count in Range.rs](./1067%20Digit%20Count%20in%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/digit-count-in-range/description/

impl Solution {
    pub fn digits_count(d: i32, low: i32, high: i32) -> i32 {
        Self::count_up_to(high, d) - Self::count_up_to(low - 1, d)
    }

    fn count_up_to(mut n: i32, d: i32) -> i32 {
        if n <= 0 {
            return 0;
        }
        let mut digits = [0i32; 12];
        let mut len = 0usize;
        while n > 0 {
            len += 1;
            digits[len] = n % 10;
            n /= 10;
        }

        let mut dp = [[-1i32; 12]; 12];

        fn dfs(
            pos: usize,
            cnt: i32,
            lead: bool,
            limit: bool,
            d: i32,
            digits: &[i32; 12],
            dp: &mut [[i32; 12]; 12],
        ) -> i32 {
            if pos == 0 {
                return cnt;
            }
            if !lead && !limit && dp[pos][cnt as usize] != -1 {
                return dp[pos][cnt as usize];
            }
            let up = if limit { digits[pos] } else { 9 };
            let mut ans = 0;
            for i in 0..=up {
                if i == 0 && lead {
                    ans += dfs(pos - 1, cnt, true, limit && i == up, d, digits, dp);
                } else {
                    let t = cnt + i32::from(i == d);
                    ans += dfs(pos - 1, t, false, limit && i == up, d, digits, dp);
                }
            }
            if !lead && !limit {
                dp[pos][cnt as usize] = ans;
            }
            ans
        }

        dfs(len, 0, true, true, d, &digits, &mut dp)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1067](https://leetcode.cn/problems/digit-count-in-range/description/) · [LeetCode #1067](https://leetcode.com/problems/digit-count-in-range/description/)。
