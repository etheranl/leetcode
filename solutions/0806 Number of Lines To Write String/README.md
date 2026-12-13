# [806. 写字符串需要的行数 (Number of Lines To Write String)](https://leetcode.cn/problems/number-of-lines-to-write-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-lines-to-write-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-lines-to-write-string/description/) | 源码：[JavaScript](./806%20Number%20of%20Lines%20To%20Write%20String.js) · [Go](./806%20Number%20of%20Lines%20To%20Write%20String.go) · [Rust](./806%20Number%20of%20Lines%20To%20Write%20String.rs)

## 题目描述

<p>我们要把给定的字符串 <code>S</code>&nbsp;从左到右写到每一行上，每一行的最大宽度为100个单位，如果我们在写某个字母的时候会使这行超过了100 个单位，那么我们应该把这个字母写到下一行。我们给定了一个数组&nbsp;<code>widths</code>&nbsp;，这个数组&nbsp;widths[0] 代表 &#39;a&#39; 需要的单位，&nbsp;widths[1] 代表 &#39;b&#39; 需要的单位，...，&nbsp;widths[25] 代表 &#39;z&#39; 需要的单位。</p>

<p>现在回答两个问题：至少多少行能放下<code>S</code>，以及最后一行使用的宽度是多少个单位？将你的答案作为长度为2的整数列表返回。</p>

<pre>
<strong>示例 1:</strong>
<strong>输入:</strong> 
widths = [10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]
S = &quot;abcdefghijklmnopqrstuvwxyz&quot;
<strong>输出:</strong> [3, 60]
<strong>解释: 
</strong>所有的字符拥有相同的占用单位10。所以书写所有的26个字母，
我们需要2个整行和占用60个单位的一行。
</pre>

<pre>
<strong>示例 2:</strong>
<strong>输入:</strong> 
widths = [4,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]
S = &quot;bbbcccdddaaa&quot;
<strong>输出:</strong> [2, 4]
<strong>解释: 
</strong>除去字母&#39;a&#39;所有的字符都是相同的单位10，并且字符串 &quot;bbbcccdddaa&quot; 将会覆盖 9 * 10 + 2 * 4 = 98 个单位.
最后一个字母 &#39;a&#39; 将会被写到第二行，因为第一行只剩下2个单位了。
所以，这个答案是2行，第二行有4个单位宽度。
</pre>

<p>&nbsp;</p>

<p><strong>注:</strong></p>

<ul>
	<li>字符串&nbsp;<code>S</code> 的长度在&nbsp;[1, 1000] 的范围。</li>
	<li><code>S</code> 只包含小写字母。</li>
	<li><code>widths</code> 是长度为&nbsp;<code>26</code>的数组。</li>
	<li><code>widths[i]</code>&nbsp;值的范围在&nbsp;<code>[2, 10]</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 字母宽度已知、每行宽度固定为 $100$，需要模拟书写过程得到行数与最后一行占用宽度。字符串长度有限，按字母依次累加即可。
>
> 若当前行剩余宽度放不下该字母，则换行并把该字母作为新行的起始宽度。最后返回行数与最后一行的宽度。

我们定义两个变量 `lines` 和 $\textit{last}$，分别表示行数和最后一行的宽度，初始时 `lines = 1`，`last = 0`。

遍历字符串 $s$，对于每个字符 $c$，计算其宽度 $w$，如果 $\textit{last} + w \leq 100$，则将 $w$ 加到 $\textit{last}$ 上，否则行数 `lines` 加一，并且 $\textit{last}$ 重置为 $w$。

最后返回 `lines` 和 $\textit{last}$ 构成的数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each letter has a known width and every line holds at most $100$ units. The string is short enough to simulate in one pass.
>
> If the current letter does not fit, start a new line with that letter’s width. Return the number of lines and the width used on the last line.

We define two variables `lines` and $\textit{last}$, representing the number of lines and the width of the last line, respectively. Initially, `lines = 1` and `last = 0`.

We iterate through the string $s$. For each character $c$, we calculate its width $w$. If $\textit{last} + w \leq 100$, we add $w$ to $\textit{last}$. Otherwise, we increment `lines` by one and reset $\textit{last}$ to $w$.

Finally, we return an array consisting of `lines` and $\textit{last}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入宽度表 widths 与串 s"]) --> A["初始化行数 lines = 1，当前行宽 last = 0"]
    A --> B["遍历 s 每个字符 c 查出宽度 w"]
    B --> C{"last + w ≤ 100?"}
    C -->|"是"| D["留在本行：last += w"]
    C -->|"否"| E["换行：lines + 1, last = w"]
    D --> F{"字符串是否扫描结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 [lines, last]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[806 Number of Lines To Write String.js](./806%20Number%20of%20Lines%20To%20Write%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-lines-to-write-string/description/
 */

/**
 * @param {number[]} widths
 * @param {string} s
 * @return {number[]}
 */
function numberOfLines(widths, s) {
    let [lines, last] = [
        1,
        0
    ];
    for (const c of s){
        const w = widths[c.charCodeAt(0) - 'a'.charCodeAt(0)];
        if (last + w <= 100) {
            last += w;
        } else {
            ++lines;
            last = w;
        }
    }
    return [
        lines,
        last
    ];
}
```

### Go

> 源码：[806 Number of Lines To Write String.go](./806%20Number%20of%20Lines%20To%20Write%20String.go)

```go
// @desc see:https://leetcode.com/problems/number-of-lines-to-write-string/description/

func numberOfLines(widths []int, s string) []int {
	lines, last := 1, 0
	for _, c := range s {
		w := widths[c-'a']
		if last+w <= 100 {
			last += w
		} else {
			lines++
			last = w
		}
	}
	return []int{lines, last}
}
```

### Rust

> 源码：[806 Number of Lines To Write String.rs](./806%20Number%20of%20Lines%20To%20Write%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-lines-to-write-string/description/

impl Solution {
    pub fn number_of_lines(widths: Vec<i32>, s: String) -> Vec<i32> {
        let mut lines = 1;
        let mut last = 0;

        for c in s.chars() {
            let idx = ((c as u8) - b'a') as usize;
            let w = widths[idx];
            if last + w <= 100 {
                last += w;
            } else {
                lines += 1;
                last = w;
            }
        }

        vec![lines, last]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #806](https://leetcode.cn/problems/number-of-lines-to-write-string/description/) · [LeetCode #806](https://leetcode.com/problems/number-of-lines-to-write-string/description/)。
