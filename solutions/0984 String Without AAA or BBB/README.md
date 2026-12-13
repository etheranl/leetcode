# [984. 不含 AAA 或 BBB 的字符串 (String Without AAA or BBB)](https://leetcode.cn/problems/string-without-aaa-or-bbb/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/string-without-aaa-or-bbb/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-without-aaa-or-bbb/description/) | 源码：[JavaScript](./984%20String%20Without%20AAA%20or%20BBB.js) · [Go](./984%20String%20Without%20AAA%20or%20BBB.go) · [Rust](./984%20String%20Without%20AAA%20or%20BBB.rs)

## 题目描述

<p>给定两个整数 <code>a</code>&nbsp;和 <code>b</code>&nbsp;，返回&nbsp;<strong>任意</strong>&nbsp;字符串 <code>s</code>&nbsp;，要求满足：</p>

<ul>
	<li><code>s</code>&nbsp;的长度为 <code>a + b</code>，且正好包含&nbsp;<code>a</code>&nbsp;个 <code>'a'</code>&nbsp;字母与&nbsp;<code>b</code> 个 <code>'b'</code>&nbsp;字母；</li>
	<li>子串&nbsp;<code>'aaa'</code>&nbsp;没有出现在 <code>s</code>&nbsp;中；</li>
	<li>子串&nbsp;<code>'bbb'</code> 没有出现在 <code>s</code>&nbsp;中。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>a = 1, b = 2
<strong>输出：</strong>"abb"
<strong>解释：</strong>"abb", "bab" 和 "bba" 都是正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = 4, b = 1
<strong>输出：</strong>"aabaa"</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= a, b&nbsp;&lt;= 100</code></li>
	<li>对于给定的 <code>a</code> 和 <code>b</code>，保证存在满足要求的 <code>s</code>&nbsp;</li>
</ul>
<span style="display:block"><span style="height:0px"><span style="position:absolute">​​​</span></span></span>

## 解题思路（中文）

### 方法一：贪心 + 构造

> **思考**
>
> 用 $a$ 个 `'a'` 与 $b$ 个 `'b'` 构造不含 `aaa`/`bbb` 的串。较多的字母应优先成对输出并夹一个较少的，以免局部堆积。 $a>b$ 时放 `aab`， $b>a$ 时放 `bba`，相等放 `ab`，最后把剩余单字母接上。

循环构造字符串，当 $a$ 和 $b$ 都大于 `0` 时：

1. 如果 $a\gt b$，添加字符串 "aab"
1. 如果 $b\gt a$，添加字符串 "bba"
1. 如果 $a=b$，添加字符串 "ab"

循环结束，若 $a$ 有剩余，则添加 $a$ 个字符串 "a"；若 $b$ 有剩余，则添加 $b$ 个字符串 "b"。

时间复杂度 $O(a+b)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Build a string with $a$ `'a'`s and $b$ `'b'`s that avoids `aaa`/`bbb`. The more frequent letter should be emitted in pairs, separated by the rarer one, so it does not clump. Append `aab` when $a>b$, `bba` when $b>a$, `ab` when equal, then the leftover singles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入计数 a 与 b"]) --> A{"a 大于 0 或 b 大于 0?"}
    A -->|"否"| Z(["返回结果串 result"])
    A -->|"是"| B{"a 大于 b 且末尾非 aa?"}
    B -->|"是"| C["追加 a 并令 a 减 1"]
    B -->|"否"| D{"b 大于 0 且末尾非 bb?"}
    D -->|"是"| E["追加 b 并令 b 减 1"]
    D -->|"否"| F["追加 a 并令 a 减 1"]
    C --> A
    E --> A
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[984 String Without AAA or BBB.js](./984%20String%20Without%20AAA%20or%20BBB.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-without-aaa-or-bbb/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
var strWithout3a3b = function(a, b) {
  let result = '';

  while (a > 0 || b > 0) {
    if (a > b && a > 0 && !result.endsWith('aa')) {
      result += 'a';
      a--;
    } else if (b > 0 && !result.endsWith('bb')) {
      result += 'b';
      b--;
    } else if (a > 0) {
      result += 'a';
      a--;
    } else {
      result += 'b';
      b--;
    }
  }

  return result;
};
```

### Go

> 源码：[984 String Without AAA or BBB.go](./984%20String%20Without%20AAA%20or%20BBB.go)

```go
// @desc see:https://leetcode.com/problems/string-without-aaa-or-bbb/description/

func strWithout3a3b(a int, b int) string {
	var ans strings.Builder
	for a > 0 && b > 0 {
		if a > b {
			ans.WriteString("aab")
			a -= 2
			b -= 1
		} else if a < b {
			ans.WriteString("bba")
			a -= 1
			b -= 2
		} else {
			ans.WriteString("ab")
			a--
			b--
		}
	}
	if a > 0 {
		ans.WriteString(strings.Repeat("a", a))
	}
	if b > 0 {
		ans.WriteString(strings.Repeat("b", b))
	}
	return ans.String()
}
```

### Rust

> 源码：[984 String Without AAA or BBB.rs](./984%20String%20Without%20AAA%20or%20BBB.rs)

```rust
// @desc see:https://leetcode.com/problems/string-without-aaa-or-bbb/description/

impl Solution {
    pub fn str_without3a3b(a: i32, b: i32) -> String {
        let a = a.cast_unsigned();
        let b = b.cast_unsigned();

        let (a, b, s1, s2, c) = if b < a {
            (b, a, "aab", "ab", 'a')
        } else {
            (a, b, "bba", "ba", 'b')
        };

        let mut result = String::with_capacity((a + b) as _);

        let extra = b - a;

        let (extra, extra_2) = extra.checked_sub(a).map_or((extra, 0), |extra_2| (a, extra_2));

        for _ in 0..extra {
            result.push_str(s1);
        }

        for _ in 0..(a - extra) {
            result.push_str(s2);
        }

        for _ in 0..extra_2 {
            result.push(c);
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
- 题目来源：[力扣中文 #984](https://leetcode.cn/problems/string-without-aaa-or-bbb/description/) · [LeetCode #984](https://leetcode.com/problems/string-without-aaa-or-bbb/description/)。
