# [418. 屏幕可显示句子的数量 (Sentence Screen Fitting) 🔒](https://leetcode.cn/problems/sentence-screen-fitting/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/sentence-screen-fitting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sentence-screen-fitting/description/) | 源码：[JavaScript](./418%20Sentence%20Screen%20Fitting.js) · [Go](./418%20Sentence%20Screen%20Fitting.go) · [Rust](./418%20Sentence%20Screen%20Fitting.rs)

## 题目描述

<p>给你一个 <code>rows x cols</code> 的屏幕和一个用 <strong>非空 </strong>的单词列表组成的句子，请你计算出给定句子可以在屏幕上完整显示的次数。</p>

<p>句子中的单词顺序必须保持不变，并且不能将一个单词分成两行。一行中的两个连续单词必须用空白分开。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>sentence = ["hello", "world"], rows = 2, cols = 8
<strong>输出：</strong>1
<strong>解释：</strong>
hello---
world---
字符 '-' 表示屏幕上的一个空白位置。
</pre>

<p>&nbsp;</p>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>sentence = ["a", "bcd", "e"], rows = 3, cols = 6
<strong>输出：</strong>2
<strong>解释：</strong>
a-bcd- 
e-a---
bcd-e-
字符 '-' 表示屏幕上的一个空白位置。
</pre>

<p>&nbsp;</p>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>sentence = ["i", "had", "apple", "pie"], rows = 4, cols = 5
<strong>输出：</strong>1
<strong>解释：</strong>
i-had
apple
pie-i
had--
字符 '-' 表示屏幕上的一个空白位置。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sentence.length &lt;= 100</code></li>
	<li><code>1 &lt;= sentence[i].length &lt;= 10</code></li>
	<li><code>sentence[i]</code>&nbsp;由小写英文字母组成。</li>
	<li><code>1 &lt;= rows, cols &lt;= 2 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 逐词判断当前行能否放下，行数可达 $10^4$，句子会循环多次，指针在单词间来回移动较繁琐。
>
> 把句子连成带尾空格的环 $s$，用 $\textit{cur}$ 表示已经覆盖的字符数。每一行先加上 $\textit{cols}$：若落点是空格，说明刚好结束一个单词，再前进一格；否则回退到上一个空格，相当于把未写完的单词放到下一行。
>
> 整句出现次数即 $\lfloor \textit{cur}/|s| \rfloor$。尾空格把「单词之间必须有空格」编码进环上，回退保证不会把单词拆开。

我们将句子的每个单词拼接上一个空格，然后把句子拼接起来，得到字符串 $s$。例如，对于句子 `["hello", "world"]`，得到的字符串为 `"hello world "`。记 $s$ 的长度为 $m$。

接下来，我们使用贪心的方法，找到最大的可显示句子数。定义一个变量 $\textit{cur}$，表示当前已经在屏幕上显示的字符串的长度，初始时 $\textit{cur}=0$。

我们循环 $\textit{rows}$ 次，每次循环中，我们首先将 $\textit{cur}$ 增加 $\textit{cols}$，如果 $s[\textit{cur} \bmod m]$ 是一个空格，说明我们可以将完整的若干个单词放置到当前行，因此我们将 $\textit{cur}$ 增加一个额外的 $1$；否则，说明我们需要回退 $\textit{cur}$，直到 $\textit{cur}$ 指向的字符是一个空格为止。然后继续下一次循环。

循环结束，返回 $\lfloor \frac{\textit{cur}}{m} \rfloor$ 即可。

时间复杂度 $O(\textit{rows} \times M)$，空间复杂度 $O(L)$。其中 $M$ 是单词的最大长度，而 $L$ 是单词的总长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Testing word by word on each row is clumsy: there can be $10^4$ rows and the sentence repeats.
>
> Join the words with a trailing space into a cyclic string $s$, and let $\textit{cur}$ be the number of characters already covered. Each row adds $\textit{cols}$: if that landing is a space, the row ended on a word boundary and we advance one more; otherwise we rewind to the previous space, i.e. push the unfinished word to the next row.
>
> The number of full sentences is $\lfloor \textit{cur}/|s| \rfloor$. The trailing space encodes the mandatory gap, and the rewind forbids splitting a word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 sentence 与屏幕尺寸 rows, cols"]) --> A["拼接带尾空格循环串 s，初始化光标 cur = 0"]
    A --> B["循环遍历屏幕每一行共 rows 次"]
    B --> C["光标直接推进一整行 cur += cols"]
    C --> D{"s[cur % len] 恰好为空格?"}
    D -->|"是"| E["恰好结束单词，cur 再进 1"]
    D -->|"否"| F["回退 cur 直到前一个字符为空格"]
    E --> B
    F --> B
    B --> Z(["返回完整句子出现次数 floor(cur / len)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[418 Sentence Screen Fitting.js](./418%20Sentence%20Screen%20Fitting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sentence-screen-fitting/description/
 */

function wordsTyping(sentence, rows, cols) {
    const s = sentence.join(' ') + ' ';
    let cur = 0;
    const m = s.length;
    for(let i = 0; i < rows; ++i){
        cur += cols;
        if (s[cur % m] === ' ') {
            ++cur;
        } else {
            while(cur > 0 && s[(cur - 1) % m] !== ' '){
                --cur;
            }
        }
    }
    return Math.floor(cur / m);
}
```

### Go

> 源码：[418 Sentence Screen Fitting.go](./418%20Sentence%20Screen%20Fitting.go)

```go
// @desc see:https://leetcode.com/problems/sentence-screen-fitting/description/

func wordsTyping(sentence []string, rows int, cols int) int {
	s := strings.Join(sentence, " ") + " "
	m := len(s)
	cur := 0
	for i := 0; i < rows; i++ {
		cur += cols
		if s[cur%m] == ' ' {
			cur++
		} else {
			for cur > 0 && s[(cur-1)%m] != ' ' {
				cur--
			}
		}
	}
	return cur / m
}
```

### Rust

> 源码：[418 Sentence Screen Fitting.rs](./418%20Sentence%20Screen%20Fitting.rs)

```rust
// @desc see:https://leetcode.com/problems/sentence-screen-fitting/description/

impl Solution {
    pub fn words_typing(sentence: Vec<String>, rows: i32, cols: i32) -> i32 {
        let size: Vec<usize> = sentence.into_iter().map(|s| s.len()).collect();
        let n = size.len();
        let sum: usize = size.iter().sum::<usize>() + n;
        let mut i = 0;
        let rows = rows as usize;
        let cols = cols as usize;
        let mut res = 0;
        for _ in 0..rows {
            if size[i] <= cols {
                let m = cols / sum;
                res += m;
                let mut start = m * sum;
                if start + size[i] <= cols {
                    start += size[i];
                    i += 1;
                    if i == n {
                        i = 0;
                        res += 1;
                    }
                } else {
                    continue;
                }
                while start + size[i] < cols {
                    start += size[i] + 1;
                    i += 1;
                    if i == n {
                        i = 0;
                        res += 1;
                    }
                }
            } else {
                break;
            }
        }
        res as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #418](https://leetcode.cn/problems/sentence-screen-fitting/description/) · [LeetCode #418](https://leetcode.com/problems/sentence-screen-fitting/description/)。
