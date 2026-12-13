# [1427. 字符串的左右移 (Perform String Shifts) 🔒](https://leetcode.cn/problems/perform-string-shifts/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/perform-string-shifts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/perform-string-shifts/description/) | 源码：[JavaScript](./1427%20Perform%20String%20Shifts.js) · [Go](./1427%20Perform%20String%20Shifts.go) · [Rust](./1427%20Perform%20String%20Shifts.rs)

## 题目描述

<p>给定一个包含小写英文字母的字符串&nbsp;<code>s</code>&nbsp;以及一个矩阵&nbsp;<code>shift</code>，其中&nbsp;<code>shift[i] = [direction, amount]</code>：</p>

<ul>
	<li><code>direction</code>&nbsp;可以为&nbsp;<code>0</code>&nbsp;（表示左移）或&nbsp;<code>1</code>&nbsp;（表示右移）。</li>
	<li><code>amount</code>&nbsp;表示&nbsp;<code>s</code>&nbsp;左右移的位数。</li>
	<li>左移 1 位表示移除&nbsp;<code>s</code>&nbsp;的第一个字符，并将该字符插入到 <code>s</code> 的结尾。</li>
	<li>类似地，右移 1 位表示移除&nbsp;<code>s</code>&nbsp;的最后一个字符，并将该字符插入到 <code>s</code> 的开头。</li>
</ul>

<p>对这个字符串进行所有操作后，返回最终结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;abc&quot;, shift = [[0,1],[1,2]]
<strong>输出：</strong>&quot;cab&quot;
<strong>解释：</strong>
[0,1] 表示左移 1 位。 &quot;abc&quot; -&gt; &quot;bca&quot;
[1,2] 表示右移 2 位。 &quot;bca&quot; -&gt; &quot;cab&quot;</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;abcdefg&quot;, shift = [[1,1],[1,1],[0,2],[1,3]]
<strong>输出：</strong>&quot;efgabcd&quot;
<strong>解释：</strong> 
[1,1] 表示右移 1 位。 &quot;abcdefg&quot; -&gt; &quot;gabcdef&quot;
[1,1] 表示右移 1 位。 &quot;gabcdef&quot; -&gt; &quot;fgabcde&quot;
[0,2] 表示左移 2 位。 &quot;fgabcde&quot; -&gt; &quot;abcdefg&quot;
[1,3] 表示右移 3 位。 &quot;abcdefg&quot; -&gt; &quot;efgabcd&quot;</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母</li>
	<li><code>1 &lt;= shift.length &lt;= 100</code></li>
	<li><code>shift[i].length == 2</code></li>
	<li><code>0 &lt;= shift[i][0] &lt;= 1</code></li>
	<li><code>0 &lt;= shift[i][1] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 多次左右移可以互相抵消。把左移记为负、右移记为正，累加偏移再对 $n$ 取模，一次切片完成全部移位。 $n,m\le 100$，即使逐步模拟也够用，合并后只需 $O(n+m)$。

我们不妨记字符串 $s$ 的长度为 $n$。接下来遍历数组 $\textit{shift}$，累加得到最终的偏移量 $x$，然后将 $x$ 对 $n$ 取模，最终结果就是将 $s$ 的前 $n - x$ 个字符移动到末尾。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 的长度和数组 $\textit{shift}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Left and right shifts cancel. Sum them as a signed offset, reduce modulo $n$, and rotate with one slice. $n,m\le 100$, so even stepwise shifts would pass; combining them is $O(n+m)$.

We can denote the length of the string $s$ as $n$. Next, we traverse the array $\textit{shift}$, accumulate to get the final offset $x$, then take $x$ modulo $n$, the final result is to move the first $n - x$ characters of $s$ to the end.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of the string $s$ and the array $\textit{shift}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与操作数组 shift"]) --> A["初始化净右移偏移量 x = 0"]
    A --> B["遍历 [direction, amount]：左移减、右移加到 x"]
    B --> C["将总偏移 x 对字符串长度 n 取模并化为非负"]
    C --> D["切片拼接 s[-x:] + s[:-x]（x=0 时原样）"]
    D --> Z(["返回最终移位后的字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1427 Perform String Shifts.js](./1427%20Perform%20String%20Shifts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/perform-string-shifts/description/
 */

function stringShift(s, shift) {
    let x = 0;
    for (const [a, b] of shift){
        x += a === 0 ? -b : b;
    }
    x %= s.length;
    if (x < 0) {
        x += s.length;
    }
    return s.slice(-x) + s.slice(0, -x);
}
```

### Go

> 源码：[1427 Perform String Shifts.go](./1427%20Perform%20String%20Shifts.go)

```go
// @desc see:https://leetcode.com/problems/perform-string-shifts/description/

func stringShift(s string, shift [][]int) string {
	x := 0
	for _, e := range shift {
		if e[0] == 0 {
			e[1] = -e[1]
		}
		x += e[1]
	}
	n := len(s)
	x = (x%n + n) % n
	return s[n-x:] + s[:n-x]
}
```

### Rust

> 源码：[1427 Perform String Shifts.rs](./1427%20Perform%20String%20Shifts.rs)

```rust
// @desc see:https://leetcode.com/problems/perform-string-shifts/description/

impl Solution {
    pub fn string_shift(s: String, shift: Vec<Vec<i32>>) -> String {
        let v: Vec<char> = s.chars().collect();
        let mut res = "".to_string();
        let n = s.len();
        let mut first = 0;
        for x in shift {
            let direction = x[0];
            let amount = x[1];
            if direction == 0 {
                first += amount;
            } else {
                first -= amount;
            }
            if first < 0 {
                first += n as i32;
            }
            first %= n as i32;
        }
        for i in 0..n {
            res.push(v[(first as usize + i) % n]);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1427](https://leetcode.cn/problems/perform-string-shifts/description/) · [LeetCode #1427](https://leetcode.com/problems/perform-string-shifts/description/)。
