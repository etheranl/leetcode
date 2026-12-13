# [925. 长按键入 (Long Pressed Name)](https://leetcode.cn/problems/long-pressed-name/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/long-pressed-name/description/) · [LeetCode 英文题面](https://leetcode.com/problems/long-pressed-name/description/) | 源码：[JavaScript](./925%20Long%20Pressed%20Name.js) · [Go](./925%20Long%20Pressed%20Name.go) · [Rust](./925%20Long%20Pressed%20Name.rs)

## 题目描述

<p>你的朋友正在使用键盘输入他的名字&nbsp;<code>name</code>。偶尔，在键入字符&nbsp;<code>c</code>&nbsp;时，按键可能会被<em>长按</em>，而字符可能被输入 1 次或多次。</p>

<p>你将会检查键盘输入的字符&nbsp;<code>typed</code>。如果它对应的可能是你的朋友的名字（其中一些字符可能被长按），那么就返回&nbsp;<code>True</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>name = "alex", typed = "aaleex"
<strong>输出：</strong>true
<strong>解释：</strong>'alex' 中的 'a' 和 'e' 被长按。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>name = "saeed", typed = "ssaaedd"
<strong>输出：</strong>false
<strong>解释：</strong>'e' 一定需要被键入两次，但在 typed 的输出中不是这样。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= name.length, typed.length &lt;= 1000</code></li>
	<li><code>name</code> 和&nbsp;<code>typed</code>&nbsp;的字符都是小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 判断 $\textit{typed}$ 是否由 $\textit{name}$ 经长按得到，即每一段连续相同字符只能变长、不能变短或换字母。长度至多 $1000$，按段比较即可。
>
> 双指针同时扫两串：当前字符必须相同，再各自数完这一段；若 $\textit{name}$ 该段更长则失败。两串都恰好走完才合法。

我们利用两个指针 $i$ 和 $j$ 分别指向字符串 $\textit{typed}$ 和 $\textit{name}$ 的第一个字符，然后开始遍历，如果 $\textit{typed}[j] \neq \textit{name}[i]$，说明两个字符串不匹配，直接返回 $\textit{False}$。否则，我们找到连续相同的字符的下一个位置，分别记为 $x$ 和 $y$，如果 $x - i > y - j$，说明 $\textit{typed}$ 中的字符个数小于 $\textit{name}$ 中的字符个数，直接返回 $\textit{False}$。否则，我们将 $i$ 和 $j$ 更新为 $x$ 和 $y$，继续遍历，直到 $i$ 和 $j$ 分别遍历完 $\textit{name}$ 和 $\textit{typed}$，返回 $\textit{True}$。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{name}$ 和 $\textit{typed}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $\textit{typed}$ is a long-press of $\textit{name}$ if every run of identical letters may only grow, never shrink or change letter. Lengths are at most $1000$, so a linear scan of runs suffices.
>
> Two pointers walk both strings: the current letters must match, then each run is measured; if $\textit{name}$'s run is longer, reject. Both pointers must finish together.

We use two pointers $i$ and $j$ to point to the first character of the strings $\textit{typed}$ and $\textit{name}$ respectively, and then start traversing. If `typed[j]` is not equal to `name[i]`, it means the two strings do not match, and we directly return `False`. Otherwise, we find the next position of the continuous identical characters, denoted as $x$ and $y$ respectively. If $x - i > y - j$, it means the number of characters in $\textit{typed}$ is less than the number of characters in $\textit{name}$, and we directly return `False`. Otherwise, we update $i$ and $j$ to $x$ and $y$ respectively, continue traversing, until $i$ and $j$ have traversed $\textit{name}$ and $\textit{typed}$ respectively, and return `True`.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the strings $\textit{name}$ and $\textit{typed}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 name 与 typed"]) --> A["双指针 i=0, j=0 同步扫描"]
    A --> B{"i 小于 m 且 j 小于 n?"}
    B -->|"是"| C{"name[i] == typed[j]?"}
    C -->|"否"| F(["返回 false"])
    C -->|"是"| D["分别数出两串当前连续相同字符段长 c1, c2"]
    D --> E{"c1 大于 c2?"}
    E -->|"是"| F
    E -->|"否"| B
    B -->|"否"| Z(["返回 i==m 且 j==n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[925 Long Pressed Name.js](./925%20Long%20Pressed%20Name.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/long-pressed-name/description/
 */

/**
 * @param {string} name
 * @param {string} typed
 * @return {boolean}
 */
function isLongPressedName(name, typed) {
    const [m, n] = [
        name.length,
        typed.length
    ];
    let i = 0;
    let j = 0;
    while(i < m && j < n){
        if (name[i] !== typed[j]) {
            return false;
        }
        let x = i + 1;
        while(x < m && name[x] === name[i]){
            x++;
        }
        let y = j + 1;
        while(y < n && typed[y] === typed[j]){
            y++;
        }
        if (x - i > y - j) {
            return false;
        }
        i = x;
        j = y;
    }
    return i === m && j === n;
}
```

### Go

> 源码：[925 Long Pressed Name.go](./925%20Long%20Pressed%20Name.go)

```go
// @desc see:https://leetcode.com/problems/long-pressed-name/description/

func isLongPressedName(name string, typed string) bool {
	m, n := len(name), len(typed)
	i, j := 0, 0

	for i < m && j < n {
		if name[i] != typed[j] {
			return false
		}
		x, y := i+1, j+1

		for x < m && name[x] == name[i] {
			x++
		}

		for y < n && typed[y] == typed[j] {
			y++
		}

		if x-i > y-j {
			return false
		}

		i, j = x, y
	}

	return i == m && j == n
}
```

### Rust

> 源码：[925 Long Pressed Name.rs](./925%20Long%20Pressed%20Name.rs)

```rust
// @desc see:https://leetcode.com/problems/long-pressed-name/description/

impl Solution {
    pub fn is_long_pressed_name(name: String, typed: String) -> bool {
        let (m, n) = (name.len(), typed.len());
        let (mut i, mut j) = (0, 0);
        let s: Vec<char> = name.chars().collect();
        let t: Vec<char> = typed.chars().collect();

        while i < m && j < n {
            if s[i] != t[j] {
                return false;
            }
            let mut x = i + 1;
            while x < m && s[x] == s[i] {
                x += 1;
            }
            let mut y = j + 1;
            while y < n && t[y] == t[j] {
                y += 1;
            }
            if x - i > y - j {
                return false;
            }
            i = x;
            j = y;
        }

        i == m && j == n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #925](https://leetcode.cn/problems/long-pressed-name/description/) · [LeetCode #925](https://leetcode.com/problems/long-pressed-name/description/)。
