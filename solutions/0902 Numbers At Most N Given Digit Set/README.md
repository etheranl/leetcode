# [902. 最大为 N 的数字组合 (Numbers At Most N Given Digit Set)](https://leetcode.cn/problems/numbers-at-most-n-given-digit-set/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`字符串`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/numbers-at-most-n-given-digit-set/description/) · [LeetCode 英文题面](https://leetcode.com/problems/numbers-at-most-n-given-digit-set/description/) | 源码：[JavaScript](./902%20Numbers%20At%20Most%20N%20Given%20Digit%20Set.js) · [Go](./902%20Numbers%20At%20Most%20N%20Given%20Digit%20Set.go) · [Rust](./902%20Numbers%20At%20Most%20N%20Given%20Digit%20Set.rs)

## 题目描述

<p>给定一个按&nbsp;<strong>非递减顺序</strong>&nbsp;排列的数字数组<meta charset="UTF-8" />&nbsp;<code>digits</code>&nbsp;。你可以用任意次数&nbsp;<code>digits[i]</code>&nbsp;来写的数字。例如，如果<meta charset="UTF-8" />&nbsp;<code>digits = ['1','3','5']</code>，我们可以写数字，如<meta charset="UTF-8" />&nbsp;<code>'13'</code>,&nbsp;<code>'551'</code>, 和&nbsp;<code>'1351315'</code>。</p>

<p>返回 <em>可以生成的小于或等于给定整数 <code>n</code> 的正整数的个数</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>digits = ["1","3","5","7"], n = 100
<strong>输出：</strong>20
<strong>解释：</strong>
可写出的 20 个数字是：
1, 3, 5, 7, 11, 13, 15, 17, 31, 33, 35, 37, 51, 53, 55, 57, 71, 73, 75, 77.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>digits = ["1","4","9"], n = 1000000000
<strong>输出：</strong>29523
<strong>解释：</strong>
我们可以写 3 个一位数字，9 个两位数字，27 个三位数字，
81 个四位数字，243 个五位数字，729 个六位数字，
2187 个七位数字，6561 个八位数字和 19683 个九位数字。
总共，可以使用D中的数字写出 29523 个整数。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong>digits = ["7"], n = 8
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= digits.length &lt;= 9</code></li>
	<li><code>digits[i].length == 1</code></li>
	<li><code>digits[i]</code>&nbsp;是从&nbsp;<code>'1'</code>&nbsp;到&nbsp;<code>'9'</code> 的数</li>
	<li><code>digits</code>&nbsp;中的所有值都 <strong>不同</strong>&nbsp;</li>
	<li><code>digits</code>&nbsp;按&nbsp;<strong>非递减顺序</strong>&nbsp;排列</li>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 用给定数位拼出不超过 $n$ 的正整数，按长度枚举全部排列会在接近 $n$ 的位数上重复展开相同前缀。方案数只取决于当前位、是否仍为前导零、以及是否贴着上界。
>
> 将 $n$ 写成字符串 $s$，记忆化搜索 $\textit{dfs}(i, \textit{lead}, \textit{limit})$：前导零可继续填 $0$，否则只能填 $\textit{digits}$ 中的数字，并按 $\textit{limit}$ 限制本界。处理完所有位后，非前导零的构造计为 $1$。

这道题实际上是求在给定区间 $[l,..r]$ 中，由 $\textit{digits}$ 中的数字生成的正整数的个数。个数与数的位数以及每一位上的数字有关。我们可以用数位 DP 的思路来解决这道题。数位 DP 中，数的大小对复杂度的影响很小。

对于区间 $[l,..r]$ 问题，我们一般会将其转化为 $[1,..r]$ 然后再减去 $[1,..l - 1]$ 的问题，即：

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

不过对于本题而言，我们只需要求出区间 $[1,..r]$ 的值即可。

这里我们用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

基本步骤如下：

我们将数字 $n$ 转化为字符串 $s$，记字符串 $s$ 的长度为 $m$。

接下来，我们设计一个函数 $\textit{dfs}(i, \textit{lead}, \textit{limit})$，表示当前处理到字符串的第 $i$ 位，到最后一位的方案数。其中：

- 数字 $i$ 表示当前处理到字符串 $s$ 的第 $i$ 位；
- 布尔值 $\textit{lead}$ 表示是否只包含前导零；
- 布尔值 $\textit{limit}$ 表示当前位置是否受到上界的限制。

函数的执行过程如下：

如果 $i$ 大于等于 $m$，说明我们已经处理完了所有的位数，此时如果 $\textit{lead}$ 为真，说明当前的数字是前导零，我们应当返回 $0$；否则，我们应当返回 $1$。

否则，我们计算当前位置的上界 $up$，如果 $\textit{limit}$ 为真，则 $up$ 为 $s[i]$ 对应的数字，否则 $up$ 为 $9$。

然后，我们在 $[0, up]$ 的范围内枚举当前位置的数字 $j$，如果 $j$ 为 $0$ 且 $\textit{lead}$ 为真，我们递归计算 $\textit{dfs}(i + 1, \textit{true}, \textit{limit} \wedge j = up)$；否则，如果 $j$ 在 $\textit{digits}$ 中，我们递归计算 $\textit{dfs}(i + 1, \textit{false}, \textit{limit} \wedge j = up)$。累加所有的结果即为答案。

最后，我们返回 $\textit{dfs}(0, \textit{true}, \textit{true})$ 即可。

时间复杂度 $O(D \log n)$，空间复杂度 $O(\log n)$。其中 $D = 10$。

相似题目：

- [233. 数字 1 的个数](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README.md)
- [357. 统计各位数字都不同的数字个数](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README.md)
- [600. 不含连续 1 的非负整数](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README.md)
- [788. 旋转数字](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README.md)
- [1012. 至少有 1 位重复的数字](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README.md)
- [2376. 统计特殊整数](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Building every number from $\textit{digits}$ and testing $x \le n$ re-expands the same prefixes near the decimal length of $n$. The count depends only on the position, whether we still have leading zeros, and whether we are tight against the upper bound.
>
> Write $n$ as $s$ and memoize $\textit{dfs}(i, \textit{lead}, \textit{limit})$: a leading-zero state may still place $0$, otherwise only digits from $\textit{digits}$ are allowed, clipped by $\textit{limit}$. A finished number counts as $1$ only if it is not all leading zeros.

This problem essentially asks for the number of positive integers that can be generated from the digits in digits within the given range $[l, .., r]$. The count depends on the number of digits and the value of each digit. We can solve this problem using the Digit DP approach. In Digit DP, the size of the number has little impact on the complexity.

For the range $[l, .., r]$ problem, we generally convert it to the problem of $[1, .., r]$ and then subtract the result of $[1, .., l - 1]$, i.e.,

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

However, for this problem, we only need to find the value for the range $[1, .., r]$.

Here, we use memoization to implement Digit DP. We start searching from the top, get the number of solutions at the bottom, and return the answers layer by layer until we get the final answer from the starting point.

The basic steps are as follows:

We convert the number $n$ into a string $s$ and denote the length of the string $s$ as $m$.

Next, we design a function $\textit{dfs}(i, \textit{lead}, \textit{limit})$ to represent the number of solutions from the current $i$-th digit to the last digit of the string. Here:

- The integer $i$ represents the current position in the string $s$.
- The boolean $\textit{lead}$ indicates whether the current number contains only leading zeros.
- The boolean $\textit{limit}$ indicates whether the current position is restricted by the upper bound.

The function executes as follows:

If $i$ is greater than or equal to $m$, it means we have processed all digits. If $\textit{lead}$ is true, it means the current number is a leading zero, and we should return $0$. Otherwise, we should return $1$.

Otherwise, we calculate the upper bound $up$. If $\textit{limit}$ is true, then $up$ is the digit corresponding to $s[i]$. Otherwise, $up$ is $9$.

Then, we enumerate the current digit $j$ in the range $[0, up]$. If $j$ is $0$ and $\textit{lead}$ is true, we recursively calculate $\textit{dfs}(i + 1, \textit{true}, \textit{limit} \wedge j = up)$. Otherwise, if $j$ is in $\textit{digits}$, we recursively calculate $\textit{dfs}(i + 1, \textit{false}, \textit{limit} \wedge j = up)$. We accumulate all the results as the answer.

Finally, we return $\textit{dfs}(0, \textit{true}, \textit{true})$.

The time complexity is $O(D \log n)$, and the space complexity is $O(\log n)$, where $D = 10$.

Similar problems:

- [233. Number of Digit One](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0233.Number%20of%20Digit%20One/README_EN.md)
- [357. Count Numbers with Unique Digits](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README_EN.md)
- [600. Non-negative Integers without Consecutive Ones](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README_EN.md)
- [788. Rotated Digits](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README_EN.md)
- [1012. Numbers With Repeated Digits](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README_EN.md)
- [2376. Count Special Integers](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入可用数字集 digits 与上限整数 n"]) --> A["将 n 转为字符串 s，记忆化搜索 dfs(i, lead, limit)"]
    A --> B{"i == len(s)?"}
    B -->|"是"| C["若非全前导零返回 1，否则返回 0"]
    B -->|"否"| D{"处于前导零状态 lead?"}
    D -->|"是"| E["可跳过本位继续前置空位 dfs(i+1, true, false)"]
    D -->|"否"| F["确定当前位上界 up = limit ? s[i] : 9"]
    E --> F
    F --> G["枚举 digits 中 ≤ up 的数字递归累加方案数"]
    G --> Z(["返回总构造个数 dfs(0, true, true)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[902 Numbers At Most N Given Digit Set.js](./902%20Numbers%20At%20Most%20N%20Given%20Digit%20Set.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/numbers-at-most-n-given-digit-set/description/
 */

/**
 * @param {string[]} digits
 * @param {number} n
 * @return {number}
 */
function atMostNGivenDigitSet(digits, n) {
    const s = n.toString();
    const m = s.length;
    const f = Array(m).fill(-1);
    const nums = new Set(digits.map((d)=>parseInt(d)));
    const dfs = (i, lead, limit)=>{
        if (i >= m) {
            return lead ? 0 : 1;
        }
        if (!lead && !limit && f[i] !== -1) {
            return f[i];
        }
        const up = limit ? +s[i] : 9;
        let ans = 0;
        for(let j = 0; j <= up; ++j){
            if (!j && lead) {
                ans += dfs(i + 1, true, limit && j === up);
            } else if (nums.has(j)) {
                ans += dfs(i + 1, false, limit && j === up);
            }
        }
        if (!lead && !limit) {
            f[i] = ans;
        }
        return ans;
    };
    return dfs(0, true, true);
}
```

### Go

> 源码：[902 Numbers At Most N Given Digit Set.go](./902%20Numbers%20At%20Most%20N%20Given%20Digit%20Set.go)

```go
// @desc see:https://leetcode.com/problems/numbers-at-most-n-given-digit-set/description/

func atMostNGivenDigitSet(digits []string, n int) int {
	s := strconv.Itoa(n)
	m := len(s)
	f := make([]int, m)
	for i := range f {
		f[i] = -1
	}
	nums := map[int]bool{}
	for _, d := range digits {
		x, _ := strconv.Atoi(d)
		nums[x] = true
	}
	var dfs func(i int, lead, limit bool) int
	dfs = func(i int, lead, limit bool) int {
		if i >= m {
			if lead {
				return 0
			}
			return 1
		}
		if !lead && !limit && f[i] != -1 {
			return f[i]
		}
		up := 9
		if limit {
			up = int(s[i] - '0')
		}
		ans := 0
		for j := 0; j <= up; j++ {
			if j == 0 && lead {
				ans += dfs(i+1, true, limit && j == up)
			} else if nums[j] {
				ans += dfs(i+1, false, limit && j == up)
			}
		}
		if !lead && !limit {
			f[i] = ans
		}
		return ans
	}
	return dfs(0, true, true)
}
```

### Rust

> 源码：[902 Numbers At Most N Given Digit Set.rs](./902%20Numbers%20At%20Most%20N%20Given%20Digit%20Set.rs)

```rust
// @desc see:https://leetcode.com/problems/numbers-at-most-n-given-digit-set/description/

impl Solution {
    fn get_mapping(digits: &[String]) -> [u8; 10] {
        let mut result = [0_u8; 10];
        let mut iter = digits.iter().map(|digit| usize::from(digit.as_bytes()[0] - b'0'));
        let mut start = iter.next().unwrap();
        let mut count = 1;

        for end in iter {
            for target in &mut result[start..end] {
                *target = count;
            }

            start = end;
            count += 1;
        }

        for target in &mut result[start..] {
            *target = count;
        }

        result
    }

    fn get_digits(mut num: u32, buffer: &mut [u8; 10]) -> &[u8] {
        let mut i = 10;

        while num != 0 {
            i -= 1;
            buffer[i] = (num % 10) as _;
            num /= 10;
        }

        &buffer[i..]
    }

    pub fn at_most_n_given_digit_set(digits: Vec<String>, n: i32) -> i32 {
        let base = digits.len() as u32;
        let mapping = Self::get_mapping(&digits);
        let mut buffer = [0; 10];
        let n_digits = Self::get_digits(n.cast_unsigned(), &mut buffer);
        let mut result = 1;
        let mut exp = 1;

        for _ in 1..n_digits.len() {
            exp *= base;
            result += exp;
        }

        for &digit in n_digits {
            let digit = usize::from(digit);
            let mapped = mapping[digit];

            if mapped == 0 {
                result -= 1;

                break;
            } else if mapped == mapping[digit - 1] {
                result += exp * u32::from(mapped) - 1;

                break;
            }

            result += exp * u32::from(mapped - 1);
            exp /= base;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #902](https://leetcode.cn/problems/numbers-at-most-n-given-digit-set/description/) · [LeetCode #902](https://leetcode.com/problems/numbers-at-most-n-given-digit-set/description/)。
