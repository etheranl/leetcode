# [1247. 交换字符使得字符串相同 (Minimum Swaps to Make Strings Equal)](https://leetcode.cn/problems/minimum-swaps-to-make-strings-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-make-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/description/) | 源码：[JavaScript](./1247%20Minimum%20Swaps%20to%20Make%20Strings%20Equal.js) · [Go](./1247%20Minimum%20Swaps%20to%20Make%20Strings%20Equal.go) · [Rust](./1247%20Minimum%20Swaps%20to%20Make%20Strings%20Equal.rs)

## 题目描述

<p>有两个长度相同的字符串&nbsp;<code>s1</code> 和&nbsp;<code>s2</code>，且它们其中&nbsp;<strong>只含有</strong>&nbsp;字符&nbsp;<code>"x"</code> 和&nbsp;<code>"y"</code>，你需要通过「交换字符」的方式使这两个字符串相同。</p>

<p>每次「交换字符」的时候，你都可以在两个字符串中各选一个字符进行交换。</p>

<p>交换只能发生在两个不同的字符串之间，绝对不能发生在同一个字符串内部。也就是说，我们可以交换&nbsp;<code>s1[i]</code> 和&nbsp;<code>s2[j]</code>，但不能交换&nbsp;<code>s1[i]</code> 和&nbsp;<code>s1[j]</code>。</p>

<p>最后，请你返回使 <code>s1</code> 和 <code>s2</code> 相同的最小交换次数，如果没有方法能够使得这两个字符串相同，则返回&nbsp;<code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "xx", s2 = "yy"
<strong>输出：</strong>1
<strong>解释：
</strong>交换 s1[0] 和 s2[1]，得到 s1 = "yx"，s2 = "yx"。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "xy", s2 = "yx"
<strong>输出：</strong>2
<strong>解释：
</strong>交换 s1[0] 和 s2[0]，得到 s1 = "yy"，s2 = "xx" 。
交换 s1[0] 和 s2[1]，得到 s1 = "xy"，s2 = "xy" 。
注意，你不能交换 s1[0] 和 s1[1] 使得 s1 变成 "yx"，因为我们只能交换属于两个不同字符串的字符。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s1 = "xx", s2 = "xy"
<strong>输出：</strong>-1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 1000</code></li>
	<li><code>s1.length == s2.length</code></li>
	<li><code>s1, s2</code>&nbsp;只包含&nbsp;<code>'x'</code>&nbsp;或&nbsp;<code>'y'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 对应位置相同则无需交换。错位只有 $xy$ 与 $yx$ 两种。两次同类错位一次交换即可对调；一奇一偶的一对需要两次交换；总数为奇数则无解。
>
> 统计两类个数，奇偶性不合法返回 $-1$，否则答案为各自折半再加上至多一对跨类交换。贪心配对不依赖具体位置。

根据题目描述，两个字符串 $s_1$ 和 $s_2$ 都只包含字符 $x$ 和 $y$，且长度相同，因此可以将 $s_1$ 和 $s_2$ 中的字符一一对应起来，即 $s_1[i]$ 和 $s_2[i]$。

如果 $s_1[i] = s_2[i]$，则不需要交换，直接跳过即可。如果 $s_1[i] \neq s_2[i]$，则需要交换，我们统计 $s_1[i]$ 和 $s_2[i]$ 的组合情况，即 $s_1[i] = x$ 且 $s_2[i] = y$ 的情况，记为 $xy$，对于 $s_1[i] = y$ 且 $s_2[i] = x$ 的情况，记为 $yx$。

如果 $xy + yx$ 为奇数，则无法完成交换，返回 $-1$。如果 $xy + yx$ 为偶数，则需要交换的次数为 $\left \lfloor \frac{x}{2} \right \rfloor$ + $\left \lfloor \frac{y}{2} \right \rfloor$ + $xy \bmod{2}$ + $yx \bmod{2}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s_1$ 和 $s_2$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Matching positions need no swap. Mismatches are only $xy$ and $yx$. Two mismatches of the same kind swap in one move; one of each kind needs two; an odd total is impossible.
>
> We count both kinds, reject an odd sum, and otherwise take each count halved plus at most one cross-type pair. The pairing does not depend on positions.

According to the problem description, both strings $s_1$ and $s_2$ contain only the characters $x$ and $y$, and they have the same length. Therefore, we can match the characters in $s_1$ and $s_2$ one by one, i.e., $s_1[i]$ and $s_2[i]$.

If $s_1[i] = s_2[i]$, no swap is needed, and we can skip to the next character. If $s_1[i] \neq s_2[i]$, a swap is needed. We count the combinations of $s_1[i]$ and $s_2[i]$: if $s_1[i] = x$ and $s_2[i] = y$, we denote it as $xy$; if $s_1[i] = y$ and $s_2[i] = x$, we denote it as $yx$.

If $xy + yx$ is odd, it is impossible to complete the swaps, and we return $-1$. If $xy + yx$ is even, the number of swaps needed is $\left \lfloor \frac{xy}{2} \right \rfloor + \left \lfloor \frac{yx}{2} \right \rfloor + xy \bmod{2} + yx \bmod{2}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the strings $s_1$ and $s_2$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 s1 与 s2"]) --> A["遍历统计错位对数 xy 与 yx"]
    A --> B{"xy + yx 为奇数?"}
    B -->|"是"| C(["无法配平，返回 -1"])
    B -->|"否"| D["同类两两配对需 1 次，跨类一对需 2 次"]
    D --> Z(["返回 floor(xy/2) + floor(yx/2) + 2*(xy%2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1247 Minimum Swaps to Make Strings Equal.js](./1247%20Minimum%20Swaps%20to%20Make%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minimumSwap = function (s1, s2) {
    let xy = 0,
        yx = 0;
    for (let i = 0; i < s1.length; ++i) {
        const a = s1[i],
            b = s2[i];
        if (a < b) {
            ++xy;
        }
        if (a > b) {
            ++yx;
        }
    }
    if ((xy + yx) % 2 === 1) {
        return -1;
    }
    return Math.floor(xy / 2) + Math.floor(yx / 2) + (xy % 2) + (yx % 2);
};
```

### Go

> 源码：[1247 Minimum Swaps to Make Strings Equal.go](./1247%20Minimum%20Swaps%20to%20Make%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/description/

func minimumSwap(s1 string, s2 string) int {
	xy, yx := 0, 0
	for i := range s1 {
		if s1[i] < s2[i] {
			xy++
		}
		if s1[i] > s2[i] {
			yx++
		}
	}
	if (xy+yx)%2 == 1 {
		return -1
	}
	return xy/2 + yx/2 + xy%2 + yx%2
}
```

### Rust

> 源码：[1247 Minimum Swaps to Make Strings Equal.rs](./1247%20Minimum%20Swaps%20to%20Make%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/description/

impl Solution {
    pub fn minimum_swap(s1: String, s2: String) -> i32 {
        let mut result = 0;
        let mut xy = false;
        let mut yx = false;

        for (left, right) in s1.bytes().zip(s2.bytes()) {
            match (left == b'x', right == b'x') {
                (false, false) | (true, true) => {}
                (false, true) => {
                    result += i32::from(yx);
                    yx = !yx;
                }
                (true, false) => {
                    result += i32::from(xy);
                    xy = !xy;
                }
            }
        }

        match (xy, yx) {
            (false, false) => result,
            (false, true) | (true, false) => -1,
            (true, true) => result + 2,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1247](https://leetcode.cn/problems/minimum-swaps-to-make-strings-equal/description/) · [LeetCode #1247](https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/description/)。
