# [844. 比较含退格的字符串 (Backspace String Compare)](https://leetcode.cn/problems/backspace-string-compare/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`双指针`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/backspace-string-compare/description/) · [LeetCode 英文题面](https://leetcode.com/problems/backspace-string-compare/description/) | 源码：[JavaScript](./844%20Backspace%20String%20Compare.js) · [Go](./844%20Backspace%20String%20Compare.go) · [Rust](./844%20Backspace%20String%20Compare.rs)

## 题目描述

<p>给定 <code>s</code> 和 <code>t</code> 两个字符串，当它们分别被输入到空白的文本编辑器后，如果两者相等，返回 <code>true</code> 。<code>#</code> 代表退格字符。</p>

<p><strong>注意：</strong>如果对空文本输入退格字符，文本继续为空。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ab#c", t = "ad#c"
<strong>输出：</strong>true
<strong>解释：</strong>s 和 t 都会变成 "ac"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ab##", t = "c#d#"
<strong>输出：</strong>true
<strong>解释：</strong>s 和 t 都会变成 ""。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "a#c", t = "b"
<strong>输出：</strong>false
<strong>解释：</strong>s 会变成 "c"，但 t 仍然是 "b"。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 200</code></li>
	<li><code>s</code> 和 <code>t</code> 只含有小写字母以及字符 <code>'#'</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你可以用 <code>O(n)</code> 的时间复杂度和 <code>O(1)</code> 的空间复杂度解决该问题吗？</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 退格后两串是否相等。若先构造退格后的新串，额外线性空间即可；题目更希望在原串上比较。
>
> 从右向左扫，用计数器消化 `#` 及其左侧应删字符，再比较当前有效字符。一侧先结束而另一侧仍有字符则不等。

我们用双指针 $i$ 和 $j$ 分别指向字符串 $s$ 和 $t$ 的末尾。

每次向前移动一个字符，如果当前字符是退格符，则跳过当前字符，同时退格符的数量加一，如果当前字符不是退格符，则判断退格符的数量，如果退格符的数量大于 $0$，则跳过当前字符，同时退格符的数量减一，如果退格符的数量等于 $0$，那么该字符需要进行比较。

我们每次找到两个字符串中需要比较的字符，然后进行比较，如果两个字符不相等，则返回 $\textit{false}$，如果遍历完两个字符串，都没有发现不相等的字符，则返回 $\textit{true}$。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $t$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We compare two strings after applying backspaces. Building the cleaned strings uses extra linear space; the intended scan works on the originals.
>
> Walk right to left, letting a skip counter consume `#` and the characters they delete, then compare the next live characters. If one side runs out first, they differ.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 t，指针 i, j 置末尾"]) --> A{"i ≥ 0 或 j ≥ 0?"}
    A -->|"否"| Z(["返回 true"])
    A -->|"是"| B["各自逆向循环跳过 # 与被删字符"]
    B --> C{"s[i] 与 t[j] 有效字符相等?"}
    C -->|"是"| D["i--, j-- 继续向前"]
    D --> A
    C -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[844 Backspace String Compare.js](./844%20Backspace%20String%20Compare.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/backspace-string-compare/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function backspaceCompare(s, t) {
    let i = s.length - 1;
    let j = t.length - 1;
    while(i >= 0 || j >= 0){
        let skip = 0;
        while(i >= 0){
            if (s[i] === '#') {
                skip++;
            } else if (skip !== 0) {
                skip--;
            } else {
                break;
            }
            i--;
        }
        skip = 0;
        while(j >= 0){
            if (t[j] === '#') {
                skip++;
            } else if (skip !== 0) {
                skip--;
            } else {
                break;
            }
            j--;
        }
        if (s[i] !== t[j]) {
            return false;
        }
        i--;
        j--;
    }
    return true;
}
```

### Go

> 源码：[844 Backspace String Compare.go](./844%20Backspace%20String%20Compare.go)

```go
// @desc see:https://leetcode.com/problems/backspace-string-compare/description/

func backspaceCompare(s string, t string) bool {
	i, j := len(s)-1, len(t)-1
	skip1, skip2 := 0, 0
	for ; i >= 0 || j >= 0; i, j = i-1, j-1 {
		for i >= 0 {
			if s[i] == '#' {
				skip1++
				i--
			} else if skip1 > 0 {
				skip1--
				i--
			} else {
				break
			}
		}
		for j >= 0 {
			if t[j] == '#' {
				skip2++
				j--
			} else if skip2 > 0 {
				skip2--
				j--
			} else {
				break
			}
		}
		if i >= 0 && j >= 0 {
			if s[i] != t[j] {
				return false
			}
		} else if i >= 0 || j >= 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[844 Backspace String Compare.rs](./844%20Backspace%20String%20Compare.rs)

```rust
// @desc see:https://leetcode.com/problems/backspace-string-compare/description/

impl Solution {
    pub fn backspace_compare(s: String, t: String) -> bool {
        let (s, t) = (s.as_bytes(), t.as_bytes());
        let (mut i, mut j) = (s.len(), t.len());
        while i != 0 || j != 0 {
            let mut skip = 0;
            while i != 0 {
                if s[i - 1] == b'#' {
                    skip += 1;
                } else if skip != 0 {
                    skip -= 1;
                } else {
                    break;
                }
                i -= 1;
            }
            skip = 0;
            while j != 0 {
                if t[j - 1] == b'#' {
                    skip += 1;
                } else if skip != 0 {
                    skip -= 1;
                } else {
                    break;
                }
                j -= 1;
            }
            if i == 0 && j == 0 {
                break;
            }
            if i == 0 || j == 0 {
                return false;
            }
            if s[i - 1] != t[j - 1] {
                return false;
            }
            i -= 1;
            j -= 1;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #844](https://leetcode.cn/problems/backspace-string-compare/description/) · [LeetCode #844](https://leetcode.com/problems/backspace-string-compare/description/)。
