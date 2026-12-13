# [2266. 统计打字方案数 (Count Number of Texts)](https://leetcode.cn/problems/count-number-of-texts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-texts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-texts/description/) | 源码：[JavaScript](./2266%20Count%20Number%20of%20Texts.js) · [Go](./2266%20Count%20Number%20of%20Texts.go) · [Rust](./2266%20Count%20Number%20of%20Texts.rs)

## 题目描述

<p>Alice 在给 Bob 用手机打字。数字到字母的 <strong>对应</strong>&nbsp;如下图所示。</p>

<p><img alt="" src="./images/1200px-telephone-keypad2svg.png" style="width: 200px; height: 162px;" /></p>

<p>为了 <strong>打出</strong>&nbsp;一个字母，Alice 需要 <strong>按</strong>&nbsp;对应字母 <code>i</code>&nbsp;次，<code>i</code>&nbsp;是该字母在这个按键上所处的位置。</p>

<ul>
	<li>比方说，为了按出字母&nbsp;<code>'s'</code>&nbsp;，Alice 需要按&nbsp;<code>'7'</code>&nbsp;四次。类似的， Alice 需要按&nbsp;<code>'5'</code>&nbsp;两次得到字母&nbsp;&nbsp;<code>'k'</code>&nbsp;。</li>
	<li>注意，数字&nbsp;<code>'0'</code> 和&nbsp;<code>'1'</code>&nbsp;不映射到任何字母，所以&nbsp;Alice <strong>不</strong>&nbsp;使用它们。</li>
</ul>

<p>但是，由于传输的错误，Bob 没有收到 Alice 打字的字母信息，反而收到了 <strong>按键的字符串信息</strong>&nbsp;。</p>

<ul>
	<li>比方说，Alice 发出的信息为&nbsp;<code>"bob"</code>&nbsp;，Bob 将收到字符串&nbsp;<code>"2266622"</code>&nbsp;。</li>
</ul>

<p>给你一个字符串&nbsp;<code>pressedKeys</code>&nbsp;，表示 Bob 收到的字符串，请你返回 Alice <strong>总共可能发出多少种文字信息</strong>&nbsp;。</p>

<p>由于答案可能很大，将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong> 后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>pressedKeys = "22233"
<b>输出：</b>8
<strong>解释：</strong>
Alice 可能发出的文字信息包括：
"aaadd", "abdd", "badd", "cdd", "aaae", "abe", "bae" 和 "ce" 。
由于总共有 8 种可能的信息，所以我们返回 8 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>pressedKeys = "222222222222222222222222222222222222"
<b>输出：</b>82876089
<strong>解释：</strong>
总共有 2082876103 种 Alice 可能发出的文字信息。
由于我们需要将答案对 10<sup>9</sup> + 7 取余，所以我们返回 2082876103 % (10<sup>9</sup> + 7) = 82876089 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pressedKeys.length &lt;= 10<sup>5</sup></code></li>
	<li><code>pressedKeys</code> 只包含数字&nbsp;<code>'2'</code>&nbsp;到&nbsp;<code>'9'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：分组 + 动态规划

> **思考**
>
> 连续相同按键可分成若干长度不超过该键字母数的段，求解码方案数。 $n \le 10^5$，按整串搜索不可行。不同字符的段互相独立，方案数相乘。一段长度为 $m$ 的相同按键，等价于爬楼梯：普通键一步 $1..3$，键 $7$、 $9$ 一步 $1..4$。
>
> 预先打表 $f[i]$、 $g[i]$ 到 $10^5$，再按 $\textit{groupby}$ 分段相乘取模。

根据题目描述，对于字符串 $\textit{pressedKeys}$ 中连续的相同字符，可以将其分为一组，然后分别计算每组的方案数，最后将所有组的方案数相乘即可。

问题的关键在于如何计算每组的方案数。

如果一组字符为 '7' 或 '9'，我们可以分别将该组的末尾 $1$, $2$, $3$, $4$ 个字符视为一个字母，然后将该组字符规模缩小，转化为规模更小的子问题。

同样地，如果一组字符为 '2', '3', '4', '5', '6', '8'，我们可以将该组的末尾 $1$, $2$, $3$ 个字符视为一个字母，然后将该组字符规模缩小，转化为规模更小的子问题。

因此，我们定义 $f[i]$ 表示长度为 $i$ 的连续相同字符，且字符不为 '7' 或 '9' 的方案数，定义 $g[i]$ 表示长度为 $i$ 的连续相同字符，且字符为 '7' 或 '9' 的方案数。

初始时 $f[0] = f[1] = 1$, $f[2] = 2$, $f[3] = 4$, $g[0] = g[1] = 1$, $g[2] = 2$, $g[3] = 4$。

对于 $i \ge 4$，有：

$$
\begin{aligned}
f[i] & = f[i-1] + f[i-2] + f[i-3] \\
g[i] & = g[i-1] + g[i-2] + g[i-3] + g[i-4]
\end{aligned}
$$

最后，我们遍历 $\textit{pressedKeys}$，将连续相同字符分组，然后计算每组的方案数，最后将所有组的方案数相乘即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{pressedKeys}$ 的长度。

## Solution Explanation (English)

### Solution 1: Grouping + Dynamic Programming

> **Thinking**
>
> A run of the same key can be split into groups no longer than that key's letter count. $n \le 10^5$ forbids searching the whole string. Runs are independent, so we multiply their ways. A run of length $m$ is a staircase: keys other than $7$ and $9$ take steps $1..3$, those two take $1..4$.
>
> Precompute $f[i]$ and $g[i]$ up to $10^5$, then multiply per $\textit{groupby}$ run modulo $10^9+7$.

According to the problem description, for consecutive identical characters in the string $\textit{pressedKeys}$, we can group them together and then calculate the number of ways for each group. Finally, we multiply the number of ways for all groups.

The key problem is how to calculate the number of ways for each group.

If a group of characters is '7' or '9', we can consider the last $1$, $2$, $3$, or $4$ characters of the group as one letter, then reduce the size of the group and transform it into a smaller subproblem.

Similarly, if a group of characters is '2', '3', '4', '5', '6', or '8', we can consider the last $1$, $2$, or $3$ characters of the group as one letter, then reduce the size of the group and transform it into a smaller subproblem.

Therefore, we define $f[i]$ to represent the number of ways for a group of length $i$ with identical characters that are not '7' or '9', and $g[i]$ to represent the number of ways for a group of length $i$ with identical characters that are '7' or '9'.

Initially, $f[0] = f[1] = 1$, $f[2] = 2$, $f[3] = 4$, $g[0] = g[1] = 1$, $g[2] = 2$, $g[3] = 4$.

For $i \ge 4$, we have:

$$
\begin{aligned}
f[i] & = f[i-1] + f[i-2] + f[i-3] \\
g[i] & = g[i-1] + g[i-2] + g[i-3] + g[i-4]
\end{aligned}
$$

Finally, we traverse $\textit{pressedKeys}$, group consecutive identical characters, calculate the number of ways for each group, and multiply the number of ways for all groups.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{pressedKeys}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入按键串 pressedKeys"]) --> A["预处理 3 字母键与 4 字母键爬楼梯 DP 表"]
    A --> B["按连续相同字符分组统计段长 m"]
    B --> C{"当前字符为 7 或 9?"}
    C -->|"是"| D["乘入四步转移方案数 dp4[m]"]
    C -->|"否"| E["乘入三步转移方案数 dp3[m]"]
    D --> F["每步对 10^9 + 7 取模"]
    E --> F
    F --> Z(["返回总解码方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2266 Count Number of Texts.js](./2266%20Count%20Number%20of%20Texts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-texts/description/
 */

/**
 * @param {string} pressedKeys
 * @return {number}
 */
var countTexts = function(pressedKeys) {
  const mod = 1e9 + 7;
  const maxGroup = pressedKeys.length;
  const dp = new Array(maxGroup + 1).fill(0);
  dp[0] = 1;

  const map = new Map([
    ['2', 3], ['3', 3], ['4', 3], ['5', 3],
    ['6', 3], ['7', 4], ['8', 3], ['9', 4]
  ]);

  for (let i = 1; i <= maxGroup; i++) {
    dp[i] = dp[i - 1];
    if (i >= 2 && pressedKeys[i - 1] === pressedKeys[i - 2]) {
      dp[i] = (dp[i] + dp[i - 2]) % mod;
    }
    if (i >= 3 && pressedKeys[i - 1] === pressedKeys[i - 2]
        && pressedKeys[i - 2] === pressedKeys[i - 3]) {
      dp[i] = (dp[i] + dp[i - 3]) % mod;
    }
    if (i >= 4 && pressedKeys[i - 1] === pressedKeys[i - 2]
        && pressedKeys[i - 2] === pressedKeys[i - 3]
        && pressedKeys[i - 3] === pressedKeys[i - 4] && map.get(pressedKeys[i - 1]) === 4) {
      dp[i] = (dp[i] + dp[i - 4]) % mod;
    }
  }

  return dp[maxGroup];
};
```

### Go

> 源码：[2266 Count Number of Texts.go](./2266%20Count%20Number%20of%20Texts.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-texts/description/

const mod int = 1e9 + 7
const n int = 1e5 + 10

var f = [n]int{1, 1, 2, 4}
var g = f

func init() {
	for i := 4; i < n; i++ {
		f[i] = (f[i-1] + f[i-2] + f[i-3]) % mod
		g[i] = (g[i-1] + g[i-2] + g[i-3] + g[i-4]) % mod
	}
}

func countTexts(pressedKeys string) int {
	ans := 1
	for i, j, n := 0, 0, len(pressedKeys); i < n; i++ {
		c := pressedKeys[i]
		j = i
		for j+1 < n && pressedKeys[j+1] == c {
			j++
		}
		cnt := j - i + 1
		if c == '7' || c == '9' {
			ans = ans * g[cnt] % mod
		} else {
			ans = ans * f[cnt] % mod
		}
		i = j
	}
	return ans
}
```

### Rust

> 源码：[2266 Count Number of Texts.rs](./2266%20Count%20Number%20of%20Texts.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-texts/description/

impl Solution {
    fn add(target: &mut u32, value: u32) {
        *target += value;
        *target = target.checked_sub(1_000_000_007).unwrap_or(*target);
    }

    pub fn count_texts(pressed_keys: String) -> i32 {
        let mut cache = [1_u32; 4];
        let mut head = 0;
        let mut prev = 0;
        let mut length_minus_1 = u8::MAX;

        for c in pressed_keys.bytes() {
            if c == prev {
                length_minus_1 = length_minus_1.wrapping_add(1).min(3);
            } else {
                prev = c;
                length_minus_1 = 0;
            }

            let mut count = cache[head & 3];

            'block_0: {
                'block_1: {
                    match length_minus_1 {
                        0 => break 'block_0,
                        1 => break 'block_1,
                        2 => {}
                        _ => {
                            if matches!(prev, b'7' | b'9') {
                                Self::add(&mut count, cache[head.wrapping_add(3) & 3]);
                            }
                        }
                    }

                    Self::add(&mut count, cache[head.wrapping_add(2) & 3]);
                }

                Self::add(&mut count, cache[head.wrapping_add(1) & 3]);
            }

            head = head.wrapping_sub(1);
            cache[head & 3] = count;
        }

        cache[head & 3] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2266](https://leetcode.cn/problems/count-number-of-texts/description/) · [LeetCode #2266](https://leetcode.com/problems/count-number-of-texts/description/)。
