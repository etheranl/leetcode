# [3823. 反转一个字符串里的字母后反转特殊字符 (Reverse Letters Then Special Characters in a String)](https://leetcode.cn/problems/reverse-letters-then-special-characters-in-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-letters-then-special-characters-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/) | 源码：[JavaScript](./3823%20Reverse%20Letters%20Then%20Special%20Characters%20in%20a%20String.js) · [Go](./3823%20Reverse%20Letters%20Then%20Special%20Characters%20in%20a%20String.go) · [Rust](./3823%20Reverse%20Letters%20Then%20Special%20Characters%20in%20a%20String.rs)

## 题目描述

<p>给你一个由小写英文字母和特殊字符组成的字符串 <code>s</code>。</p>

<p>你的任务是 <strong>按顺序</strong> 执行以下操作：</p>

<ul>
	<li><strong>反转</strong><strong>小写字母</strong>，并将它们放回原来字母所占据的位置。</li>
	<li><strong>反转</strong><strong>特殊字符</strong>，并将它们放回原来特殊字符所占据的位置。</li>
</ul>

<p>返回执行反转操作后的结果字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "</span>)ebc#da@f(<span class="example-io">"</span></p>

<p><strong>输出：</strong> <span class="example-io">"</span>(fad@cb#e)<span class="example-io">"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串中的字母为 <code>['e', 'b', 'c', 'd', 'a', 'f']</code>：
    <ul>
    	<li>反转它们得到 <code>['f', 'a', 'd', 'c', 'b', 'e']</code></li>
    	<li><code>s</code> 变为 <code>")fad#cb@e("</code></li>
    </ul>
    </li>
    <li>字符串中的特殊字符为 <code>[')', '#', '@', '(']</code>：
    <ul>
    	<li>反转它们得到 <code>['(', '@', '#', ')']</code></li>
    	<li><code>s</code> 变为 <code><span class="example-io">"</span>(fad@cb#e)<span class="example-io">"</span></code></li>
    </ul>
    </li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "z"</span></p>

<p><strong>输出：</strong> <span class="example-io">"z"</span></p>

<p><strong>解释：</strong></p>

<p>字符串仅包含一个字母，反转它不会改变字符串。没有特殊字符。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "!@#$%^&amp;*()"</span></p>

<p><strong>输出：</strong> <span class="example-io">"</span>)(*&amp;^%$#@!<span class="example-io">"</span></p>

<p><strong>解释：</strong></p>

<p>字符串不包含字母。字符串全部由特殊字符组成，因此反转特殊字符即反转整个字符串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母和 <code>"!@#$%^&amp;*()"</code> 中的特殊字符组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 字母与特殊字符各自在其原占位上逆序，两类互不占用对方位置。 $|s| \le 100$，分类收集后回填即可。
>
> 若整体反转再调整，类别边界会错位。应分别抽出两类，再按原串从右往左取。
>
> 先把字母与特殊字符分入两栈，再沿原串弹出：遇字母弹字母栈，否则弹特殊栈。
>
> 栈的后进先出恰好实现各自逆序，位置模式保持不变。

我们先将字符串 $s$ 中的字母和特殊字符分别存入两个列表 $a$ 和 $b$ 中，然后我们再遍历字符串 $s$，如果当前位置是字母，则从列表 $a$ 中弹出最后一个字母放回该位置，否则从列表 $b$ 中弹出最后一个特殊字符放回该位置。

遍历结束后，即可得到结果字符串。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Letters and specials reverse inside their own slots and never take each other's places. $|s| \le 100$ allows collecting then writing back.
>
> A full-string reverse would scramble category boundaries. Extract the two kinds, then consume them from the right.
>
> Push letters and specials onto two stacks, then walk the original string and pop the matching stack.
>
> LIFO yields each category reversed while the occupancy pattern stays the same.

We first store the letters and special characters from string $s$ into two separate lists $a$ and $b$ respectively. Then we traverse the string $s$. If the current position is a letter, we pop the last letter from list $a$ and place it back at that position; otherwise, we pop the last special character from list $b$ and place it back at that position.

After the traversal is complete, we obtain the result string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["遍历 s 将字母压入栈 a、特殊字符压入栈 b"]
    A --> B["再次从左到右扫描原串各位置"]
    B --> C{"当前位置原本是字母?"}
    C -->|"是"| D["从字母栈 a 弹出栈顶回填该位"]
    C -->|"否"| E["从特殊字符栈 b 弹出栈顶回填该位"]
    D --> B
    E --> B
    B -->|"回填结束"| Z(["返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3823 Reverse Letters Then Special Characters in a String.js](./3823%20Reverse%20Letters%20Then%20Special%20Characters%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function reverseByType(s) {
    const a = [];
    const b = [];
    const t = s.split('');
    for (const c of t){
        if (/[a-zA-Z]/.test(c)) {
            a.push(c);
        } else {
            b.push(c);
        }
    }
    let j = a.length, k = b.length;
    for(let i = 0; i < t.length; i++){
        if (/[a-zA-Z]/.test(t[i])) {
            t[i] = a[--j];
        } else {
            t[i] = b[--k];
        }
    }
    return t.join('');
}
```

### Go

> 源码：[3823 Reverse Letters Then Special Characters in a String.go](./3823%20Reverse%20Letters%20Then%20Special%20Characters%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/

func reverseByType(s string) string {
	a := make([]byte, 0)
	b := make([]byte, 0)
	t := []byte(s)

	for _, c := range t {
		if (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') {
			a = append(a, c)
		} else {
			b = append(b, c)
		}
	}

	j, k := len(a), len(b)
	for i := 0; i < len(t); i++ {
		if (t[i] >= 'A' && t[i] <= 'Z') || (t[i] >= 'a' && t[i] <= 'z') {
			j--
			t[i] = a[j]
		} else {
			k--
			t[i] = b[k]
		}
	}

	return string(t)
}
```

### Rust

> 源码：[3823 Reverse Letters Then Special Characters in a String.rs](./3823%20Reverse%20Letters%20Then%20Special%20Characters%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/

use std::mem;

impl Solution {
    pub fn reverse_by_type(s: String) -> String {
        let mut s = s.into_bytes();
        let mut iter = s.iter_mut().filter(|c| c.is_ascii_lowercase());

        while let Some(left) = iter.next() {
            if let Some(right) = iter.next_back() {
                mem::swap(left, right);
            } else {
                break;
            }
        }

        let mut iter = s.iter_mut().filter(|c| !c.is_ascii_lowercase());

        while let Some(left) = iter.next() {
            if let Some(right) = iter.next_back() {
                mem::swap(left, right);
            } else {
                break;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3823](https://leetcode.cn/problems/reverse-letters-then-special-characters-in-a-string/description/) · [LeetCode #3823](https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/)。
