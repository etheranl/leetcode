# [1573. 分割字符串的方案数 (Number of Ways to Split a String)](https://leetcode.cn/problems/number-of-ways-to-split-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-split-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-split-a-string/description/) | 源码：[JavaScript](./1573%20Number%20of%20Ways%20to%20Split%20a%20String.js) · [Go](./1573%20Number%20of%20Ways%20to%20Split%20a%20String.go) · [Rust](./1573%20Number%20of%20Ways%20to%20Split%20a%20String.rs)

## 题目描述

<p>给你一个二进制串&nbsp;<code>s</code>&nbsp; （一个只包含 0 和 1 的字符串），我们可以将 <code>s</code>&nbsp;分割成 3 个 <strong>非空</strong>&nbsp;字符串 s1, s2, s3 （s1 + s2 + s3 = s）。</p>

<p>请你返回分割&nbsp;<code>s</code>&nbsp;的方案数，满足 s1，s2 和 s3 中字符 &#39;1&#39; 的数目相同。</p>

<p>由于答案可能很大，请将它对 10^9 + 7 取余后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;10101&quot;
<strong>输出：</strong>4
<strong>解释：</strong>总共有 4 种方法将 s 分割成含有 &#39;1&#39; 数目相同的三个子字符串。
&quot;1|010|1&quot;
&quot;1|01|01&quot;
&quot;10|10|1&quot;
&quot;10|1|01&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;1001&quot;
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;0000&quot;
<strong>输出：</strong>3
<strong>解释：</strong>总共有 3 种分割 s 的方法。
&quot;0|0|00&quot;
&quot;0|00|0&quot;
&quot;00|0|0&quot;
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;100100010100110&quot;
<strong>输出：</strong>12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s[i] == &#39;0&#39;</code>&nbsp;或者&nbsp;<code>s[i] == &#39;1&#39;</code></li>
	<li><code>3 &lt;= s.length &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 把字符串切成三段，使每段中 $1$ 的个数相同。 $n\le 10^5$，不能枚举两个切点。三段的 $1$ 数必须都等于总数的三分之一。
>
> 总数不能被 $3$ 整除则无解；全 $0$ 时任意两个切点都合法，方案为 $C_{n-1}^{2}$。否则找到第 $\textit{cnt}$ 与第 $\textit{cnt}+1$ 个 $1$ 的位置作为第一刀的可选区间，第 $2\textit{cnt}$ 与第 $2\textit{cnt}+1$ 个 $1$ 作为第二刀的可选区间，两段长度相乘即方案数。

我们先遍历字符串 $s$，统计其中字符 $1$ 的个数 $\textit{cnt}$，如果 $\textit{cnt}$ 不能被 $3$ 整除，那么无法分割，直接返回 $0$。如果 $\textit{cnt}$ 为 $0$，说明字符串中没有字符 $1$，我们可以在 $n-1$ 个位置中任意选择两个位置，将字符串分割成三个子串，那么方案数就是 $C_{n-1}^2$。

如果 $\textit{cnt} \gt 0$，我们将 $\textit{cnt}$ 更新为 $\frac{\textit{cnt}}{3}$，即每个子串中字符 $1$ 的个数。

接下来我们找到第一个子字符串的右边界的最小下标，记为 $i_1$，第一个子字符串的右边界的最大下标（不包含），记为 $i_2$；第二个子字符串的右边界的最小下标，记为 $j_1$，第二个子字符串的右边界的最大下标（不包含），记为 $j_2$。那么方案数就是 $(i_2-i_1) \times (j_2-j_1)$。

注意答案可能很大，需要对 $10^9+7$ 取模。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

相似题目：

- [927. 三等分](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0927.Three%20Equal%20Parts/README.md)

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Split the string into three pieces with equally many ones. $n\le 10^5$, so we cannot try every pair of cuts. Each piece must contain exactly one third of the ones.
>
> If the total is not divisible by three there is no split; if there is no one at all, any two cuts work and the count is $C_{n-1}^{2}$. Otherwise the first cut may sit anywhere between the $\textit{cnt}$-th and $(\textit{cnt}+1)$-th one, and the second cut between the $2\textit{cnt}$-th and $(2\textit{cnt}+1)$-th. The product of those two gap lengths is the answer.

First, we traverse the string $s$ and count the number of characters $1$, denoted as $\textit{cnt}$. If $\textit{cnt}$ cannot be divided by $3$, then it is impossible to split the string, so we directly return $0$. If $\textit{cnt}$ is $0$, it means there are no characters $1$ in the string. We can choose any two positions out of $n-1$ positions to split the string into three substrings, so the number of ways is $C_{n-1}^2$.

If $\textit{cnt} \gt 0$, we update $\textit{cnt}$ to $\frac{\textit{cnt}}{3}$, which is the number of characters $1$ in each substring.

Next, we find the minimum index of the right boundary of the first substring, denoted as $i_1$, and the maximum index of the right boundary of the first substring (exclusive), denoted as $i_2$. Similarly, we find the minimum index of the right boundary of the second substring, denoted as $j_1$, and the maximum index of the right boundary of the second substring (exclusive), denoted as $j_2$. Then the number of ways is $(i_2 - i_1) \times (j_2 - j_1)$.

Note that the answer may be very large, so we need to take the modulo $10^9+7$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

Similar problems:

- [927. Three Equal Parts](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0927.Three%20Equal%20Parts/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["统计字符串中 '1' 的总个数 ones"]
    A --> B{"ones % 3 ≠ 0?"}
    B -->|"是"| C(["无法三等分，返回 0"])
    B -->|"否"| D{"ones 等于 0?"}
    D -->|"是"| E(["全 0 任选两切点，返回 C(n-1, 2)"])
    D -->|"否"| F["求第 1/3 与 2/3 组边界间 '0' 的间隔数 ways1 与 ways2"]
    F --> Z(["返回 (ways1 × ways2) % MOD"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1573 Number of Ways to Split a String.js](./1573%20Number%20of%20Ways%20to%20Split%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-split-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var numWays = function(s) {
  const MOD = 1e9 + 7;
  let ones = 0;

  for (const char of s) {
    if (char === '1') ones++;
  }

  if (ones % 3 !== 0) return 0;
  if (ones === 0) {
    return Number((BigInt(s.length - 1) * BigInt(s.length - 2) / 2n) % BigInt(MOD));
  }

  const targetOnes = ones / 3;
  let firstCount = 0;
  let secondCount = 0;
  let currentOnes = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1') currentOnes++;
    if (currentOnes === targetOnes) firstCount++;
    else if (currentOnes === 2 * targetOnes) secondCount++;
  }

  return Number((BigInt(firstCount) * BigInt(secondCount)) % BigInt(MOD));
};
```

### Go

> 源码：[1573 Number of Ways to Split a String.go](./1573%20Number%20of%20Ways%20to%20Split%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-split-a-string/description/

func numWays(s string) int {
	cnt := 0
	for _, c := range s {
		if c == '1' {
			cnt++
		}
	}
	m := cnt % 3
	if m != 0 {
		return 0
	}
	const mod = 1e9 + 7
	n := len(s)
	if cnt == 0 {
		return (n - 1) * (n - 2) / 2 % mod
	}
	cnt /= 3
	find := func(x int) int {
		t := 0
		for i := 0; ; i++ {
			if s[i] == '1' {
				t++
				if t == x {
					return i
				}
			}
		}
	}
	i1, i2 := find(cnt), find(cnt+1)
	j1, j2 := find(cnt*2), find(cnt*2+1)
	return (i2 - i1) * (j2 - j1) % mod
}
```

### Rust

> 源码：[1573 Number of Ways to Split a String.rs](./1573%20Number%20of%20Ways%20to%20Split%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-split-a-string/description/

impl Solution {
    pub fn num_ways(s: String) -> i32 {
        let ones = s.bytes().filter(|&c| c == b'1').count();

        if ones % 3 == 0 {
            (if ones == 0 {
                let n = s.len() as u64;

                (n - 1) * (n - 2) / 2
            } else {
                let substring_ones = ones / 3;
                let mut iter = (0..).zip(s.bytes()).filter(|&(_, c)| c == b'1').map(|(i, _)| i);
                let start_1 = iter.nth(substring_ones - 1).unwrap();
                let end_1 = iter.next().unwrap();
                let length_1 = end_1 - start_1;

                let start_2 = if substring_ones == 1 {
                    end_1
                } else {
                    iter.nth(substring_ones - 2).unwrap()
                };

                let end_2 = iter.next().unwrap();

                let length_2 = end_2 - start_2;

                length_1 * length_2
            } % 1_000_000_007) as _
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1573](https://leetcode.cn/problems/number-of-ways-to-split-a-string/description/) · [LeetCode #1573](https://leetcode.com/problems/number-of-ways-to-split-a-string/description/)。
