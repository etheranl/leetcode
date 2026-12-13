# [3561. 移除相邻字符 (Resulting String After Adjacent Removals)](https://leetcode.cn/problems/resulting-string-after-adjacent-removals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/resulting-string-after-adjacent-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/) | 源码：[JavaScript](./3561%20Resulting%20String%20After%20Adjacent%20Removals.js) · [Go](./3561%20Resulting%20String%20After%20Adjacent%20Removals.go) · [Rust](./3561%20Resulting%20String%20After%20Adjacent%20Removals.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>你&nbsp;<strong>必须&nbsp;</strong>在字符串 <code>s</code> 中至少存在两个&nbsp;<strong>连续&nbsp;</strong>字符时，反复执行以下操作：</p>

<ul>
	<li>移除字符串中&nbsp;<strong>最左边&nbsp;</strong>的一对按照字母表&nbsp;<strong>连续&nbsp;</strong>的相邻字符（无论是按顺序还是逆序，例如 <code>'a'</code> 和 <code>'b'</code>，或 <code>'b'</code> 和 <code>'a'</code>）。</li>
	<li>将剩余字符向左移动以填补空隙。</li>
</ul>

<p>当无法再执行任何操作时，返回最终的字符串。</p>

<p><strong>注意：</strong>字母表是循环的，因此 <code>'a'</code> 和 <code>'z'</code> 也视为连续。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出:</strong> <span class="example-io">"c"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>从字符串中移除 <code>"ab"</code>，剩下 <code>"c"</code>。</li>
	<li>无法进行进一步操作。因此，所有可能移除操作后的最终字符串为 <code>"c"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "adcb"</span></p>

<p><strong>输出:</strong> <span class="example-io">""</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>从字符串中移除 <code>"dc"</code>，剩下 <code>"ab"</code>。</li>
	<li>从字符串中移除 <code>"ab"</code>，剩下 <code>""</code>。</li>
	<li>无法进行进一步操作。因此，所有可能移除操作后的最终字符串为 <code>""</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "zadb"</span></p>

<p><strong>输出:</strong> <span class="example-io">"db"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>从字符串中移除 <code>"za"</code>，剩下 <code>"db"</code>。</li>
	<li>无法进行进一步操作。因此，所有可能移除操作后的最终字符串为 <code>"db"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 相邻且在字母表中连续（含 `a`/`z`）的字符成对消去，类似括号匹配，可能引发连锁。栈恰好表达「当前仍未消去的后缀」。
>
> 扫每个字符：若与栈顶距离为 $1$ 或 $25$ 则弹出，否则入栈。最终栈中序列即无法再消的结果。

我们可以使用栈来模拟移除相邻字符的过程。遍历字符串中的每个字符，如果栈顶字符与当前字符是连续的（即它们的 ASCII 值差为 1 或 25），则将栈顶字符弹出；否则，将当前字符压入栈中。最后，栈中的字符就是无法再移除的结果，我们将栈中的字符连接成字符串并返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Adjacent letters that are consecutive in the alphabet (including `a`/`z`) vanish in pairs and may cascade, as in bracket matching. A stack holds the suffix that has not yet been cancelled.
>
> For each character, pop if it is $1$ or $25$ away from the top; otherwise push. The stack is the string that remains.

We can use a stack to simulate the process of removing adjacent characters. Iterate through each character in the string. If the character at the top of the stack and the current character are consecutive (i.e., their ASCII values differ by 1 or 25), pop the top character from the stack; otherwise, push the current character onto the stack. Finally, the characters remaining in the stack are those that can no longer be removed. Join the characters in the stack into a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化空字符栈 stk"]
    A --> B["依次遍历字符串字符 c"]
    B --> C{"栈顶与 c 字母距离为 1 或 25?"}
    C -->|"是"| D["弹出栈顶字符引发连锁消除"]
    C -->|"否"| E["将 c 压入栈 stk"]
    D --> F["拼接栈中剩余字符"]
    E --> F
    F --> Z(["返回消除后的结果串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3561 Resulting String After Adjacent Removals.js](./3561%20Resulting%20String%20After%20Adjacent%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function resultingString(s) {
    const stk = [];
    const isContiguous = (a, b)=>{
        const x = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
        return x === 1 || x === 25;
    };
    for (const c of s){
        if (stk.length && isContiguous(stk.at(-1), c)) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
}
```

### Go

> 源码：[3561 Resulting String After Adjacent Removals.go](./3561%20Resulting%20String%20After%20Adjacent%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/

func resultingString(s string) string {
	isContiguous := func(a, b rune) bool {
		x := abs(int(a - b))
		return x == 1 || x == 25
	}
	stk := []rune{}
	for _, c := range s {
		if len(stk) > 0 && isContiguous(stk[len(stk)-1], c) {
			stk = stk[:len(stk)-1]
		} else {
			stk = append(stk, c)
		}
	}
	return string(stk)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3561 Resulting String After Adjacent Removals.rs](./3561%20Resulting%20String%20After%20Adjacent%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/

impl Solution {
    pub fn resulting_string(s: String) -> String {
        let mut s = s.into_bytes();
        let mut retained = 0_usize;
        let mut i = 0;

        while let Some(&c) = s.get(i) {
            i += 1;

            if s.get(retained.wrapping_sub(1))
                .is_some_and(|&prev| matches!(c.abs_diff(prev), 1 | 25))
            {
                retained -= 1;
            } else {
                s[retained] = c;
                retained += 1;
            }
        }

        s.truncate(retained);

        String::try_from(s).ok().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3561](https://leetcode.cn/problems/resulting-string-after-adjacent-removals/description/) · [LeetCode #3561](https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/)。
