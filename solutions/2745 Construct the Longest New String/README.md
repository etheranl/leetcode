# [2745. 构造最长的新字符串 (Construct the Longest New String)](https://leetcode.cn/problems/construct-the-longest-new-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`脑筋急转弯`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-the-longest-new-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-the-longest-new-string/description/) | 源码：[JavaScript](./2745%20Construct%20the%20Longest%20New%20String.js) · [Go](./2745%20Construct%20the%20Longest%20New%20String.go) · [Rust](./2745%20Construct%20the%20Longest%20New%20String.rs)

## 题目描述

<p>给你三个整数&nbsp;<code>x</code>&nbsp;，<code>y</code>&nbsp;和&nbsp;<code>z</code>&nbsp;。</p>

<p>这三个整数表示你有&nbsp;<code>x</code>&nbsp;个&nbsp;<code>"AA"</code>&nbsp;字符串，<code>y</code>&nbsp;个&nbsp;<code>"BB"</code>&nbsp;字符串，和&nbsp;<code>z</code>&nbsp;个&nbsp;<code>"AB"</code>&nbsp;字符串。你需要选择这些字符串中的部分字符串（可以全部选择也可以一个都不选择），将它们按顺序连接得到一个新的字符串。新字符串不能包含子字符串&nbsp;<code>"AAA"</code>&nbsp;或者&nbsp;<code>"BBB"</code>&nbsp;。</p>

<p>请你返回 <em>新字符串的最大可能长度。</em></p>

<p><strong>子字符串</strong>&nbsp;是一个字符串中一段连续 <strong>非空</strong>&nbsp;的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>x = 2, y = 5, z = 1
<b>输出：</b>12
<strong>解释： </strong>我们可以按顺序连接 "BB" ，"AA" ，"BB" ，"AA" ，"BB" 和 "AB" ，得到新字符串 "BBAABBAABBAB" 。
字符串长度为 12 ，无法得到一个更长的符合题目要求的字符串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>x = 3, y = 2, z = 2
<b>输出：</b>14
<b>解释：</b>我们可以按顺序连接 "AB" ，"AB" ，"AA" ，"BB" ，"AA" ，"BB" 和 "AA" ，得到新字符串 "ABABAABBAABBAA" 。
字符串长度为 14 ，无法得到一个更长的符合题目要求的字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x, y, z &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 用 $x$ 个 $\textit{AA}$、 $y$ 个 $\textit{BB}$、 $z$ 个 $\textit{AB}$ 拼接，要求不出现 $\textit{AAA}$ 或 $\textit{BBB}$，求最长长度。搜索拼接顺序在数量达 $50$ 时状态偏多。
>
> $\textit{AB}$ 两端都安全，可任意穿插； $\textit{AA}$ 与 $\textit{BB}$ 必须交替。较多的那种至多比另一种多一个，否则会相邻冲突。按 $x$ 与 $y$ 的大小关系写成闭式即可。

我们观察发现，字符串 `'AA'` 之后只能跟 `'BB'`，而字符串 `'AB'` 可以放在字符串开头或结尾。因此：

- 如果 $x \lt y$，那么我们可以先交替放置 `'BBAABBAA..BB'`，一共放置 $x$ 个 `'AA'` 和 $x+1$ 个 `'BB'`，然后放置剩余的 $z$ 个 `'AB'`，总长度为 $(x \times 2 + z + 1) \times 2$；
- 如果 $x \gt y$，那么我们可以先交替放置 `'AABBAABB..AA'`，一共放置 $y$ 个 `'BB'` 和 $y+1$ 个 `'AA'`，然后放置剩余的 $z$ 个 `'AB'`，总长度为 $(y \times 2 + z + 1) \times 2$；
- 如果 $x = y$，我们只需要交替放置 `'AABB'`，一共放置 $x$ 个 `'AA'` 和 $y$ 个 `'BB'`，然后放置剩余的 $z$ 个 `'AB'`，总长度为 $(x + y + z) \times 2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> Concatenate $x$ copies of $\textit{AA}$, $y$ of $\textit{BB}$, and $z$ of $\textit{AB}$ without $\textit{AAA}$ or $\textit{BBB}$, and maximize the length. Searching the order is heavy when the counts reach $50$.
>
> $\textit{AB}$ is safe on both ends and can be placed freely; $\textit{AA}$ and $\textit{BB}$ must alternate. The larger of $x$ and $y$ can exceed the other by at most one. The three comparisons close into a constant-time formula.

We observe that the string 'AA' can only be followed by 'BB', and the string 'AB' can be placed at the beginning or end of the string. Therefore:

- If $x < y$, we can first alternately place 'BBAABBAA..BB', placing a total of $x$ 'AA' and $x+1$ 'BB', then place the remaining $z$ 'AB', with a total length of $(x \times 2 + z + 1) \times 2$;
- If $x > y$, we can first alternately place 'AABBAABB..AA', placing a total of $y$ 'BB' and $y+1$ 'AA', then place the remaining $z$ 'AB', with a total length of $(y \times 2 + z + 1) \times 2$;
- If $x = y$, we only need to alternately place 'AABB', placing a total of $x$ 'AA' and $y$ 'BB', then place the remaining $z$ 'AB', with a total length of $(x + y + z) \times 2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 AA, BB, AB 数量 x, y, z"]) --> A["AB 任意穿插，AA 与 BB 必须交替放置"]
    A --> B{"判断 x 与 y 的大小关系"}
    B -->|"x 小于 y"| Z1(["返回 (2x + z + 1) × 2"])
    B -->|"x 大于 y"| Z2(["返回 (2y + z + 1) × 2"])
    B -->|"x == y"| Z3(["返回 (x + y + z) × 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2745 Construct the Longest New String.js](./2745%20Construct%20the%20Longest%20New%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-the-longest-new-string/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
function longestString(x, y, z) {
    if (x < y) {
        return (x * 2 + z + 1) * 2;
    }
    if (x > y) {
        return (y * 2 + z + 1) * 2;
    }
    return (x + y + z) * 2;
}
```

### Go

> 源码：[2745 Construct the Longest New String.go](./2745%20Construct%20the%20Longest%20New%20String.go)

```go
// @desc see:https://leetcode.com/problems/construct-the-longest-new-string/description/

func longestString(x int, y int, z int) int {
	if x < y {
		return (x*2 + z + 1) * 2
	}
	if x > y {
		return (y*2 + z + 1) * 2
	}
	return (x + y + z) * 2
}
```

### Rust

> 源码：[2745 Construct the Longest New String.rs](./2745%20Construct%20the%20Longest%20New%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-the-longest-new-string/description/

use std::cmp::Ordering;

impl Solution {
    pub fn longest_string(x: i32, y: i32, z: i32) -> i32 {
        let x = x.cast_unsigned();
        let y = y.cast_unsigned();
        let z = z.cast_unsigned();

        let k = match x.cmp(&y) {
            Ordering::Less => x * 4 + 2,
            Ordering::Equal => x * 4,
            Ordering::Greater => y * 4 + 2,
        };

        (k + z * 2).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2745](https://leetcode.cn/problems/construct-the-longest-new-string/description/) · [LeetCode #2745](https://leetcode.com/problems/construct-the-longest-new-string/description/)。
