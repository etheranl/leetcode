# [2116. 判断一个括号字符串是否有效 (Check if a Parentheses String Can Be Valid)](https://leetcode.cn/problems/check-if-a-parentheses-string-can-be-valid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-a-parentheses-string-can-be-valid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/description/) | 源码：[JavaScript](./2116%20Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid.js) · [Go](./2116%20Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid.go) · [Rust](./2116%20Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid.rs)

## 题目描述

<p>一个括号字符串是只由&nbsp;<code>'('</code> 和&nbsp;<code>')'</code>&nbsp;组成的&nbsp;<strong>非空</strong>&nbsp;字符串。如果一个字符串满足下面 <b>任意</b>&nbsp;一个条件，那么它就是有效的：</p>

<ul>
	<li>字符串为&nbsp;<code>()</code>.</li>
	<li>它可以表示为 <code>AB</code><span style="">（</span><code>A</code>&nbsp;与&nbsp;<code>B</code>&nbsp;连接），其中<code>A</code> 和&nbsp;<code>B</code>&nbsp;都是有效括号字符串。</li>
	<li>它可以表示为&nbsp;<code>(A)</code>&nbsp;，其中&nbsp;<code>A</code>&nbsp;是一个有效括号字符串。</li>
</ul>

<p>给你一个括号字符串&nbsp;<code>s</code>&nbsp;和一个字符串&nbsp;<code>locked</code>&nbsp;，两者长度都为&nbsp;<code>n</code>&nbsp;。<code>locked</code>&nbsp;是一个二进制字符串，只包含&nbsp;<code>'0'</code>&nbsp;和&nbsp;<code>'1'</code>&nbsp;。对于&nbsp;<code>locked</code>&nbsp;中&nbsp;<strong>每一个</strong>&nbsp;下标&nbsp;<code>i</code> ：</p>

<ul>
	<li>如果&nbsp;<code>locked[i]</code>&nbsp;是&nbsp;<code>'1'</code>&nbsp;，你 <strong>不能</strong>&nbsp;改变&nbsp;<code>s[i]</code>&nbsp;。</li>
	<li>如果&nbsp;<code>locked[i]</code>&nbsp;是&nbsp;<code>'0'</code>&nbsp;，你&nbsp;<strong>可以</strong>&nbsp;将&nbsp;<code>s[i]</code>&nbsp;变为&nbsp;<code>'('</code>&nbsp;或者&nbsp;<code>')'</code>&nbsp;。</li>
</ul>

<p>如果你可以将 <code>s</code>&nbsp;变为有效括号字符串，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1.png" style="width: 311px; height: 101px;" /></p>

<pre>
<b>输入：</b>s = "))()))", locked = "010100"
<b>输出：</b>true
<b>解释：</b>locked[1] == '1' 和 locked[3] == '1' ，所以我们无法改变 s[1] 或者 s[3] 。
我们可以将 s[0] 和 s[4] 变为 '(' ，不改变 s[2] 和 s[5] ，使 s 变为有效字符串。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "()()", locked = "0000"
<b>输出：</b>true
<b>解释：</b>我们不需要做任何改变，因为 s 已经是有效字符串了。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = ")", locked = "0"
<b>输出：</b>false
<b>解释：</b>locked 允许改变 s[0] 。
但无论将 s[0] 变为 '(' 或者 ')' 都无法使 s 变为有效字符串。
</pre>

<p><strong class="example">示例 4：</strong></p>

<pre>
<b>输入：</b>s = "(((())(((())", locked = "111111010111"
<b>输出：</b>true
<b>解释：</b>locked 允许我们改变 s[6] 和 s[8]。
我们将 s[6] 和 s[8] 改为 ')' 使 s 变为有效字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s.length == locked.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'('</code>&nbsp;要么是&nbsp;<code>')'</code>&nbsp;。</li>
	<li><code>locked[i]</code> 要么是&nbsp;<code>'0'</code>&nbsp;要么是&nbsp;<code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 两次遍历

> **思考**
>
> 可变括号可改成任一方向，锁定括号则不能改。奇数长度无法两两匹配，直接判否。若枚举每个可变位置的方向，状态数为指数级，不可行。
>
> 从左向右看，每个前缀中「可当作左括号的位置」不得少于右括号；从右向左对称。锁定的左括号必须向右匹配，锁定的右括号必须向左匹配，可变位置在对应方向上均可充当匹配方。
>
> 为此先排除奇数长度，再做两次扫描：向右时将 `'('` 或未锁定位置计入余额，遇到锁定的 `')'` 则消耗；向左时角色对调。任一次余额不足即无效。

我们观察发现，奇数长度的字符串一定不是有效的括号字符串，因为无论怎么匹配，都会剩下一个括号。因此，如果字符串 $s$ 的长度是奇数，提前返回 $\textit{false}$。

接下来，我们进行两次遍历。

第一次从左到右，判断所有的 `'('` 括号是否可以被 `')'` 或者可变括号匹配，如果不可以，直接返回 $\textit{false}$。

第二次从右到左，判断所有的 `')'` 括号是否可以被 `'('` 或者可变括号匹配，如果不可以，直接返回 $\textit{false}$。

遍历结束，说明所有的括号都可以被匹配，字符串 $s$ 是有效的括号字符串，返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

相似题目：

- [678. 有效的括号字符串](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0678.Valid%20Parenthesis%20String/README.md)

## Solution Explanation (English)

### Solution 1: Greedy + Two Passes

> **Thinking**
>
> Unlocked brackets may face either way; locked ones may not. An odd-length string cannot pair, and enumerating assignments for unlocked positions is exponential.
>
> Every prefix must have at least as many positions that can act as `'('` as locked `')'` characters; the suffix view is symmetric. Locked `'('` must be matched to the right, locked `')'` to the left.
>
> We reject odd length, then scan twice: rightward, count `'('` or unlocked slots and spend them on locked `')'`; leftward, swap the roles. A negative balance in either pass fails.

We observe that a string of odd length cannot be a valid parentheses string because there will always be one unmatched parenthesis. Therefore, if the length of the string $s$ is odd, return $\textit{false}$ immediately.

Next, we perform two passes.

The first pass goes from left to right, checking if all `'('` parentheses can be matched by `')'` or changeable parentheses. If not, return $\textit{false}$.

The second pass goes from right to left, checking if all `')'` parentheses can be matched by `'('` or changeable parentheses. If not, return $\textit{false}$.

If both passes complete successfully, it means all parentheses can be matched, and the string $s$ is a valid parentheses string. Return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

Similar problems:

- [678. Valid Parenthesis String](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0678.Valid%20Parenthesis%20String/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s 与锁定串 locked"]) --> A{"s 长度为奇数?"}
    A -->|"是"| Z1(["直接返回 false"])
    A -->|"否"| B["从左向右扫: 左括号或未锁定位置 x++, 否则 x--"]
    B --> C{"正序途中出现 x 小于 0?"}
    C -->|"是"| Z1
    C -->|"否"| D["置 x=0 从右向左扫: 右括号或未锁定位置 x++, 否则 x--"]
    D --> E{"逆序途中出现 x 小于 0?"}
    E -->|"是"| Z1
    E -->|"否"| Z2(["两次遍历均合法, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2116 Check if a Parentheses String Can Be Valid.js](./2116%20Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/description/
 */

/**
 * @param {string} s
 * @param {string} locked
 * @return {boolean}
 */
function canBeValid(s, locked) {
    const n = s.length;
    if (n & 1) {
        return false;
    }
    let x = 0;
    for(let i = 0; i < n; ++i){
        if (s[i] === '(' || locked[i] === '0') {
            ++x;
        } else if (x > 0) {
            --x;
        } else {
            return false;
        }
    }
    x = 0;
    for(let i = n - 1; i >= 0; --i){
        if (s[i] === ')' || locked[i] === '0') {
            ++x;
        } else if (x > 0) {
            --x;
        } else {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[2116 Check if a Parentheses String Can Be Valid.go](./2116%20Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid.go)

```go
// @desc see:https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/description/

func canBeValid(s string, locked string) bool {
	n := len(s)
	if n%2 == 1 {
		return false
	}
	x := 0
	for i := range s {
		if s[i] == '(' || locked[i] == '0' {
			x++
		} else if x > 0 {
			x--
		} else {
			return false
		}
	}
	x = 0
	for i := n - 1; i >= 0; i-- {
		if s[i] == ')' || locked[i] == '0' {
			x++
		} else if x > 0 {
			x--
		} else {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2116 Check if a Parentheses String Can Be Valid.rs](./2116%20Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/description/

impl Solution {
    pub fn can_be_valid(s: String, locked: String) -> bool {
        s.len().is_multiple_of(2) && {
            let iter = s.bytes().zip(locked.bytes());

            // Forward.

            let mut budget = 0;
            let mut stack = 0;

            for (c, locked) in iter.clone() {
                if locked == b'0' {
                    budget += 1;
                } else if c == b'(' {
                    stack += 1;
                } else if stack == 0 {
                    if budget == 0 {
                        return false;
                    }

                    budget -= 1;
                } else {
                    stack -= 1;
                }
            }

            if budget < stack {
                return false;
            }

            // Backward.

            budget = 0;
            stack = 0;

            for (c, locked) in iter.rev() {
                if locked == b'0' {
                    budget += 1;
                } else if c == b'(' {
                    if stack == 0 {
                        if budget == 0 {
                            return false;
                        }

                        budget -= 1;
                    } else {
                        stack -= 1;
                    }
                } else {
                    stack += 1;
                }
            }

            stack <= budget
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2116](https://leetcode.cn/problems/check-if-a-parentheses-string-can-be-valid/description/) · [LeetCode #2116](https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/description/)。
