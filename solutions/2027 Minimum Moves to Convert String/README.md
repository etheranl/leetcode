# [2027. 转换字符串的最少操作次数 (Minimum Moves to Convert String)](https://leetcode.cn/problems/minimum-moves-to-convert-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-convert-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-convert-string/description/) | 源码：[JavaScript](./2027%20Minimum%20Moves%20to%20Convert%20String.js) · [Go](./2027%20Minimum%20Moves%20to%20Convert%20String.go) · [Rust](./2027%20Minimum%20Moves%20to%20Convert%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，由 <code>n</code> 个字符组成，每个字符不是 <code>'X'</code> 就是 <code>'O'</code> 。</p>

<p>一次<strong> 操作</strong> 定义为从 <code>s</code> 中选出 <strong>三个连续字符 </strong>并将选中的每个字符都转换为 <code>'O'</code> 。注意，如果字符已经是 <code>'O'</code> ，只需要保持 <strong>不变</strong> 。</p>

<p>返回将 <code>s</code> 中所有字符均转换为 <code>'O'</code> 需要执行的&nbsp;<strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "XXX"
<strong>输出：</strong>1
<strong>解释：<em>XXX</em></strong> -&gt; OOO
一次操作，选中全部 3 个字符，并将它们转换为 <code>'O' 。</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "XXOX"
<strong>输出：</strong>2
<strong>解释：<em>XXO</em></strong>X -&gt; O<em><strong>OOX</strong></em> -&gt; OOOO
第一次操作，选择前 3 个字符，并将这些字符转换为 <code>'O'</code> 。
然后，选中后 3 个字符，并执行转换。最终得到的字符串全由字符 <code>'O'</code> 组成。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "OOOO"
<strong>输出：</strong>0
<strong>解释：</strong>s 中不存在需要转换的 <code>'X' 。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code> 为 <code>'X'</code> 或 <code>'O'</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次操作覆盖连续三位，可将其中任意 `X` 变成 `O`。 $n \le 1000$，模拟即可。为减少次数，每次应尽量吃掉尚未处理的最左 `X`，并一次覆盖其后两位。
>
> 因此遇到 `X` 就计数加一，下标跳过三格；遇到 `O` 则只前进一步。覆盖区间互不重叠，次数最优。

遍历字符串 $s$，只要遇到 `'X'`，指针 $i$ 就直接往后移动三格，并且答案加 $1$；否则指针 $i$ 往后移动一格。

时间复杂度 $O(n)$。其中 $n$ 表示字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Each move covers three consecutive characters. With $n \le 1000$, a scan suffices. To minimize moves, always cover the leftmost remaining `X` together with the next two positions.
>
> On `X` increment the answer and skip three indices; on `O` step by one. The blocks are disjoint and optimal.

Traverse the string $s$. Whenever you encounter `'X'`, move the pointer $i$ three steps forward and add $1$ to the answer; otherwise, move the pointer $i$ one step forward.

The time complexity is $O(n)$, where $n$ represents the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化操作数 ans = 0 与下标 i = 0"]
    A --> B{"i 小于 len(s)?"}
    B -->|"否"| Z(["返回最少操作次数 ans"])
    B -->|"是"| C{"当前字符 s[i] == 'X'?"}
    C -->|"是"| D["覆盖连续三位：ans 加 1 且 i 加 3"]
    C -->|"否"| E["跳过 'O'：i 加 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2027 Minimum Moves to Convert String.js](./2027%20Minimum%20Moves%20to%20Convert%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-convert-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumMoves(s) {
    const n = s.length;
    let ans = 0;
    let i = 0;
    while(i < n){
        if (s[i] === 'X') {
            ans++;
            i += 3;
        } else {
            i++;
        }
    }
    return ans;
}
```

### Go

> 源码：[2027 Minimum Moves to Convert String.go](./2027%20Minimum%20Moves%20to%20Convert%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-convert-string/description/

func minimumMoves(s string) (ans int) {
	for i := 0; i < len(s); i++ {
		if s[i] == 'X' {
			ans++
			i += 2
		}
	}
	return
}
```

### Rust

> 源码：[2027 Minimum Moves to Convert String.rs](./2027%20Minimum%20Moves%20to%20Convert%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-convert-string/description/

impl Solution {
    pub fn minimum_moves(s: String) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let mut ans = 0;
        let mut i = 0;
        while i < n {
            if s[i] == b'X' {
                ans += 1;
                i += 3;
            } else {
                i += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2027](https://leetcode.cn/problems/minimum-moves-to-convert-string/description/) · [LeetCode #2027](https://leetcode.com/problems/minimum-moves-to-convert-string/description/)。
