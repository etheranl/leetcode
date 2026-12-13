# [1638. 统计只差一个字符的子串数目 (Count Substrings That Differ by One Character)](https://leetcode.cn/problems/count-substrings-that-differ-by-one-character/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-that-differ-by-one-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/description/) | 源码：[JavaScript](./1638%20Count%20Substrings%20That%20Differ%20by%20One%20Character.js) · [Go](./1638%20Count%20Substrings%20That%20Differ%20by%20One%20Character.go) · [Rust](./1638%20Count%20Substrings%20That%20Differ%20by%20One%20Character.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;，请你找出 <code>s</code>&nbsp;中的非空子串的数目，这些子串满足替换 <strong>一个不同字符</strong>&nbsp;以后，是 <code>t</code>&nbsp;串的子串。换言之，请你找到 <code>s</code>&nbsp;和 <code>t</code>&nbsp;串中 <strong>恰好</strong>&nbsp;只有一个字符不同的子字符串对的数目。</p>

<p>比方说，&nbsp;<code>"<u>compute</u>r"</code>&nbsp;and&nbsp;<code>"<u>computa</u>tion"&nbsp;</code>只有一个字符不同：&nbsp;<code>'e'</code>/<code>'a'</code>&nbsp;，所以这一对子字符串会给答案加 1 。</p>

<p>请你返回满足上述条件的不同子字符串对数目。</p>

<p>一个 <strong>子字符串</strong>&nbsp;是一个字符串中连续的字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "aba", t = "baba"
<b>输出：</b>6
<strong>解释：</strong>以下为只相差 1 个字符的 s 和 t 串的子字符串对：
("<strong>a</strong>ba", "<strong>b</strong>aba")
("<strong>a</strong>ba", "ba<strong>b</strong>a")
("ab<strong>a</strong>", "<strong>b</strong>aba")
("ab<strong>a</strong>", "ba<strong>b</strong>a")
("a<strong>b</strong>a", "b<strong>a</strong>ba")
("a<strong>b</strong>a", "bab<strong>a</strong>")
加粗部分分别表示 s 和 t 串选出来的子字符串。
</pre>

<strong>示例 2：</strong>

<pre>
<b>输入：</b>s = "ab", t = "bb"
<b>输出：</b>3
<strong>解释：</strong>以下为只相差 1 个字符的 s 和 t 串的子字符串对：
("<strong>a</strong>b", "<strong>b</strong>b")
("<strong>a</strong>b", "b<strong>b</strong>")
("<strong>ab</strong>", "<strong>bb</strong>")
加粗部分分别表示 s 和 t 串选出来的子字符串。
</pre>

<strong>示例 3：</strong>

<pre>
<b>输入：</b>s = "a", t = "a"
<b>输出：</b>0
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>s = "abe", t = "bbc"
<b>输出：</b>10
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 100</code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 两串长度不超过 $100$，合法子串对恰好有一个位置不同。以该不同位置为中心向两侧扩展，左右连续相等的长度决定有多少种截取方式。
>
> 枚举 $(i,j)$ 且 $s[i]\ne t[j]$，向左、向右统计相同前缀/后缀长度 $l,r$，贡献 $(l+1)(r+1)$。

我们可以枚举字符串 $s$ 和 $t$ 中不同的那个字符位置，然后分别向两边扩展，直到遇到不同的字符为止，这样就可以得到以该位置为中心的满足条件的子串对数目。我们记左边扩展的相同字符个数为 $l$，右边扩展的相同字符个数为 $r$，那么以该位置为中心的满足条件的子串对数目为 $(l + 1) \times (r + 1)$，累加到答案中即可。

枚举结束后，即可得到答案。

时间复杂度 $O(mn \min(m, n))$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为字符串 $s$ 和 $t$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Both strings have length at most $100$. A valid pair differs in exactly one position; extending from that mismatch, the runs of equal characters on each side determine how many cuts work.
>
> Enumerate $(i,j)$ with $s[i]\ne t[j]$, measure equal spans $l$ and $r$, and add $(l+1)(r+1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["二重循环枚举下标 i 与 j"]
    A --> B{"s[i] 与 t[j] 是否不相等?"}
    B -->|"否"| A
    B -->|"是"| C["向左统计连续相等长度 l"]
    C --> D["向右统计连续相等长度 r"]
    D --> E["累加方案数 (l + 1) * (r + 1)"]
    E --> F{"全部下标对枚举完成?"}
    F -->|"否"| A
    F -->|"是"| Z(["返回合法子串总对数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1638 Count Substrings That Differ by One Character.js](./1638%20Count%20Substrings%20That%20Differ%20by%20One%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-differ-by-one-character/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var countSubstrings = function(s, t) {
  let result = 0;

  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < t.length; j++) {
      let diffCount = 0;
      for (let k = 0; i + k < s.length && j + k < t.length; k++) {
        if (s[i + k] !== t[j + k]) diffCount++;
        if (diffCount === 1) result++;
        if (diffCount > 1) break;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[1638 Count Substrings That Differ by One Character.go](./1638%20Count%20Substrings%20That%20Differ%20by%20One%20Character.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-that-differ-by-one-character/description/

func countSubstrings(s string, t string) (ans int) {
	m, n := len(s), len(t)
	for i, a := range s {
		for j, b := range t {
			if a != b {
				l, r := 0, 0
				for i > l && j > l && s[i-l-1] == t[j-l-1] {
					l++
				}
				for i+r+1 < m && j+r+1 < n && s[i+r+1] == t[j+r+1] {
					r++
				}
				ans += (l + 1) * (r + 1)
			}
		}
	}
	return
}
```

### Rust

> 源码：[1638 Count Substrings That Differ by One Character.rs](./1638%20Count%20Substrings%20That%20Differ%20by%20One%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-that-differ-by-one-character/description/

// See <https://leetcode.com/problems/count-substrings-that-differ-by-one-character/discuss/917985/JavaC%2B%2BPython-Time-O(nm)-Space-O(1)>.

impl Solution {
    fn helper(s: &[u8], t: &[u8], result: &mut i32) {
        let mut length_1 = 0;
        let mut length_2 = 0;

        for (left, right) in s.iter().zip(t) {
            length_2 += 1;

            if left != right {
                length_1 = length_2;
                length_2 = 0;
            }

            *result += length_1;
        }
    }

    pub fn count_substrings(s: String, t: String) -> i32 {
        let s = s.as_bytes();
        let t = t.as_bytes();
        let mut result = 0;

        for i in 0..t.len() {
            Self::helper(s, &t[i..], &mut result);
        }

        for i in 1..s.len() {
            Self::helper(&s[i..], t, &mut result);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1638](https://leetcode.cn/problems/count-substrings-that-differ-by-one-character/description/) · [LeetCode #1638](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/description/)。
