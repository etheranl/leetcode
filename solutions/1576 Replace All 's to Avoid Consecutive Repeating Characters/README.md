# [1576. 替换所有的问号 (Replace All ?'s to Avoid Consecutive Repeating Characters)](https://leetcode.cn/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/) | 源码：[JavaScript](./1576%20Replace%20All%20's%20to%20Avoid%20Consecutive%20Repeating%20Characters.js) · [Go](./1576%20Replace%20All%20's%20to%20Avoid%20Consecutive%20Repeating%20Characters.go) · [Rust](./1576%20Replace%20All%20's%20to%20Avoid%20Consecutive%20Repeating%20Characters.rs)

## 题目描述

<p>给你一个仅包含小写英文字母和 <code>'?'</code> 字符的字符串 <code>s</code>，请你将所有的 <code>'?'</code> 转换为若干小写字母，使最终的字符串不包含任何 <strong>连续重复</strong> 的字符。</p>

<p>注意：你 <strong>不能</strong> 修改非 <code>'?'</code> 字符。</p>

<p>题目测试用例保证 <strong>除</strong> <code>'?'</code> 字符 <strong>之外</strong>，不存在连续重复的字符。</p>

<p>在完成所有转换（可能无需转换）后返回最终的字符串。如果有多个解决方案，请返回其中任何一个。可以证明，在给定的约束条件下，答案总是存在的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "?zs"
<strong>输出：</strong>"azs"
<strong>解释：</strong>该示例共有 25 种解决方案，从 "azs" 到 "yzs" 都是符合题目要求的。只有 "z" 是无效的修改，因为字符串 "zzs" 中有连续重复的两个 'z' 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ubv?w"
<strong>输出：</strong>"ubvaw"
<strong>解释：</strong>该示例共有 24 种解决方案，只有替换成 "v" 和 "w" 不符合题目要求。因为 "ubvvw" 和 "ubvww" 都包含连续重复的字符。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>
	<p><code>1 &lt;= s.length&nbsp;&lt;= 100</code></p>
	</li>
	<li>
	<p><code>s</code> 仅包含小写英文字母和 <code>'?'</code> 字符</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把问号换成小写字母，使没有相邻重复。问号两侧至多两个不同字符，字母表有 $26$ 个，只需在 $\texttt{a},\texttt{b},\texttt{c}$ 中找一个与左右都不同的即可。
>
> 从左到右替换：对每个 $?$ 试三个候选，跳过与 $s[i-1]$ 或尚未替换的 $s[i+1]$ 相同者。先写左边保证后续位置看到的左邻已经确定。

我们遍历字符串，对于每个位置，如果该位置是 `?`，则枚举字符 `'a'`、`'b'`、`'c'`，如果该字符 $c$ 与前后字符都不相同，则将该位置替换为该字符，否则继续枚举下一个字符。

遍历结束后，返回字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Replace every question mark by a lowercase letter so that no two adjacent characters are equal. A hole has at most two distinct neighbors, so one of $\texttt{a},\texttt{b},\texttt{c}$ always works.
>
> Fill left to right: try the three candidates and skip any that equals $s[i-1]$ or the still-unreplaced $s[i+1]$. Writing the left side first makes the next hole see a determined neighbor.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含 '?' 的字符串 s"]) --> A["将 s 转为字符数组 cs，从左到右遍历位置 i"]
    A --> B{"cs[i] 等于 '?'?"}
    B -->|"是"| C["在 'a'、'b'、'c' 中选与左右相邻字符均不同的字母填入"]
    B -->|"否"| A
    C -->|"继续下一位"| A
    A -->|"遍历结束"| Z(["拼接 cs 并返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1576 Replace All 's to Avoid Consecutive Repeating Characters.js](./1576%20Replace%20All%20's%20to%20Avoid%20Consecutive%20Repeating%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function modifyString(s) {
    const cs = s.split('');
    const n = s.length;
    for(let i = 0; i < n; ++i){
        if (cs[i] === '?') {
            for (const c of 'abc'){
                if (i > 0 && cs[i - 1] === c || i + 1 < n && cs[i + 1] === c) {
                    continue;
                }
                cs[i] = c;
                break;
            }
        }
    }
    return cs.join('');
}
```

### Go

> 源码：[1576 Replace All 's to Avoid Consecutive Repeating Characters.go](./1576%20Replace%20All%20's%20to%20Avoid%20Consecutive%20Repeating%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/

func modifyString(s string) string {
	n := len(s)
	cs := []byte(s)
	for i := range s {
		if cs[i] == '?' {
			for c := byte('a'); c <= byte('c'); c++ {
				if (i > 0 && cs[i-1] == c) || (i+1 < n && cs[i+1] == c) {
					continue
				}
				cs[i] = c
				break
			}
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[1576 Replace All 's to Avoid Consecutive Repeating Characters.rs](./1576%20Replace%20All%20's%20to%20Avoid%20Consecutive%20Repeating%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/

impl Solution {
    pub fn modify_string(s: String) -> String {
        let mut s = s.into_bytes();
        let mut iter = s.iter_mut();
        let mut left = 0;
        let mut middle = iter.next().unwrap();

        for right in iter {
            if *middle == b'?' {
                *middle = b'a'
                    + if *right == b'?' {
                        u8::from(left == b'a')
                    } else {
                        match left {
                            b'a' => 1 + u8::from(*right == b'b'),
                            b'b' => u8::from(*right == b'a') * 2,
                            _ => u8::from(*right == b'a'),
                        }
                    };
            }

            left = *middle;
            middle = right;
        }

        if *middle == b'?' {
            *middle = b'a' + u8::from(left == b'a');
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1576](https://leetcode.cn/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/) · [LeetCode #1576](https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/description/)。
