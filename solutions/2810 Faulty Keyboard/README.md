# [2810. 故障键盘 (Faulty Keyboard)](https://leetcode.cn/problems/faulty-keyboard/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/faulty-keyboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/faulty-keyboard/description/) | 源码：[JavaScript](./2810%20Faulty%20Keyboard.js) · [Go](./2810%20Faulty%20Keyboard.go) · [Rust](./2810%20Faulty%20Keyboard.rs)

## 题目描述

<p>你的笔记本键盘存在故障，每当你在上面输入字符 <code>'i'</code> 时，它会反转你所写的字符串。而输入其他字符则可以正常工作。</p>

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，请你用故障键盘依次输入每个字符。</p>

<p>返回最终笔记本屏幕上输出的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "string"
<strong>输出：</strong>"rtsng"
<strong>解释：</strong>
输入第 1 个字符后，屏幕上的文本是："s" 。
输入第 2 个字符后，屏幕上的文本是："st" 。
输入第 3 个字符后，屏幕上的文本是："str" 。
因为第 4 个字符是 'i' ，屏幕上的文本被反转，变成 "rts" 。
输入第 5 个字符后，屏幕上的文本是："rtsn" 。
输入第 6 个字符后，屏幕上的文本是： "rtsng" 。
因此，返回 "rtsng" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "poiinter"
<strong>输出：</strong>"ponter"
<strong>解释：</strong>
输入第 1 个字符后，屏幕上的文本是："p" 。
输入第 2 个字符后，屏幕上的文本是："po" 。
因为第 3 个字符是 'i' ，屏幕上的文本被反转，变成 "op" 。
因为第 4 个字符是 'i' ，屏幕上的文本被反转，变成 "po" 。
输入第 5 个字符后，屏幕上的文本是："pon" 。
输入第 6 个字符后，屏幕上的文本是："pont" 。
输入第 7 个字符后，屏幕上的文本是："ponte" 。
输入第 8 个字符后，屏幕上的文本是："ponter" 。
因此，返回 "ponter" 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
	<li><code>s[0] != 'i'</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次遇到字符 `i` 便反转当前屏幕文本， $n$ 不大，直接用列表模拟追加与整段反转即可。无需引入双端队列来优化常数。

我们直接模拟键盘的输入过程，用一个字符数组 $t$ 来记录屏幕上的文本，初始时 $t$ 为空。

对于字符串 $s$ 中的每个字符 $c$，如果 $c$ 不是字符 $'i'$，那么我们将 $c$ 加入到 $t$ 的末尾；否则我们将 $t$ 中的所有字符反转。

最终答案即为 $t$ 中的字符组成的字符串。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each `i` reverses the current screen text. With a modest $n$, a list that appends and reverses in place is enough; a deque is unnecessary for this constraint.

We directly simulate the keyboard input process, using a character array $t$ to record the text on the screen, initially $t$ is empty.

For each character $c$ in string $s$, if $c$ is not the character $'i'$, then we add $c$ to the end of $t$; otherwise, we reverse all characters in $t$.

The final answer is the string composed of characters in $t$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化空字符数组 t"]
    A --> B["逐字符遍历 c"]
    B --> C{"c 等于字符 i?"}
    C -->|"是"| D["反转数组 t 中的所有字符"]
    C -->|"否"| E["将字符 c 追加到 t 末尾"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["拼接 t 为字符串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2810 Faulty Keyboard.js](./2810%20Faulty%20Keyboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/faulty-keyboard/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function finalString(s) {
    const t = [];
    for (const c of s){
        if (c === 'i') {
            t.reverse();
        } else {
            t.push(c);
        }
    }
    return t.join('');
}
```

### Go

> 源码：[2810 Faulty Keyboard.go](./2810%20Faulty%20Keyboard.go)

```go
// @desc see:https://leetcode.com/problems/faulty-keyboard/description/

func finalString(s string) string {
	t := []rune{}
	for _, c := range s {
		if c == 'i' {
			for i, j := 0, len(t)-1; i < j; i, j = i+1, j-1 {
				t[i], t[j] = t[j], t[i]
			}
		} else {
			t = append(t, c)
		}
	}
	return string(t)
}
```

### Rust

> 源码：[2810 Faulty Keyboard.rs](./2810%20Faulty%20Keyboard.rs)

```rust
// @desc see:https://leetcode.com/problems/faulty-keyboard/description/

impl Solution {
    pub fn final_string(s: String) -> String {
        let mut t = Vec::new();
        for c in s.chars() {
            if c == 'i' {
                t.reverse();
            } else {
                t.push(c);
            }
        }
        t.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2810](https://leetcode.cn/problems/faulty-keyboard/description/) · [LeetCode #2810](https://leetcode.com/problems/faulty-keyboard/description/)。
