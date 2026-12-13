# [3744. 在展开字符串中查找第 K 个字符 (Find Kth Character in Expanded String) 🔒](https://leetcode.cn/problems/find-kth-character-in-expanded-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-kth-character-in-expanded-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-kth-character-in-expanded-string/description/) | 源码：[JavaScript](./3744%20Find%20Kth%20Character%20in%20Expanded%20String.js) · [Go](./3744%20Find%20Kth%20Character%20in%20Expanded%20String.go) · [Rust](./3744%20Find%20Kth%20Character%20in%20Expanded%20String.rs)

## 题目描述

<p>给定一个字符串 <code>s</code>，该字符串由一个或多个单词组成，单词之间用单个空格分隔。<code>s</code> 中的每个单词均由小写的英文字母组成。</p>

<p>我们按如下步骤从&nbsp;<code>s</code>&nbsp;得到 <strong>展开</strong>&nbsp;字符串 <code>t</code>：</p>

<ul>
	<li>对于&nbsp;<code>s</code>&nbsp;中的每个 <strong>单词</strong>，重复一次它的第一个字符，然后重复两次它的第二个字符，以此类推。</li>
</ul>

<p>例如，如果&nbsp;<code>s = "hello world"</code>，那么&nbsp;<code>t = "heelllllllooooo woorrrllllddddd"</code>。</p>

<p>同时给定一个整数&nbsp;<code>k</code>，表示字符串&nbsp;<code>t</code>&nbsp;的一个 <strong>合法</strong>&nbsp;下标。</p>

<p>返回字符串&nbsp;<code>t</code>&nbsp;的第&nbsp;<code>k</code> 个字符。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "hello world", k = 0</span></p>

<p><span class="example-io"><b>输出：</b>"h"</span></p>

<p><strong>解释：</strong></p>

<p><code>t = "heelllllllooooo woorrrllllddddd"</code>。因此，答案是&nbsp;<code>t[0] = "h"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "hello world", k = 15</span></p>

<p><span class="example-io"><b>输出：</b>" "</span></p>

<p><strong>解释：</strong></p>

<p><code>t = "heelllllllooooo woorrrllllddddd"</code>。因此，答案是 <code>t[15] = " "</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母和空格&nbsp;<code>' '</code>。</li>
	<li><code>s</code> <strong>不包含</strong>&nbsp;任何前导和后缀空格。</li>
	<li><code>s</code>&nbsp;中的所有单词都由 <strong>一个空格</strong>&nbsp;分隔。</li>
	<li><code>0 &lt;= k &lt; t.length</code>。即&nbsp;<code>k</code>&nbsp;是 <code>t</code>&nbsp;的一个&nbsp;<strong>合法&nbsp;</strong>下标。</li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 模拟

> **思考**
>
> 展开串可能远长于 $k$，不应真正构造。第 $i$ 个字母重复 $i+1$ 次，单词展开长度是三角形数。按单词扣除长度（含空格），落入某单词后再扫一遍字母累计重复次数即可定位。

我们首先将字符串 $s$ 按空格拆分成若干单词。对于每个单词 $w$，我们可以计算出它在展开字符串 $t$ 中所占的长度 $m=\frac{(1+|w|)\cdot |w|}{2}$。

如果 $k = m$，说明第 $k$ 个字符是空格，直接返回空格即可。

如果 $k > m$，说明第 $k$ 个字符不在当前单词的展开部分，我们将 $k$ 减去当前单词的展开长度 $m$ 和空格的长度 $1$，继续处理下一个单词。

否则，第 $k$ 个字符在当前单词的展开部分。我们可以通过模拟展开过程来找到第 $k$ 个字符：

- 初始化变量 $\textit{cur} = 0$，表示当前已经展开的字符数。
- 遍历单词 $w$ 的每个字符 $w[i]$：
    - 将 $\textit{cur}$ 增加 $i + 1$。
    - 如果 $k < \textit{cur}$，说明第 $k$ 个字符就是 $w[i]$，返回该字符。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Math + Simulation

> **Thinking**
>
> The expanded string can be much longer than $k$, so we must not build it. The $i$-th letter of a word is repeated $i+1$ times, and a word's expanded length is triangular. We subtract each word (and its trailing space) from $k$ until the remainder falls inside a word, then walk that word's repeats.

We first split the string $s$ into multiple words by spaces. For each word $w$, we can calculate the length it occupies in the expanded string $t$ as $m=\frac{(1+|w|)\cdot |w|}{2}$.

If $k = m$, it means the $k$-th character is a space, and we can directly return a space.

If $k > m$, it means the $k$-th character is not in the expanded part of the current word. We subtract the expanded length $m$ of the current word and the space length $1$ from $k$, and continue processing the next word.

Otherwise, the $k$-th character is in the expanded part of the current word. We can find the $k$-th character by simulating the expansion process:

- Initialize a variable $\textit{cur} = 0$ to represent the number of characters that have been expanded so far.
- Iterate through each character $w[i]$ of the word $w$:
    - Increase $\textit{cur}$ by $i + 1$.
    - If $k < \textit{cur}$, it means the $k$-th character is $w[i]$, and we return this character.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 s 与目标下标 k"]) --> A["按空格切分单词并顺序遍历单词 w"]
    A --> B["计算展开长度 m = len(w) * (len(w) + 1) / 2"]
    B --> C{"k == m?"}
    C -->|"是"| D(["命中词尾空格，返回空格"])
    C -->|"否"| E{"k 大于 m?"}
    E -->|"是"| F["k -= m + 1，跳至下一单词"]
    F --> B
    E -->|"否"| G["词内累加第 i 字母重复次数 i+1 直至大于 k"]
    G --> Z(["返回定位字符 w[i]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3744 Find Kth Character in Expanded String.js](./3744%20Find%20Kth%20Character%20in%20Expanded%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-kth-character-in-expanded-string/description/
 */

function kthCharacter(s, k) {
    for (const w of s.split(' ')){
        const m = (1 + w.length) * w.length / 2;
        if (k === m) {
            return ' ';
        }
        if (k > m) {
            k -= m + 1;
        } else {
            let cur = 0;
            for(let i = 0;; ++i){
                cur += i + 1;
                if (k < cur) {
                    return w[i];
                }
            }
        }
    }
    return ' ';
}
```

### Go

> 源码：[3744 Find Kth Character in Expanded String.go](./3744%20Find%20Kth%20Character%20in%20Expanded%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-kth-character-in-expanded-string/description/

func kthCharacter(s string, k int64) byte {
	for _, w := range strings.Split(s, " ") {
		m := (1 + int64(len(w))) * int64(len(w)) / 2
		if k == m {
			return ' '
		}
		if k > m {
			k -= m + 1
		} else {
			var cur int64
			for i := 0; ; i++ {
				cur += int64(i + 1)
				if k < cur {
					return w[i]
				}
			}
		}
	}
	return ' '
}
```

### Rust

> 源码：[3744 Find Kth Character in Expanded String.rs](./3744%20Find%20Kth%20Character%20in%20Expanded%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-kth-character-in-expanded-string/description/

impl Solution {
    pub fn kth_character(s: String, mut k: i64) -> char {
        for w in s.split(' ') {
            let len = w.len() as i64;
            let m = (1 + len) * len / 2;
            if k == m {
                return ' ';
            }
            if k > m {
                k -= m + 1;
            } else {
                let mut cur = 0i64;
                for (i, &b) in w.as_bytes().iter().enumerate() {
                    cur += i as i64 + 1;
                    if k < cur {
                        return b as char;
                    }
                }
            }
        }
        ' '
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3744](https://leetcode.cn/problems/find-kth-character-in-expanded-string/description/) · [LeetCode #3744](https://leetcode.com/problems/find-kth-character-in-expanded-string/description/)。
