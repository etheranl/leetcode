# [1433. 检查一个字符串是否可以打破另一个字符串 (Check If a String Can Break Another String)](https://leetcode.cn/problems/check-if-a-string-can-break-another-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-a-string-can-break-another-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-a-string-can-break-another-string/description/) | 源码：[JavaScript](./1433%20Check%20If%20a%20String%20Can%20Break%20Another%20String.js) · [Go](./1433%20Check%20If%20a%20String%20Can%20Break%20Another%20String.go) · [Rust](./1433%20Check%20If%20a%20String%20Can%20Break%20Another%20String.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;，它们长度相等，请你检查是否存在一个&nbsp;<code>s1</code>&nbsp; 的排列可以打破 <code>s2</code>&nbsp;的一个排列，或者是否存在一个&nbsp;<code>s2</code>&nbsp;的排列可以打破 <code>s1</code> 的一个排列。</p>

<p>字符串&nbsp;<code>x</code>&nbsp;可以打破字符串&nbsp;<code>y</code>&nbsp;（两者长度都为&nbsp;<code>n</code>&nbsp;）需满足对于所有&nbsp;<code>i</code>（在&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;之间）都有&nbsp;<code>x[i] &gt;= y[i]</code>（字典序意义下的顺序）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s1 = &quot;abc&quot;, s2 = &quot;xya&quot;
<strong>输出：</strong>true
<strong>解释：</strong>&quot;ayx&quot; 是 s2=&quot;xya&quot; 的一个排列，&quot;abc&quot; 是字符串 s1=&quot;abc&quot; 的一个排列，且 &quot;ayx&quot; 可以打破 &quot;abc&quot; 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s1 = &quot;abe&quot;, s2 = &quot;acd&quot;
<strong>输出：</strong>false 
<strong>解释：</strong>s1=&quot;abe&quot; 的所有排列包括：&quot;abe&quot;，&quot;aeb&quot;，&quot;bae&quot;，&quot;bea&quot;，&quot;eab&quot; 和 &quot;eba&quot; ，s2=&quot;acd&quot; 的所有排列包括：&quot;acd&quot;，&quot;adc&quot;，&quot;cad&quot;，&quot;cda&quot;，&quot;dac&quot; 和 &quot;dca&quot;。然而没有任何 s1 的排列可以打破 s2 的排列。也没有 s2 的排列能打破 s1 的排列。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s1 = &quot;leetcodee&quot;, s2 = &quot;interview&quot;
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s1.length == n</code></li>
	<li><code>s2.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li>所有字符串都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $n\le 10^5$，不能枚举排列。一方能打破另一方，当且仅当存在一种对应，使每个位置都不小于对方。
>
> 两边同时升序后逐位比较：若始终 $\textit{s1}[i]\ge \textit{s2}[i]$ 或始终相反，则存在这样的排列。排序后的配对即贪心最优。

将字符串 $\textit{s1}$, $\textit{s2}$ 分别进行升序排序。然后同时遍历两个字符串，对应字符进行大小比较。若对于任意 $i \in [0, n)$，都有 $\textit{s1}[i] \le \textit{s2}[i]$，或者都有 $\textit{s1}[i] \ge \textit{s2}[i]$，则存在一个排列可以打破另一个排列。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 10^5$, so we cannot try permutations. One string breaks the other iff some pairing makes every character at least as large.
>
> Sort both and compare position-wise: if one side is always $\ge$ or always $\le$, such a permutation exists. Sorted pairing is optimal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 s1 与 s2"]) --> A["将 s1 与 s2 分别转为字符数组并升序排序"]
    A --> B["检验是否对所有 i 均满足 s1[i] ≥ s2[i]"]
    B --> C["检验是否对所有 i 均满足 s2[i] ≥ s1[i]"]
    C --> D{"任一方向全部位置成立?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1433 Check If a String Can Break Another String.js](./1433%20Check%20If%20a%20String%20Can%20Break%20Another%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-can-break-another-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkIfCanBreak(s1, s2) {
    const cs1 = Array.from(s1);
    const cs2 = Array.from(s2);
    cs1.sort();
    cs2.sort();
    const check = (cs1, cs2)=>{
        for(let i = 0; i < cs1.length; i++){
            if (cs1[i] < cs2[i]) {
                return false;
            }
        }
        return true;
    };
    return check(cs1, cs2) || check(cs2, cs1);
}
```

### Go

> 源码：[1433 Check If a String Can Break Another String.go](./1433%20Check%20If%20a%20String%20Can%20Break%20Another%20String.go)

```go
// @desc see:https://leetcode.com/problems/check-if-a-string-can-break-another-string/description/

func checkIfCanBreak(s1 string, s2 string) bool {
	cs1 := []byte(s1)
	cs2 := []byte(s2)
	sort.Slice(cs1, func(i, j int) bool { return cs1[i] < cs1[j] })
	sort.Slice(cs2, func(i, j int) bool { return cs2[i] < cs2[j] })
	check := func(cs1, cs2 []byte) bool {
		for i := range cs1 {
			if cs1[i] < cs2[i] {
				return false
			}
		}
		return true
	}
	return check(cs1, cs2) || check(cs2, cs1)
}
```

### Rust

> 源码：[1433 Check If a String Can Break Another String.rs](./1433%20Check%20If%20a%20String%20Can%20Break%20Another%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-a-string-can-break-another-string/description/

use std::cmp::Ordering;

impl Solution {
    pub fn check_if_can_break(s1: String, s2: String) -> bool {
        let mut counts = [0; 26];

        for c in s1.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        for c in s2.bytes() {
            counts[usize::from(c) - usize::from(b'a')] -= 1;
        }

        let mut iter = counts.iter().scan(0, |sum, &x| {
            *sum += x;

            Some(*sum)
        });

        while let Some(sum) = iter.next() {
            match sum.cmp(&0) {
                Ordering::Less => return iter.all(|sum| sum <= 0),
                Ordering::Equal => {}
                Ordering::Greater => return iter.all(|sum| sum >= 0),
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1433](https://leetcode.cn/problems/check-if-a-string-can-break-another-string/description/) · [LeetCode #1433](https://leetcode.com/problems/check-if-a-string-can-break-another-string/description/)。
