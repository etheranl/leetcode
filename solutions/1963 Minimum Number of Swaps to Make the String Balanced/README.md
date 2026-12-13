# [1963. 使字符串平衡的最小交换次数 (Minimum Number of Swaps to Make the String Balanced)](https://leetcode.cn/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`双指针`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/) | 源码：[JavaScript](./1963%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20String%20Balanced.js) · [Go](./1963%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20String%20Balanced.go) · [Rust](./1963%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20String%20Balanced.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，<strong>下标从 0 开始</strong> ，且长度为偶数 <code>n</code> 。字符串 <strong>恰好</strong> 由 <code>n / 2</code> 个开括号 <code>'['</code> 和 <code>n / 2</code> 个闭括号 <code>']'</code> 组成。</p>

<p>只有能满足下述所有条件的字符串才能称为 <strong>平衡字符串</strong> ：</p>

<ul>
	<li>字符串是一个空字符串，或者</li>
	<li>字符串可以记作 <code>AB</code> ，其中 <code>A</code> 和 <code>B</code> 都是 <strong>平衡字符串</strong> ，或者</li>
	<li>字符串可以写成 <code>[C]</code> ，其中 <code>C</code> 是一个 <strong>平衡字符串</strong> 。</li>
</ul>

<p>你可以交换 <strong>任意</strong> 两个下标所对应的括号 <strong>任意</strong> 次数。</p>

<p>返回使<em> </em><code>s</code> 变成 <strong>平衡字符串</strong> 所需要的 <strong>最小</strong> 交换次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "][]["
<strong>输出：</strong>1
<strong>解释：</strong>交换下标 0 和下标 3 对应的括号，可以使字符串变成平衡字符串。
最终字符串变成 "[[]]" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "]]][[["
<strong>输出：</strong>2
<strong>解释：</strong>执行下述操作可以使字符串变成平衡字符串：
- 交换下标 0 和下标 4 对应的括号，s = "[]][][" 。
- 交换下标 1 和下标 5 对应的括号，s = "[[][]]" 。
最终字符串变成 "[[][]]" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "[]"
<strong>输出：</strong>0
<strong>解释：</strong>这个字符串已经是平衡字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>6</sup></code></li>
	<li><code>n</code> 为偶数</li>
	<li><code>s[i]</code> 为<code>'['</code> 或 <code>']'</code></li>
	<li>开括号 <code>'['</code> 的数目为 <code>n / 2</code> ，闭括号 <code>']'</code> 的数目也是 <code>n / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 括号可任意交换，不必邻接。扫描匹配后，剩余形态必为若干 `]` 后接若干 `[`。
>
> 未匹配左括号个数为 $x$ 时，每次交换两端可消掉两个，故次数为 $\lfloor(x+1)/2\rfloor$。一遍计数即可。

我们用一个变量 $x$ 记录当前未匹配的左括号的数量，遍历字符串 $s$，对于每个字符 $c$：

- 如果 $c$ 是左括号，那么 $x$ 加一；
- 如果 $c$ 是右括号，那么我们需要判断 $x$ 是否大于零，如果大于零，那么将当前右括号与左侧最近的一个未匹配的左括号匹配，即 $x$ 减一。

遍历结束后，得到的一定是形如 `"]]]...[[[..."`的字符串，我们再贪心地每次将两端的括号交换，这样一次可以消去 $2$ 个不匹配的左括号。因此，一共需要交换的次数为 $\left\lfloor \frac{x + 1}{2} \right\rfloor$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Any two brackets may be swapped. After matching, the leftover is some `]`s followed by `[`s.
>
> If $x$ left brackets remain unmatched, each swap of the two ends removes two of them, so $\lfloor(x+1)/2\rfloor$ swaps suffice. One counter computes $x$.

We use a variable $x$ to record the current number of unmatched left brackets. We traverse the string $s$, for each character $c$:

- If $c$ is a left bracket, then we increment $x$ by one;
- If $c$ is a right bracket, then we need to check whether $x$ is greater than zero. If it is, we match the current right bracket with the nearest unmatched left bracket on the left, i.e., decrement $x$ by one.

After the traversal, we will definitely get a string of the form `"]]]...[[[..."`. We then greedily swap the brackets at both ends each time, which can eliminate $2$ unmatched left brackets at a time. Therefore, the total number of swaps needed is $\left\lfloor \frac{x + 1}{2} \right\rfloor$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s"]) --> A["初始化未匹配左括号数 x = 0"]
    A --> B["逐个遍历字符 c"]
    B --> C{"c == '[' ?"}
    C -->|"是"| D["未匹配左括号 x 加 1"]
    C -->|"否"| E{"x 大于 0?"}
    E -->|"是"| F["抵消一对括号，x 减 1"]
    D --> B
    F --> B
    E -->|"否"| B
    B -->|"遍历结束"| Z(["返回 floor((x + 1) / 2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1963 Minimum Number of Swaps to Make the String Balanced.js](./1963%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20String%20Balanced.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minSwaps(s) {
    let x = 0;
    for (const c of s){
        if (c === '[') {
            ++x;
        } else if (x) {
            --x;
        }
    }
    return x + 1 >> 1;
}
```

### Go

> 源码：[1963 Minimum Number of Swaps to Make the String Balanced.go](./1963%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20String%20Balanced.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/

func minSwaps(s string) int {
	x := 0
	for _, c := range s {
		if c == '[' {
			x++
		} else if x > 0 {
			x--
		}
	}
	return (x + 1) / 2
}
```

### Rust

> 源码：[1963 Minimum Number of Swaps to Make the String Balanced.rs](./1963%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20String%20Balanced.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/

impl Solution {
    pub fn min_swaps(s: String) -> i32 {
        let mut stack = 0_u32;

        for c in s.into_bytes() {
            stack = stack.wrapping_add(if c == b'[' {
                1
            } else if stack == 0 {
                0
            } else {
                u32::MAX
            });
        }

        stack.div_ceil(2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1963](https://leetcode.cn/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/) · [LeetCode #1963](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/)。
