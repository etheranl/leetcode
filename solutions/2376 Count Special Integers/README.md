# [2376. 统计特殊整数 (Count Special Integers)](https://leetcode.cn/problems/count-special-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-special-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-special-integers/description/) | 源码：[JavaScript](./2376%20Count%20Special%20Integers.js) · [Go](./2376%20Count%20Special%20Integers.go) · [Rust](./2376%20Count%20Special%20Integers.rs)

## 题目描述

<p>如果一个正整数每一个数位都是 <strong>互不相同</strong>&nbsp;的，我们称它是 <strong>特殊整数</strong> 。</p>

<p>给你一个 <strong>正</strong>&nbsp;整数&nbsp;<code>n</code>&nbsp;，请你返回区间<em>&nbsp;</em><code>[1, n]</code>&nbsp;之间特殊整数的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 20
<b>输出：</b>19
<b>解释：</b>1 到 20 之间所有整数除了 11 以外都是特殊整数。所以总共有 19 个特殊整数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 5
<b>输出：</b>5
<b>解释：</b>1 到 5 所有整数都是特殊整数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>n = 135
<b>输出：</b>110
<b>解释：</b>从 1 到 135 总共有 110 个整数是特殊整数。
不特殊的部分数字为：22 ，114 和 131 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 数位 DP

> **思考**
>
> 统计 $[1,n]$ 中各位数字互不相同的个数。 $n \le 2 \times 10^9$，枚举每个整数不可行。条件只与数位集合有关，适合数位 DP。
>
> 从高位记忆化 $\textit{dfs}(i,\textit{mask},\textit{lead},\textit{limit})$： $\textit{mask}$ 记录已用数字，前导零不占位，上限约束保证不超过 $n$。走到末位且已非前导零则计 $1$。

这道题实际上是求在给定区间 $[l,..r]$ 中，满足条件的数的个数。条件与数的大小无关，而只与数的组成有关，因此可以使用数位 DP 的思想求解。数位 DP 中，数的大小对复杂度的影响很小。

对于区间 $[l,..r]$ 问题，我们一般会将其转化为 $[1,..r]$ 然后再减去 $[1,..l - 1]$ 的问题，即：

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

不过对于本题而言，我们只需要求出区间 $[1,..n]$ 的值即可。

这里我们用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

我们根据题目信息，设计一个函数 $\textit{dfs}(i, \textit{mask}, \textit{lead}, \textit{limit})$，其中：

- 数字 $i$ 表示当前搜索到的位置，我们从高位开始搜索，即 $i = 0$ 表示最高位。
- 数字 $\textit{mask}$ 表示当前数字的状态，即 $\textit{mask}$ 的第 $j$ 位为 $1$ 表示数字 $j$ 已经被使用过。
- 布尔值 $\textit{lead}$ 表示当前是否只包含前导 $0$。
- 布尔值 $\textit{limit}$ 表示当前是否受到上界的限制。

函数的执行过程如下：

如果 $i$ 超过了数字 $n$ 的长度，说明搜索结束，如果此时 $\textit{lead}$ 为真，说明当前数字只包含前导 $0$，直接返回 $0$，否则返回 $1$。

如果 $\textit{limit}$ 为假且 $\textit{lead}$ 为假且 $\textit{mask}$ 的状态已经被记忆化，直接返回记忆化的结果。

否则，我们计算当前数字的上界 $up$，如果 $\textit{limit}$ 为真， $up$ 为当前数字的第 $i$ 位，否则 $up = 9$。

然后我们遍历 $[0, up]$，对于每个数字 $j$，如果 $\textit{mask}$ 的第 $j$ 位为 $1$，说明数字 $j$ 已经被使用过，直接跳过。否则，如果 $\textit{lead}$ 为真且 $j = 0$，说明当前数字只包含前导 $0$，递归搜索下一位，否则递归搜索下一位并更新 $\textit{mask}$ 的状态。

最后，如果 $\textit{limit}$ 为假且 $\textit{lead}$ 为假，将当前状态记忆化。

最终返回答案。

时间复杂度 $O(m \times D 2^D)$，空间复杂度 $O(m 2^D)$。其中 $m$ 为数字 $n$ 的长度，而 $D = 10$。

相似题目：

- [233. 数字 1 的个数](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README.md)
- [357. 统计各位数字都不同的数字个数](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README.md)
- [600. 不含连续 1 的非负整数](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README.md)
- [788. 旋转数字](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README.md)
- [902. 最大为 N 的数字组合](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README.md)
- [1012. 至少有 1 位重复的数字](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README.md)

## Solution Explanation (English)

### Solution 1: State Compression + Digit DP

> **Thinking**
>
> Count integers in $[1,n]$ with distinct digits. $n \le 2 \times 10^9$ forbids enumeration. The predicate depends only on the digit set, so digit DP applies.
>
> Memoize $\textit{dfs}(i,\textit{mask},\textit{lead},\textit{limit})$: $\textit{mask}$ is used digits, leading zeros occupy nothing, and $\textit{limit}$ keeps us $\le n$. A finished non-leading number contributes $1$.

This problem essentially asks for the number of numbers in the given range $[l, ..r]$ that satisfy certain conditions. The conditions are related to the composition of the numbers rather than their size, so we can use the concept of Digit DP to solve it. In Digit DP, the size of the number has little impact on the complexity.

For the range $[l, ..r]$ problem, we generally convert it to the problem of $[1, ..r]$ and then subtract the result of $[1, ..l - 1]$, i.e.:

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

However, for this problem, we only need to find the value for the range $[1, ..n]$.

Here, we use memoized search to implement Digit DP. We search from the starting point downwards, and at the lowest level, we get the number of solutions. We then return the answers layer by layer upwards, and finally get the final answer from the starting point of the search.

Based on the problem information, we design a function $\textit{dfs}(i, \textit{mask}, \textit{lead}, \textit{limit})$, where:

- The digit $i$ represents the current position being searched, starting from the highest digit, i.e., $i = 0$ represents the highest digit.
- The digit $\textit{mask}$ represents the current state of the number, i.e., the $j$-th bit of $\textit{mask}$ being $1$ indicates that the digit $j$ has been used.
- The boolean $\textit{lead}$ indicates whether the current number only contains leading $0$s.
- The boolean $\textit{limit}$ indicates whether the current number is restricted by the upper bound.

The function executes as follows:

If $i$ exceeds the length of the number $n$, it means the search is over. If $\textit{lead}$ is true, it means the current number only contains leading $0$s, so return $0$. Otherwise, return $1$.

If $\textit{limit}$ is false and $\textit{lead}$ is false and the state of $\textit{mask}$ has been memoized, directly return the memoized result.

Otherwise, we calculate the current upper bound $up$. If $\textit{limit}$ is true, $up$ is the $i$-th digit of the current number. Otherwise, $up = 9$.

Then we iterate over $[0, up]$. For each digit $j$, if the $j$-th bit of $\textit{mask}$ is $1$, it means the digit $j$ has been used, so we skip it. Otherwise, if $\textit{lead}$ is true and $j = 0$, it means the current number only contains leading $0$s, so we recursively search the next digit. Otherwise, we recursively search the next digit and update the state of $\textit{mask}$.

Finally, if $\textit{limit}$ is false and $\textit{lead}$ is false, memoize the current state.

Return the final answer.

The time complexity is $O(m \times D 2^D)$, and the space complexity is $O(m 2^D)$, where $m$ is the length of the number $n$, and $D = 10$.

Similar Problems:

- [233. Number of Digit One](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README_EN.md)
- [357. Count Numbers with Unique Digits](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README_EN.md)
- [600. Non-negative Integers without Consecutive Ones](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README_EN.md)
- [788. Rotated Digits](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README_EN.md)
- [902. Numbers At Most N Given Digit Set](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README_EN.md)
- [1012. Numbers with Repeated Digits](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n, 转为十进制字符串 s"]) --> A["初始化记忆化表 f[位][mask], 调用 dfs(0, 0, true, true)"]
    A --> B{"已遍历完所有数位?"}
    B -->|"是"| C(["非前导零返回 1, 否则返回 0"])
    B -->|"否"| D["确定当前位上界 up (受 limit 约束时为 s[i])"]
    D --> E["枚举数字 d 从 0 到 up"]
    E --> F{"d 不在已用集合 mask 中?"}
    F -->|"是"| G["递归累加下位状态 (处理前导零与紧贴上界)"]
    F -->|"否"| E
    G --> Z(["记忆化并返回特殊整数总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2376 Count Special Integers.js](./2376%20Count%20Special%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-special-integers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countSpecialNumbers(n) {
    const s = n.toString();
    const m = s.length;
    const f = Array.from({
        length: m
    }, ()=>Array(1 << 10).fill(-1));
    const dfs = (i, mask, lead, limit)=>{
        if (i >= m) {
            return lead ? 0 : 1;
        }
        if (!limit && !lead && f[i][mask] !== -1) {
            return f[i][mask];
        }
        const up = limit ? +s[i] : 9;
        let ans = 0;
        for(let j = 0; j <= up; ++j){
            if (mask >> j & 1) {
                continue;
            }
            if (lead && j === 0) {
                ans += dfs(i + 1, mask, true, limit && j === up);
            } else {
                ans += dfs(i + 1, mask | 1 << j, false, limit && j === up);
            }
        }
        if (!limit && !lead) {
            f[i][mask] = ans;
        }
        return ans;
    };
    return dfs(0, 0, true, true);
}
```

### Go

> 源码：[2376 Count Special Integers.go](./2376%20Count%20Special%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/count-special-integers/description/

func countSpecialNumbers(n int) int {
	s := strconv.Itoa(n)
	m := len(s)
	f := make([][1 << 10]int, m+1)
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(int, int, bool, bool) int
	dfs = func(i, mask int, lead, limit bool) int {
		if i >= m {
			if lead {
				return 0
			}
			return 1
		}
		if !limit && !lead && f[i][mask] != -1 {
			return f[i][mask]
		}
		up := 9
		if limit {
			up = int(s[i] - '0')
		}
		ans := 0
		for j := 0; j <= up; j++ {
			if mask>>j&1 == 1 {
				continue
			}
			if lead && j == 0 {
				ans += dfs(i+1, mask, true, limit && j == up)
			} else {
				ans += dfs(i+1, mask|1<<j, false, limit && j == up)
			}
		}
		if !limit && !lead {
			f[i][mask] = ans
		}
		return ans
	}
	return dfs(0, 0, true, true)
}
```

### Rust

> 源码：[2376 Count Special Integers.rs](./2376%20Count%20Special%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-special-integers/description/

impl Solution {
    pub fn count_special_numbers(n: i32) -> i32 {
        const PERMUTATIONS: [u32; 100] = [
            1, 0, 0, 0, 0, 0, 0, 0, 0, 0, // A(0, i).
            1, 1, 0, 0, 0, 0, 0, 0, 0, 0, // A(1, i).
            1, 2, 2, 0, 0, 0, 0, 0, 0, 0, // A(2, i).
            1, 3, 6, 6, 0, 0, 0, 0, 0, 0, // A(3, i).
            1, 4, 12, 24, 24, 0, 0, 0, 0, 0, // A(4, i).
            1, 5, 20, 60, 120, 120, 0, 0, 0, 0, // A(5, i).
            1, 6, 30, 120, 360, 720, 720, 0, 0, 0, // A(6, i).
            1, 7, 42, 210, 840, 2_520, 5_040, 5_040, 0, 0, // A(7, i).
            1, 8, 56, 336, 1_680, 6_720, 20_160, 40_320, 40_320, 0, // A(8, i).
            1, 9, 72, 504, 3_024, 15_120, 60_480, 181_440, 362_880, 362_880, // A(9, i).
        ];

        const COUNTS: [u32; 10] = [
            9, 90, 738, 5_274, 32_490, 168_570, 712_890, 2_345_850, 5_611_770, 8_877_690,
        ];

        let n = n.cast_unsigned();
        let mut digits = [0_u8; 10];
        let mut i = 10;
        let mut x = n;

        while x != 0 {
            let digit = x % 10;

            x /= 10;

            i -= 1;
            digits[i] = digit as _;
        }

        let digits = &digits[i..];
        let n_digits = digits.len();

        (if n_digits < 2 {
            n
        } else {
            let mut iter = digits.iter().copied();
            let first_digit = iter.next().unwrap();
            let partial_count = COUNTS[n_digits - 2];
            let mut index = 89 + n_digits;
            let mut result = partial_count + PERMUTATIONS[index] * u32::from(first_digit - 1);
            let mut used_digits = 1_u16 << first_digit;

            loop {
                if let Some(digit) = iter.next() {
                    let probe = 1 << digit;
                    let available_digits = ((1 << digit) - 1) & !used_digits;

                    index -= 11;
                    result += PERMUTATIONS[index] * available_digits.count_ones();

                    if used_digits & probe == 0 {
                        used_digits |= probe;
                    } else {
                        break;
                    }
                } else {
                    result += 1;

                    break;
                }
            }

            result
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2376](https://leetcode.cn/problems/count-special-integers/description/) · [LeetCode #2376](https://leetcode.com/problems/count-special-integers/description/)。
