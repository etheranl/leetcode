# [3032. 统计各位数字都不同的数字个数 II (Count Numbers With Unique Digits II) 🔒](https://leetcode.cn/problems/count-numbers-with-unique-digits-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-numbers-with-unique-digits-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-numbers-with-unique-digits-ii/description/) | 源码：[JavaScript](./3032%20Count%20Numbers%20With%20Unique%20Digits%20II.js) · [Go](./3032%20Count%20Numbers%20With%20Unique%20Digits%20II.go) · [Rust](./3032%20Count%20Numbers%20With%20Unique%20Digits%20II.rs)

## 题目描述

给你两个 <strong>正整数</strong> <code>a</code> 和 <code>b</code> ，返回 <strong>闭区间</strong> <code>[a, b]</code> 内各位数字都不同的数字个数。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>a = 1, b = 20
<strong>输出：</strong>19
<strong>解释：</strong>除 11 以外，区间 [1, 20] 内的所有数字的各位数字都不同。因此，答案为 19 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = 9, b = 19
<strong>输出：</strong>10
<strong>解释：</strong>除 11 以外，区间 [1, 20] 内的所有数字的各位数字都不同。因此，答案为 10 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>a = 80, b = 120
<strong>输出：</strong>27
<strong>解释：</strong>区间 [80, 120] 内共有 41 个整数，其中 27 个数字的各位数字都不同。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a &lt;= b &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 数位 DP

> **思考**
>
> 统计 $[a,b]$ 中各位互不相同的整数。区间可写成 $f(b)-f(a-1)$。按位枚举会遇到前导零与重复数字。
>
> 用二进制掩码记录已用数字，并带上是否贴上界，即可按数位 DP 计数。 $b \le 1000$，状态很少。
>
> 记忆化 $\textit{dfs}(\textit{pos}, \textit{mask}, \textit{limit})$，前导零不占用掩码，空掩码表示尚未形成数字。

题目要求统计区间 $[a, b]$ 中的数中有多少个数的数位是唯一的，我们可以使用状态压缩和数位 DP 来解决这个问题。

我们可以用一个函数 $f(n)$ 来统计 $[1, n]$ 中的数中有多少个数的数位是唯一的，那么答案就是 $f(b) - f(a - 1)$。

另外，我们可以用一个二进制数来记录数字中出现过的数字，比如数字中出现了 $1, 3, 5$，那么我们可以用 $10101$ 来表示这个状态。

接下来，我们使用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

基本步骤如下：

1. 我们将数字 $n$ 转换为字符串 $\textit{num}$，其中 $\textit{num}[0]$ 为最高位，而 $\textit{num}[\textit{len} - 1]$ 为最低位。
2. 根据题目信息，设计一个函数 $\textit{dfs}(\textit{pos}, \textit{mask}, \textit{limit})$，其中 $\textit{pos}$ 表示当前处理的位置， $\textit{mask}$ 表示当前数字中出现过的数字， $\textit{limit}$ 表示当前位置是否有限制。如果 $\textit{limit}$ 为真，那么当前位置的数字不能超过 $\textit{num}[\textit{pos}]$。

答案为 $\textit{dfs}(0, 0, \textit{true})$。

时间复杂度 $O(10m 2^{10})$，空间复杂度 $O(m 2^{10})$。其中 $m$ 为 $b$ 的位数。

## Solution Explanation (English)

### Solution 1: State Compression + Digit DP

> **Thinking**
>
> We count integers in $[a,b]$ with distinct digits, i.e. $f(b)-f(a-1)$. Digit enumeration must handle leading zeros and repeats.
>
> A bit mask of used digits plus a tight flag is a standard digit DP. $b \le 1000$ keeps the state tiny.
>
> We memoize $\textit{dfs}(\textit{pos}, \textit{mask}, \textit{limit})$. Leading zeros do not occupy the mask; a zero mask means no digit has been placed yet.

The problem asks to count how many numbers in the range $[a, b]$ have unique digits. We can solve this problem using state compression and digit DP.

We can use a function $f(n)$ to count how many numbers in the range $[1, n]$ have unique digits. Then the answer is $f(b) - f(a - 1)$.

In addition, we can use a binary number to record the digits that have appeared in the number. For example, if the digits $1, 3, 5$ have appeared in the number, we can use $10101$ to represent this state.

Next, we use memoization search to implement digit DP. We search from the starting point to the bottom layer to get the number of schemes, return the answer layer by layer and accumulate it, and finally get the final answer from the search starting point.

The basic steps are as follows:

1. We convert the number $n$ into a string $\textit{num}$, where $\textit{num}[0]$ is the highest digit and $\textit{num}[\textit{len} - 1]$ is the lowest digit.
2. Based on the problem information, we design a function $\textit{dfs}(\textit{pos}, \textit{mask}, \textit{limit})$, where $\textit{pos}$ represents the current processing position, $\textit{mask}$ represents the digits that have appeared in the current number, and $\textit{limit}$ represents whether there is a limit at the current position. If $\textit{limit}$ is true, then the digit at the current position cannot exceed $\textit{num}[\textit{pos}]$.

The answer is $\textit{dfs}(0, 0, \textit{true})$.

The time complexity is $O(10m 2^{10})$, and the space complexity is $O(m 2^{10})$, where $m$ is the number of digits in $b$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [a, b]"]) --> A["定义数位 DP 函数 count(x): 统计 ≤ x 的合法数"]
    A --> B["状态 dfs(pos, mask, limit), mask 记录已用数字"]
    B --> C{"pos 到达末尾?"}
    C -->|"是"| D["若 mask ≠ 0 返回 1, 否则返回 0"]
    C -->|"否"| E["枚举当前位 d ≤ 上界, 跳过 mask 中已有的非零位"]
    E --> F["若仍为前导零则保持 mask = 0 向下递归并记忆化"]
    F --> Z(["返回 count(b) - count(a - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3032 Count Numbers With Unique Digits II.js](./3032%20Count%20Numbers%20With%20Unique%20Digits%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-numbers-with-unique-digits-ii/description/
 */

function numberCount(a, b) {
    let num = b.toString();
    const f = Array(num.length).fill(0).map(()=>Array(1 << 10).fill(-1));
    const dfs = (pos, mask, limit)=>{
        if (pos >= num.length) {
            return mask ? 1 : 0;
        }
        if (!limit && f[pos][mask] !== -1) {
            return f[pos][mask];
        }
        const up = limit ? +num[pos] : 9;
        let ans = 0;
        for(let i = 0; i <= up; i++){
            if (mask >> i & 1) {
                continue;
            }
            let nxt = mask | 1 << i;
            if (mask === 0 && i === 0) {
                nxt = 0;
            }
            ans += dfs(pos + 1, nxt, limit && i === up);
        }
        if (!limit) {
            f[pos][mask] = ans;
        }
        return ans;
    };
    const y = dfs(0, 0, true);
    num = (a - 1).toString();
    f.forEach((v)=>v.fill(-1));
    const x = dfs(0, 0, true);
    return y - x;
}
```

### Go

> 源码：[3032 Count Numbers With Unique Digits II.go](./3032%20Count%20Numbers%20With%20Unique%20Digits%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-numbers-with-unique-digits-ii/description/

func numberCount(a int, b int) int {
	num := strconv.Itoa(b)
	f := make([][1 << 10]int, len(num))
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(pos, mask int, limit bool) int
	dfs = func(pos, mask int, limit bool) int {
		if pos >= len(num) {
			if mask != 0 {
				return 1
			}
			return 0
		}
		if !limit && f[pos][mask] != -1 {
			return f[pos][mask]
		}
		up := 9
		if limit {
			up = int(num[pos] - '0')
		}
		ans := 0
		for i := 0; i <= up; i++ {
			if mask>>i&1 == 1 {
				continue
			}
			nxt := mask | 1<<i
			if mask == 0 && i == 0 {
				nxt = 0
			}
			ans += dfs(pos+1, nxt, limit && i == up)
		}
		if !limit {
			f[pos][mask] = ans
		}
		return ans
	}
	y := dfs(0, 0, true)
	num = strconv.Itoa(a - 1)
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	x := dfs(0, 0, true)
	return y - x
}
```

### Rust

> 源码：[3032 Count Numbers With Unique Digits II.rs](./3032%20Count%20Numbers%20With%20Unique%20Digits%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-numbers-with-unique-digits-ii/description/

impl Solution {
    pub fn number_count(a: i32, b: i32) -> i32 {
        fn count(x: i32) -> i32 {
            let s = x.to_string().into_bytes();
            let mut f = vec![[-1i32; 1 << 10]; s.len()];
            fn dfs(
                pos: usize,
                mask: usize,
                limit: bool,
                s: &[u8],
                f: &mut Vec<[i32; 1 << 10]>,
            ) -> i32 {
                if pos >= s.len() {
                    return if mask != 0 { 1 } else { 0 };
                }
                if !limit && f[pos][mask] != -1 {
                    return f[pos][mask];
                }
                let up = if limit { (s[pos] - b'0') as usize } else { 9 };
                let mut ans = 0;
                for i in 0..=up {
                    if (mask >> i) & 1 == 1 {
                        continue;
                    }
                    let nxt = if mask == 0 && i == 0 {
                        0
                    } else {
                        mask | (1 << i)
                    };
                    ans += dfs(pos + 1, nxt, limit && i == up, s, f);
                }
                if !limit {
                    f[pos][mask] = ans;
                }
                ans
            }
            dfs(0, 0, true, &s, &mut f)
        }
        count(b) - count(a - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3032](https://leetcode.cn/problems/count-numbers-with-unique-digits-ii/description/) · [LeetCode #3032](https://leetcode.com/problems/count-numbers-with-unique-digits-ii/description/)。
