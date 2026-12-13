# [2489. 固定比率的子字符串数 (Number of Substrings With Fixed Ratio) 🔒](https://leetcode.cn/problems/number-of-substrings-with-fixed-ratio/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-substrings-with-fixed-ratio/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/) | 源码：[JavaScript](./2489%20Number%20of%20Substrings%20With%20Fixed%20Ratio.js) · [Go](./2489%20Number%20of%20Substrings%20With%20Fixed%20Ratio.go) · [Rust](./2489%20Number%20of%20Substrings%20With%20Fixed%20Ratio.rs)

## 题目描述

<p>给定一个二进制字符串 <code>s</code>&nbsp;和两个整数 <code>num1</code> 和 <code>num2</code>。<code>num1</code> 和 <code>num2</code> 为互质。</p>

<p><strong>比率子串&nbsp;</strong>是 s 的子串，其中子串中 <code>0</code> 的数量与 <code>1</code>&nbsp;的数量之比正好是&nbsp;<code>num1 : num2</code>。</p>

<ul>
	<li>例如，如果 <code>num1 = 2</code>&nbsp;和 <code>num2 = 3</code>，那么 <code>"01011"</code>&nbsp;和 <code>"1110000111"</code>&nbsp;是比率子串，而 <code>"11000"</code>&nbsp;不是。</li>
</ul>

<p>返回 <em><code>s</code> 的&nbsp;<strong>非空&nbsp;</strong>比率子串的个数。</em></p>

<p><b>注意</b>:</p>

<ul>
	<li><strong>子串&nbsp;</strong>是字符串中连续的字符序列。</li>
	<li>如果 <code>gcd(x, y) == 1</code>，则 <code>x</code> 和 <code>y</code> 为&nbsp;<strong>互质</strong>，其中 <code>gcd(x, y)</code>&nbsp;为 <code>x</code>&nbsp;和 <code>y</code> 的最大公约数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s = "0110011", num1 = 1, num2 = 2
<strong>输出:</strong> 4
<strong>解释:</strong> 有 4 个非空的比率子串。
- 子字符串 s[0..2]: "<u>011</u>0011"。它包含一个 0 和两个 1。比例是 1:2。
- 子字符串 s[1..4]: "0<u>110</u>011"。它包含一个 0 和两个 1。比例是 1:2。
- 子字符串 s[4..6]: "0110<u>011</u>"。它包含一个 0 和两个 1。比例是 1:2。
- 子字符串 s[1..6]: "0<u>110011</u>"。它包含两个 0 和四个 1。比例是 2:4 == 1:2。
它可以显示没有更多的比率子串。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "10101", num1 = 3, num2 = 1
<strong>输出:</strong> 0
<strong>解释:</strong> s 没有比率子串，返回 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= num1, num2 &lt;= s.length</code></li>
	<li><code>num1</code> 和&nbsp;<code>num2</code> 互质。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 计数

> **思考**
>
> 子串中 $0$、 $1$ 个数之比等于 $\textit{num1}:\textit{num2}$，即 $n_1\cdot \textit{num1}-n_0\cdot \textit{num2}$ 在左右端相同。前缀该线性式相等的下标对即可。
>
> 哈希统计该式的出现次数，初值 $(0,1)$ 表示空前缀。扫到每个位置先累加再更新计数。

我们用 $\textit{one}[i]$ 表示字符串 $s[0,..i]$ 中 $1$ 的个数，用 $\textit{zero}[i]$ 表示字符串 $s[0,..i]$ 中 $0$ 的个数。子串符合条件，需要满足

$$
\frac{\textit{zero}[j] - \textit{zero}[i]}{\textit{one}[j] - \textit{one}[i]} = \frac{\textit{num1}}{\textit{num2}}
$$

其中 $i < j$。我们可以将上式转化为

$$
\textit{one}[j] \times \textit{num1} - \textit{zero}[j] \times \textit{num2} = \textit{one}[i] \times \textit{num1} - \textit{zero}[i] \times \textit{num2}
$$

遍历到下标 $j$ 时，我们只需要统计有多少个下标 $i$ 满足上式即可。因此，我们可以用哈希表记录 $\textit{one}[i] \times \textit{num1} - \textit{zero}[i] \times \textit{num2}$ 出现的次数，遍历到下标 $j$ 时，只需要统计 $\textit{one}[j] \times \textit{num1} - \textit{zero}[j] \times \textit{num2}$ 出现的次数即可。

哈希表初始时只有一个键值对 $(0, 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Counting

> **Thinking**
>
> A substring has $0$/$1$ ratio $\textit{num1}:\textit{num2}$ iff $n_1\cdot \textit{num1}-n_0\cdot \textit{num2}$ matches at both ends. Equal prefix values of that form give a pair.
>
> Count those prefix values, starting from $(0,1)$ for the empty prefix. Add then increment at each index.

We use $\textit{one}[i]$ to represent the number of $1$s in the substring $s[0,..i]$, and $\textit{zero}[i]$ to represent the number of $0$s in the substring $s[0,..i]$. A substring meets the condition if

$$
\frac{\textit{zero}[j] - \textit{zero}[i]}{\textit{one}[j] - \textit{one}[i]} = \frac{\textit{num1}}{\textit{num2}}
$$

where $i < j$. We can transform the above equation into

$$
\textit{one}[j] \times \textit{num1} - \textit{zero}[j] \times \textit{num2} = \textit{one}[i] \times \textit{num1} - \textit{zero}[i] \times \textit{num2}
$$

When we iterate to index $j$, we only need to count how many indices $i$ satisfy the above equation. Therefore, we can use a hash table to record the number of occurrences of $\textit{one}[i] \times \textit{num1} - \textit{zero}[i] \times \textit{num2}$, and when we iterate to index $j$, we only need to count the number of occurrences of $\textit{one}[j] \times \textit{num1} - \textit{zero}[j] \times \textit{num2}$.

The hash table initially only has one key-value pair $(0, 1)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0-1 串 s、num1、num2"]) --> A["初始化哈希表 map(0 → 1) 与 zeros、ones 计数"]
    A --> B["遍历字符串统计前缀 0 和 1 的个数"]
    B --> C["计算线性特征值 key = ones × num1 - zeros × num2"]
    C --> D["累加 map 中相同 key 的历史出现次数"]
    D --> E["将当前 key 计数加 1 存入 map"]
    E -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回满足比率的子串数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2489 Number of Substrings With Fixed Ratio.js](./2489%20Number%20of%20Substrings%20With%20Fixed%20Ratio.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/
 */

/**
 * @param {string} s
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var fixedRatio = function(s, num1, num2) {
  const n = s.length;
  const map = new Map();
  map.set(0, 1);

  let zeros = 0;
  let ones = 0;
  let result = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === '0') {
      zeros++;
    } else {
      ones++;
    }

    const difference = ones * num1 - zeros * num2;

    if (map.has(difference)) {
      result += map.get(difference);
    }

    map.set(difference, (map.get(difference) || 0) + 1);
  }

  return result;
};
```

### Go

> 源码：[2489 Number of Substrings With Fixed Ratio.go](./2489%20Number%20of%20Substrings%20With%20Fixed%20Ratio.go)

```go
// @desc see:https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/

func fixedRatio(s string, num1 int, num2 int) int64 {
	n0, n1 := 0, 0
	ans := 0
	cnt := map[int]int{0: 1}
	for _, c := range s {
		if c == '0' {
			n0++
		} else {
			n1++
		}
		x := n1*num1 - n0*num2
		ans += cnt[x]
		cnt[x]++
	}
	return int64(ans)
}
```

### Rust

> 源码：[2489 Number of Substrings With Fixed Ratio.rs](./2489%20Number%20of%20Substrings%20With%20Fixed%20Ratio.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/

use std::collections::HashMap;

impl Solution {
    pub fn fixed_ratio(s: String, num1: i32, num2: i32) -> i64 {
        let mut n0 = 0i64;
        let mut n1 = 0i64;
        let num1 = num1 as i64;
        let num2 = num2 as i64;
        let mut ans = 0i64;
        let mut cnt: HashMap<i64, i64> = HashMap::new();
        cnt.insert(0, 1);
        for c in s.bytes() {
            if c == b'0' {
                n0 += 1;
            } else {
                n1 += 1;
            }
            let x = n1 * num1 - n0 * num2;
            let e = cnt.entry(x).or_insert(0);
            ans += *e;
            *e += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2489](https://leetcode.cn/problems/number-of-substrings-with-fixed-ratio/description/) · [LeetCode #2489](https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/)。
