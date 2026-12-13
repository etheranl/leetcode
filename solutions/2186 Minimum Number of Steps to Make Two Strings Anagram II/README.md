# [2186. 制造字母异位词的最小步骤数 II (Minimum Number of Steps to Make Two Strings Anagram II)](https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/) | 源码：[JavaScript](./2186%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II.js) · [Go](./2186%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II.go) · [Rust](./2186%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II.rs)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>t</code> 。在一步操作中，你可以给 <code>s</code> 或者 <code>t</code> 追加 <strong>任一字符</strong> 。</p>

<p>返回使 <code>s</code> 和 <code>t</code> 互为 <strong>字母异位词</strong> 所需的最少步骤数<em>。</em></p>

<p><strong>字母异位词 </strong>指字母相同但是顺序不同（或者相同）的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "<em><strong>lee</strong>t</em>co<em><strong>de</strong></em>", t = "co<em><strong>a</strong></em>t<em><strong>s</strong></em>"
<strong>输出：</strong>7
<strong>解释：</strong>
- 执行 2 步操作，将 "as" 追加到 s = "leetcode" 中，得到 s = "leetcode<em><strong>as</strong></em>" 。
- 执行 5 步操作，将 "leede" 追加到 t = "coats" 中，得到 t = "coats<em><strong>leede</strong></em>" 。
"leetcodeas" 和 "coatsleede" 互为字母异位词。
总共用去 2 + 5 = 7 步。
可以证明，无法用少于 7 步操作使这两个字符串互为字母异位词。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "night", t = "thing"
<strong>输出：</strong>0
<strong>解释：</strong>给出的字符串已经互为字母异位词。因此，不需要任何进一步操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>s</code> 和 <code>t</code> 由小写英文字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 每一步可在任一串中插入一个字符，最少步数等于两串要变成同一多重集合所需补充的字符数，即各字母频次差的绝对值之和。
>
> 用 $s$ 的计数减去 $t$ 的计数，对每个字母取绝对值后求和。
>
> 一次遍历即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A step inserts one letter into either string. The minimum number of insertions is the $L_1$ distance between the two frequency vectors — the letters each side still lacks.
>
> Subtract $t$’s counts from $s$’s and sum absolute values.
>
> One pass over the two strings suffices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["初始化长度为 26 的频次差数组 cnt"]
    A --> B["遍历 s 将对应字母计数加 1"]
    B --> C["遍历 t 将对应字母计数减 1"]
    C --> D["累加所有字母频次差的绝对值 abs(cnt[i])"]
    D --> Z(["返回最小步骤数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2186 Minimum Number of Steps to Make Two Strings Anagram II.js](./2186%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minSteps = function (s, t) {
    let cnt = new Array(26).fill(0);
    for (const c of s) {
        ++cnt[c.charCodeAt() - 'a'.charCodeAt()];
    }
    for (const c of t) {
        --cnt[c.charCodeAt() - 'a'.charCodeAt()];
    }
    let ans = 0;
    for (const v of cnt) {
        ans += Math.abs(v);
    }
    return ans;
};
```

### Go

> 源码：[2186 Minimum Number of Steps to Make Two Strings Anagram II.go](./2186%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/

func minSteps(s string, t string) int {
	cnt := make([]int, 26)
	for _, c := range s {
		cnt[c-'a']++
	}
	for _, c := range t {
		cnt[c-'a']--
	}
	ans := 0
	for _, v := range cnt {
		ans += abs(v)
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2186 Minimum Number of Steps to Make Two Strings Anagram II.rs](./2186%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/

impl Solution {
    pub fn min_steps(s: String, t: String) -> i32 {
        let mut counts = [0_i32; 26];

        for c in s.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        for c in t.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] -= 1;
        }

        let mut result = 0;

        for count in counts {
            result += count.abs();
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2186](https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/) · [LeetCode #2186](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/)。
