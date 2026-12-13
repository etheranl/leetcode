# [1763. 最长的美好子字符串 (Longest Nice Substring)](https://leetcode.cn/problems/longest-nice-substring/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`分治`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-nice-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-nice-substring/description/) | 源码：[JavaScript](./1763%20Longest%20Nice%20Substring.js) · [Go](./1763%20Longest%20Nice%20Substring.go) · [Rust](./1763%20Longest%20Nice%20Substring.rs)

## 题目描述

<p>当一个字符串 <code>s</code> 包含的每一种字母的大写和小写形式 <strong>同时</strong> 出现在 <code>s</code> 中，就称这个字符串 <code>s</code> 是 <strong>美好</strong> 字符串。比方说，<code>"abABB"</code> 是美好字符串，因为 <code>'A'</code> 和 <code>'a'</code> 同时出现了，且 <code>'B'</code> 和 <code>'b'</code> 也同时出现了。然而，<code>"abA"</code> 不是美好字符串因为 <code>'b'</code> 出现了，而 <code>'B'</code> 没有出现。</p>

<p>给你一个字符串 <code>s</code> ，请你返回 <code>s</code> 最长的 <strong>美好子字符串</strong> 。如果有多个答案，请你返回 <strong>最早</strong> 出现的一个。如果不存在美好子字符串，请你返回一个空字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "YazaAay"
<b>输出：</b>"aAa"
<strong>解释：</strong>"aAa" 是一个美好字符串，因为这个子串中仅含一种字母，其小写形式 'a' 和大写形式 'A' 也同时出现了。
"aAa" 是最长的美好子字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "Bb"
<b>输出：</b>"Bb"
<b>解释：</b>"Bb" 是美好字符串，因为 'B' 和 'b' 都出现了。整个字符串也是原字符串的子字符串。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "c"
<b>输出：</b>""
<b>解释：</b>没有美好子字符串。</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>s = "dDzeE"
<b>输出：</b>"dD"
<strong>解释：</strong>"dD" 和 "eE" 都是最长美好子字符串。
由于有多个美好子字符串，返回 "dD" ，因为它出现得最早。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 100</code></li>
	<li><code>s</code> 只包含大写和小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 哈希表

> **思考**
>
> 美好子串要求每个出现的字母大小写都在。 $n$ 很小，可枚举全部子串。
>
> 固定左端 $i$，向右扩张并用集合记录字符；集合内每个字母的大小写都在且更长时更新答案。同长时保留先出现的那段。

我们可以直接枚举所有子串的起点位置 $i$，找到以该位置所在的字符为首字符的所有子串，用哈希表 $s$ 记录子串的所有字符。

如果子串中存在一个字母找不到对应的大写字母或者小写字母，那么不满足条件，否则取最长的且最早出现的子串。

时间复杂度 $O(n^2C)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 为字符集的大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A nice substring contains both cases of every letter that appears. $n$ is small enough to try all substrings.
>
> Fix the left end $i$, extend rightward, and store characters in a set. When every letter has both cases and the window is longer, record it. Ties keep the earlier substring.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["枚举子串起点 i = 0 到 n - 1"]
    A --> B["初始化小写掩码 lower = 0, 大写掩码 upper = 0"]
    B --> C["向右扩展终点 j，更新对应字母位掩码"]
    C --> D{"lower == upper 且长度大于当前最优?"}
    D -->|"是"| E["更新最长美好子串 ans"]
    D -->|"否"| F["继续扩展 j 或切换起点 i"]
    E --> Z(["遍历结束返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1763 Longest Nice Substring.js](./1763%20Longest%20Nice%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-nice-substring/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function longestNiceSubstring(s) {
    const n = s.length;
    let ans = '';
    for(let i = 0; i < n; i++){
        let lower = 0, upper = 0;
        for(let j = i; j < n; j++){
            const c = s.charCodeAt(j);
            if (c > 96) {
                lower |= 1 << c - 97;
            } else {
                upper |= 1 << c - 65;
            }
            if (lower == upper && j - i + 1 > ans.length) {
                ans = s.substring(i, j + 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1763 Longest Nice Substring.go](./1763%20Longest%20Nice%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/longest-nice-substring/description/

func longestNiceSubstring(s string) string {
	n := len(s)
	k, mx := -1, 0
	for i := 0; i < n; i++ {
		ss := map[byte]bool{}
		for j := i; j < n; j++ {
			ss[s[j]] = true
			ok := true
			for a := range ss {
				b := a ^ 32
				if !(ss[a] && ss[b]) {
					ok = false
					break
				}
			}
			if ok && mx < j-i+1 {
				mx = j - i + 1
				k = i
			}
		}
	}
	if k < 0 {
		return ""
	}
	return s[k : k+mx]
}
```

### Rust

> 源码：[1763 Longest Nice Substring.rs](./1763%20Longest%20Nice%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-nice-substring/description/

struct Context {
    s: Vec<u8>,
    counts: Box<[[(u8, u8); 26]]>,
    result: (u8, u8),
}

impl Solution {
    fn helper(context: &mut Context, start: u8, end: u8) {
        let mut count = context.counts[usize::from(end) - 1];

        if let Some(left_count) = context.counts.get(usize::from(start).wrapping_sub(1)) {
            for (target, left_value) in count.iter_mut().zip(left_count) {
                target.0 -= left_value.0;
                target.1 -= left_value.1;
            }
        }

        if count
            .iter()
            .any(|&(upper_count, lower_count)| (upper_count == 0) != (lower_count == 0))
        {
            let mut prev = start;

            for i in start..end {
                let c = context.s[usize::from(i)];

                if if c.is_ascii_uppercase() {
                    count[usize::from(c) - usize::from(b'A')].1
                } else {
                    count[usize::from(c) - usize::from(b'a')].0
                } == 0
                {
                    if i - prev > context.result.1 - context.result.0 {
                        Self::helper(context, prev, i);
                    }

                    prev = i + 1;
                }
            }

            if end - prev > context.result.1 - context.result.0 {
                Self::helper(context, prev, end);
            }
        } else {
            context.result = (start, end);
        }
    }

    pub fn longest_nice_substring(s: String) -> String {
        let n = s.len();

        let mut context = Context {
            s: s.into_bytes(),
            counts: vec![[(0_u8, 0_u8); 26]; n].into_boxed_slice(),
            result: (0, 0),
        };

        let mut count = [(0_u8, 0_u8); 26];

        for (target, &c) in context.counts.iter_mut().zip(&context.s) {
            if c.is_ascii_uppercase() {
                count[usize::from(c) - usize::from(b'A')].0 += 1;
            } else {
                count[usize::from(c) - usize::from(b'a')].1 += 1;
            }

            *target = count;
        }

        Self::helper(&mut context, 0, n as _);

        context
            .s
            .copy_within(usize::from(context.result.0)..usize::from(context.result.1), 0);

        context.s.truncate(usize::from(context.result.1 - context.result.0));

        String::from_utf8(context.s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1763](https://leetcode.cn/problems/longest-nice-substring/description/) · [LeetCode #1763](https://leetcode.com/problems/longest-nice-substring/description/)。
