# [1012. 至少有 1 位重复的数字 (Numbers With Repeated Digits)](https://leetcode.cn/problems/numbers-with-repeated-digits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/numbers-with-repeated-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/numbers-with-repeated-digits/description/) | 源码：[JavaScript](./1012%20Numbers%20With%20Repeated%20Digits.js) · [Go](./1012%20Numbers%20With%20Repeated%20Digits.go) · [Rust](./1012%20Numbers%20With%20Repeated%20Digits.rs)

## 题目描述

<p>给定正整数&nbsp;<code>n</code>，返回在<em>&nbsp;</em><code>[1, n]</code><em>&nbsp;</em>范围内具有 <strong>至少 1 位</strong> 重复数字的正整数的个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 20
<strong>输出：</strong>1
<strong>解释：</strong>具有至少 1 位重复数字的正数（&lt;= 20）只有 11 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 100
<strong>输出：</strong>10
<strong>解释：</strong>具有至少 1 位重复数字的正数（&lt;= 100）有 11，22，33，44，55，66，77，88，99 和 100 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 1000
<strong>输出：</strong>262
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 数位 DP

> **思考**
>
> 直接枚举 $[1,n]$ 并检查是否有重复数位， $n\le 10^9$ 不可行。改统计没有重复数位的个数 $f(n)$，答案即为 $n-f(n)$。
>
> 数位逐位填写时，已用过的数字集合决定下一步还能选什么，前导零不应占用集合，且上界受 $n$ 的数位约束。集合大小为 $10$，可用二进制掩码表示。
>
> 记忆化 $\textit{dfs}(i,\textit{mask},\textit{lead},\textit{limit})$ 按第 $i$ 位枚举合法数字：仍为前导零则掩码不变；否则仅当该位未出现过才继续。终点在非前导零时计 $1$。

题目要求统计 $[1,..n]$ 中至少有一位重复的数字的个数，我们可以换一种思路，用一个函数 $f(n)$ 统计 $[1,..n]$ 中没有重复数字的个数，那么答案就是 $n - f(n)$。

另外，我们可以用一个二进制数来记录数字中出现过的数字，比如数字中出现了 $1$, $2$, $4$，那么对应的二进制数就是 $\underline{1}0\underline{1}\underline{1}0$。

接下来，我们用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

基本步骤如下：

我们将数字 $n$ 转为字符串 $s$，接下来，我们设计一个函数 $\textit{dfs}(i, \textit{mask}, \textit{lead}, \textit{limit})$，其中：

- 数字 $i$ 表示当前处理的数字下标，从 $0$ 开始。
- 数字 $\textit{mask}$ 表示当前数字中出现过的数字，用二进制数表示。其中 $\textit{mask}$ 的二进制的第 $j$ 位为 $1$ 表示数字 $j$ 出现过，为 $0$ 表示数字 $j$ 没有出现过。
- 布尔值 $\textit{lead}$ 表示是否只包含前导零。
- 布尔值 $\textit{limit}$ 表示当前位置是否受到上界的限制。

函数的执行过程如下：

如果 $i$ 大于等于 $m$，说明我们已经处理完了所有的位数，此时如果 $\textit{lead}$ 为真，说明当前的数字是前导零，我们应当返回 $0$；否则，我们应当返回 $1$。

否则，我们计算当前位置的上界 $up$，如果 $\textit{limit}$ 为真，则 $up$ 为 $s[i]$ 对应的数字，否则 $up$ 为 $9$。

然后，我们在 $[0, up]$ 的范围内枚举当前位置的数字 $j$，如果 $j$ 为 $0$ 且 $\textit{lead}$ 为真，我们递归计算 $\textit{dfs}(i + 1, \textit{mask}, \textit{true}, \textit{limit} \wedge j = up)$；否则，如果 $\textit{mask}$ 的第 $j$ 位为 $0$，我们递归计算 $\textit{dfs}(i + 1, \textit{mask} \,|\, 2^j, \textit{false}, \textit{limit} \wedge j = up)$。累加所有的结果即为答案。

答案为 $n - \textit{dfs}(0, 0, \textit{true}, \textit{true})$。

时间复杂度 $O(D 2^D \log n)$，空间复杂度 $O(2^D \log n)$。其中 $D = 10$。

相似题目：

- [233. 数字 1 的个数](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README.md)
- [357. 统计各位数字都不同的数字个数](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README.md)
- [600. 不含连续 1 的非负整数](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README.md)
- [788. 旋转数字](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README.md)
- [902. 最大为 N 的数字组合](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README.md)
- [2376. 统计特殊整数](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README.md)

## Solution Explanation (English)

### Solution 1: State Compression + Digit DP

> **Thinking**
>
> Scanning $[1,n]$ for a repeated digit fails at $n\le 10^9$. Counting integers with all distinct digits, $f(n)$, yields the answer $n-f(n)$.
>
> When digits are filled from the left, the set of used digits constrains the next choice; leading zeros must not occupy the set, and the prefix is bounded by $n$. Ten digits fit in a bit mask.
>
> Memoized $\textit{dfs}(i,\textit{mask},\textit{lead},\textit{limit})$ enumerates digit $i$: a leading zero leaves the mask unchanged; otherwise a unused digit is appended. A completed number counts if it is not leading zeros.

The problem requires counting the number of integers in the range $[1, .., n]$ that have at least one repeated digit. We can approach this by defining a function $f(n)$ that counts the number of integers in the range $[1, .., n]$ with no repeated digits. Then, the answer is $n - f(n)$.

Additionally, we can use a binary number to record the digits that have appeared in the number. For example, if the digits $1$, $2$, and $4$ have appeared, the corresponding binary number is $\underline{1}0\underline{1}\underline{1}0$.

Next, we use memoization to implement digit DP. We start searching from the top, get the number of solutions at the bottom, and return the answers layer by layer until we get the final answer from the starting point.

The basic steps are as follows:

We convert the number $n$ into a string $s$. Next, we design a function $\textit{dfs}(i, \textit{mask}, \textit{lead}, \textit{limit})$, where:

- The integer $i$ represents the current digit index, starting from $0$.
- The integer $\textit{mask}$ represents the digits that have appeared so far, using a binary number. The $j$-th bit of $\textit{mask}$ being $1$ indicates that digit $j$ has appeared, while $0$ indicates it has not.
- The boolean $\textit{lead}$ indicates whether the current number contains only leading zeros.
- The boolean $\textit{limit}$ indicates whether the current position is restricted by the upper bound.

The function executes as follows:

If $i$ is greater than or equal to $m$, it means we have processed all digits. If $\textit{lead}$ is true, it means the current number is a leading zero, and we should return $0$. Otherwise, we should return $1$.

Otherwise, we calculate the upper bound $up$. If $\textit{limit}$ is true, then $up$ is the digit corresponding to $s[i]$. Otherwise, $up$ is $9$.

Then, we enumerate the current digit $j$ in the range $[0, up]$. If $j$ is $0$ and $\textit{lead}$ is true, we recursively calculate $\textit{dfs}(i + 1, \textit{mask}, \textit{true}, \textit{limit} \wedge j = up)$. Otherwise, if the $j$-th bit of $\textit{mask}$ is $0$, we recursively calculate $\textit{dfs}(i + 1, \textit{mask} \,|\, 2^j, \textit{false}, \textit{limit} \wedge j = up)$. We accumulate all the results as the answer.

The answer is $n - \textit{dfs}(0, 0, \textit{true}, \textit{true})$.

The time complexity is $O(D 2^D \log n)$, and the space complexity is $O(2^D \log n)$, where $D = 10$.

Similar problems:

- [233. Number of Digit One](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README_EN.md)
- [357. Count Numbers with Unique Digits](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README_EN.md)
- [600. Non-negative Integers without Consecutive Ones](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README_EN.md)
- [788. Rotated Digits](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README_EN.md)
- [902. Numbers At Most N Given Digit Set](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README_EN.md)
- [2376. Count Special Integers](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["转为十进制串并设记忆化数组 f[m][1024]"]
    A --> B["定义数位 DP 函数 dfs(i, mask, lead, limit)"]
    B --> C{"到达末位 i ≥ m?"}
    C -->|"是"| D["返回 lead ? 0 : 1"]
    C -->|"否"| E["按上界枚举数字 d, 跳过已出现在 mask 中的数字"]
    E --> F["区分前导零与正常数位更新 mask 后递归累加"]
    F --> Z(["返回 n - dfs(0, 0, true, true)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1012 Numbers With Repeated Digits.js](./1012%20Numbers%20With%20Repeated%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/numbers-with-repeated-digits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function numDupDigitsAtMostN(n) {
    const s = n.toString();
    const m = s.length;
    const f = Array.from({
        length: m
    }, ()=>Array(1 << 10).fill(-1));
    const dfs = (i, mask, lead, limit)=>{
        if (i >= m) {
            return lead ? 0 : 1;
        }
        if (!lead && !limit && f[i][mask] !== -1) {
            return f[i][mask];
        }
        const up = limit ? parseInt(s[i]) : 9;
        let ans = 0;
        for(let j = 0; j <= up; j++){
            if (lead && j === 0) {
                ans += dfs(i + 1, mask, true, limit && j === up);
            } else if ((mask >> j & 1) === 0) {
                ans += dfs(i + 1, mask | 1 << j, false, limit && j === up);
            }
        }
        if (!lead && !limit) {
            f[i][mask] = ans;
        }
        return ans;
    };
    return n - dfs(0, 0, true, true);
}
```

### Go

> 源码：[1012 Numbers With Repeated Digits.go](./1012%20Numbers%20With%20Repeated%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/numbers-with-repeated-digits/description/

func numDupDigitsAtMostN(n int) int {
	s := []byte(strconv.Itoa(n))
	m := len(s)
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, 1<<10)
		for j := range f[i] {
			f[i][j] = -1
		}
	}

	var dfs func(i, mask int, lead, limit bool) int
	dfs = func(i, mask int, lead, limit bool) int {
		if i >= m {
			if lead {
				return 0
			}
			return 1
		}
		if !lead && !limit && f[i][mask] != -1 {
			return f[i][mask]
		}
		up := 9
		if limit {
			up = int(s[i] - '0')
		}
		ans := 0
		for j := 0; j <= up; j++ {
			if lead && j == 0 {
				ans += dfs(i+1, mask, true, limit && j == up)
			} else if mask>>j&1 == 0 {
				ans += dfs(i+1, mask|(1<<j), false, limit && j == up)
			}
		}
		if !lead && !limit {
			f[i][mask] = ans
		}
		return ans
	}
	return n - dfs(0, 0, true, true)
}
```

### Rust

> 源码：[1012 Numbers With Repeated Digits.rs](./1012%20Numbers%20With%20Repeated%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/numbers-with-repeated-digits/description/

impl Solution {
    fn get_digits(mut n: u32, buffer: &mut [u8; 10]) -> &[u8] {
        let mut start = 10;

        while n != 0 {
            start -= 1;
            buffer[start] = (n % 10) as _;
            n /= 10;
        }

        &buffer[start..]
    }

    fn arrangements(mut m: u32, n: u32) -> u32 {
        let mut result = 1;

        for _ in 0..n {
            result *= m;
            m -= 1;
        }

        result
    }

    pub fn num_dup_digits_at_most_n(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut buffer = [0_u8; 10];
        let digits = Self::get_digits(n, &mut buffer);
        let digits_length = digits.len() as u32;
        let mut all_uniques = 1;

        for length in 1..digits_length {
            all_uniques += 9 * Self::arrangements(9, length - 1);
        }

        let mut used = [false; 10];

        for (i, &digit) in (1..).zip(digits) {
            let start = u8::from(i == 1);
            let selections = (start..digit).filter(|&d| !used[usize::from(d)]).count() as u32;

            all_uniques += selections * Self::arrangements(10 - i, digits_length - i);

            if let used_value @ false = &mut used[usize::from(digit)] {
                *used_value = true;
            } else {
                all_uniques -= 1;

                break;
            }
        }

        (n - all_uniques) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1012](https://leetcode.cn/problems/numbers-with-repeated-digits/description/) · [LeetCode #1012](https://leetcode.com/problems/numbers-with-repeated-digits/description/)。
