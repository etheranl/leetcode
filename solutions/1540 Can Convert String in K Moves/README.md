# [1540. K 次操作转变字符串 (Can Convert String in K Moves)](https://leetcode.cn/problems/can-convert-string-in-k-moves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/can-convert-string-in-k-moves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/can-convert-string-in-k-moves/description/) | 源码：[JavaScript](./1540%20Can%20Convert%20String%20in%20K%20Moves.js) · [Go](./1540%20Can%20Convert%20String%20in%20K%20Moves.go) · [Rust](./1540%20Can%20Convert%20String%20in%20K%20Moves.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s</code>&nbsp;和&nbsp;<code>t</code>&nbsp;，你的目标是在 <code>k</code>&nbsp;次操作以内把字符串&nbsp;<code>s</code>&nbsp;转变成&nbsp;<code>t</code>&nbsp;。</p>

<p>在第 <code>i</code>&nbsp;次操作时（<code>1 &lt;= i &lt;= k</code>），你可以选择进行如下操作：</p>

<ul>
	<li>选择字符串 <code>s</code>&nbsp;中满足 <code>1 &lt;= j &lt;= s.length</code>&nbsp;且之前未被选过的任意下标 <code>j</code>&nbsp;（下标从 1 开始），并将此位置的字符切换 <code>i</code>&nbsp;次。</li>
	<li>不进行任何操作。</li>
</ul>

<p>切换 1 个字符的意思是用字母表中该字母的下一个字母替换它（字母表环状接起来，所以 <code>'z'</code>&nbsp;切换后会变成 <code>'a'</code>）。第 <code>i</code>&nbsp;次操作意味着该字符应切换&nbsp;<code>i</code>&nbsp;次</p>

<p>请记住任意一个下标 <code>j</code>&nbsp;最多只能被操作&nbsp;1 次。</p>

<p>如果在不超过 <code>k</code>&nbsp;次操作内可以把字符串 <code>s</code>&nbsp;转变成 <code>t</code>&nbsp;，那么请你返回&nbsp;<code>true</code>&nbsp;，否则请你返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "input", t = "ouput", k = 9
<strong>输出：</strong>true
<strong>解释：</strong>第 6 次操作时，我们将 'i' 切换 6 次得到 'o' 。第 7 次操作时，我们将 'n' 切换 7 次得到 'u' 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abc", t = "bcd", k = 10
<strong>输出：</strong>false
<strong>解释：</strong>我们需要将每个字符切换 1 次才能得到 t 。我们可以在第 1 次操作时将 'a' 切换成 'b' ，但另外 2 个字母在剩余操作中无法再转变为 t 中对应字母。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "aab", t = "bbb", k = 27
<strong>输出：</strong>true
<strong>解释：</strong>第 1 次操作时，我们将第一个 'a' 切换 1 次得到 'b' 。在第 27 次操作时，我们将第二个字母 'a' 切换 27 次得到 'b' 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= k &lt;= 10^9</code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>t</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 把 $s$ 变成 $t$，第 $i$ 次操作只能把某个字符沿字母表循环前进 $i$ 位，且每个 $i$ 至多用一次。 $n\le 10^5$、 $k\le 10^9$，不能模拟每一次操作。
>
> 长度不同则无解。每位的最小移位 $x\in[1,25]$ 确定，相同 $x$ 必须错开使用 $x,x+26,x+52,\ldots$。第 $\textit{cnt}[x]$ 个同类需要 $x+26(\textit{cnt}[x]-1)$ 步，只要该值不超过 $k$ 即可。移位 $0$ 无需操作。

我们首先判断字符串 $s$ 和字符串 $t$ 的长度是否相等，如果不相等，直接返回 `false`。

如果相等，我们可以统计每个位置的字符需要操作的最小次数，即 $\textit{cnt}[x]$ 表示最小操作次数为 $x$ 的字符的个数。

如果有 $\textit{cnt}[x]$ 个字符需要操作 $x$ 次，那么我们需要 $x + 26 \times (\textit{cnt}[x] - 1)$ 次操作才能将这些字符转换为 $t$ 中对应的字符。因此，我们在 $[1,..25]$ 范围内枚举 $x$，如果 $x + 26 \times (\textit{cnt}[x] - 1) \gt k$，说明我们无法将所有字符转换为 $t$ 中对应的字符，返回 `false`。

否则，枚举结束后，说明我们可以将所有字符转换为 $t$ 中对应的字符，返回 `true`。

时间复杂度 $O(n + C)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $s$ 和 $t$ 的长度；而 $C$ 为字符集大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Convert $s$ into $t$: the $i$-th move may shift one letter by $i$ positions, and each $i$ is usable at most once. $n\le 10^5$ and $k\le 10^9$, so we cannot simulate moves.
>
> Unequal lengths fail immediately. Each position has a minimal shift $x\in[1,25]$; identical $x$ must take $x,x+26,x+52,\ldots$ in turn. The last copy needs $x+26(\textit{cnt}[x]-1)$ and must not exceed $k$. A zero shift costs nothing.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, t 与 k"]) --> A{"s 与 t 长度相等?"}
    A -->|"否"| B(["返回 false"])
    A -->|"是"| C["遍历每位计算正移位 x = (t[i] - s[i] + 26) % 26"]
    C --> D["若 x 大于 0，累计频次并算所需步数 x + 26 * (cnt[x] - 1)"]
    D --> E{"存在所需步数 大于 k?"}
    E -->|"是"| B
    E -->|"否"| Z(["全部可在 k 步内完成，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1540 Can Convert String in K Moves.js](./1540%20Can%20Convert%20String%20in%20K%20Moves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/can-convert-string-in-k-moves/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {boolean}
 */
var canConvertString = function(source, target, maxMoves) {
  if (source.length !== target.length) return false;
  const shiftCounts = new Array(26).fill(0);

  for (let i = 0; i < source.length; i++) {
    const shiftNeeded = (target.charCodeAt(i) - source.charCodeAt(i) + 26) % 26;
    if (shiftNeeded > 0) {
      shiftCounts[shiftNeeded]++;
    }
  }

  for (let shift = 1; shift < 26; shift++) {
    if (shiftCounts[shift] === 0) continue;
    const totalMoves = shift + 26 * (shiftCounts[shift] - 1);
    if (totalMoves > maxMoves) return false;
  }

  return true;
};
```

### Go

> 源码：[1540 Can Convert String in K Moves.go](./1540%20Can%20Convert%20String%20in%20K%20Moves.go)

```go
// @desc see:https://leetcode.com/problems/can-convert-string-in-k-moves/description/

func canConvertString(s string, t string, k int) bool {
	if len(s) != len(t) {
		return false
	}
	cnt := [26]int{}
	for i := range s {
		x := (t[i] - s[i] + 26) % 26
		cnt[x]++
	}
	for i := 1; i < 26; i++ {
		if i+26*(cnt[i]-1) > k {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1540 Can Convert String in K Moves.rs](./1540%20Can%20Convert%20String%20in%20K%20Moves.rs)

```rust
// @desc see:https://leetcode.com/problems/can-convert-string-in-k-moves/description/

impl Solution {
    pub fn can_convert_string(s: String, t: String, k: i32) -> bool {
        s.len() == t.len() && {
            let k = k.cast_unsigned();

            let mut steps: [u32; 26] = [
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
            ];

            for (from, to) in s.bytes().zip(t.bytes()) {
                if from != to {
                    let mut distance = to.wrapping_sub(from);

                    if to < from {
                        distance = distance.wrapping_add(26);
                    }

                    let step = &mut steps[usize::from(distance)];

                    if *step > k {
                        return false;
                    }

                    *step += 26;
                }
            }

            true
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1540](https://leetcode.cn/problems/can-convert-string-in-k-moves/description/) · [LeetCode #1540](https://leetcode.com/problems/can-convert-string-in-k-moves/description/)。
