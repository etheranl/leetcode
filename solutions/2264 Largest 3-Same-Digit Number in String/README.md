# [2264. 字符串中最大的 3 位相同数字 (Largest 3-Same-Digit Number in String)](https://leetcode.cn/problems/largest-3-same-digit-number-in-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-3-same-digit-number-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-3-same-digit-number-in-string/description/) | 源码：[JavaScript](./2264%20Largest%203-Same-Digit%20Number%20in%20String.js) · [Go](./2264%20Largest%203-Same-Digit%20Number%20in%20String.go) · [Rust](./2264%20Largest%203-Same-Digit%20Number%20in%20String.rs)

## 题目描述

<p>给你一个字符串 <code>num</code> ，表示一个大整数。如果一个整数满足下述所有条件，则认为该整数是一个 <strong>优质整数</strong> ：</p>

<ul>
	<li>该整数是 <code>num</code> 的一个长度为 <code>3</code> 的 <strong>子字符串</strong> 。</li>
	<li>该整数由唯一一个数字重复 <code>3</code> 次组成。</li>
</ul>

<p>以字符串形式返回 <strong>最大的优质整数</strong> 。如果不存在满足要求的整数，则返回一个空字符串 <code>""</code> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子字符串</strong> 是字符串中的一个连续字符序列。</li>
	<li><code>num</code> 或优质整数中可能存在 <strong>前导零</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = "6<em><strong>777</strong></em>133339"
<strong>输出：</strong>"777"
<strong>解释：</strong>num 中存在两个优质整数："777" 和 "333" 。
"777" 是最大的那个，所以返回 "777" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = "23<em><strong>000</strong></em>19"
<strong>输出：</strong>"000"
<strong>解释：</strong>"000" 是唯一一个优质整数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = "42352338"
<strong>输出：</strong>""
<strong>解释：</strong>不存在长度为 3 且仅由一个唯一数字组成的整数。因此，不存在优质整数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= num.length &lt;= 1000</code></li>
	<li><code>num</code> 仅由数字（<code>0</code> - <code>9</code>）组成</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 要找 $\textit{num}$ 中出现过的最大「三位相同」子串。长度 $10^3$，从大到小检查 $999,\ldots,000$ 是否为子串即可，命中即最大。
>
> 对 $i$ 从 $9$ 到 $0$，判断 $\texttt{str}(i)*3$ 是否在 $\textit{num}$ 中。都没有则返回空串。

我们可以从大到小枚举每个数字 $i$，其中 $0 \le i \le 9$，然后判断连续的三个 $i$ 构成的字符串 $s$ 是否是 $\textit{num}$ 的子串，若是，直接返回 $s$ 即可。

若枚举完所有的 $i$ 都没有找到满足条件的字符串，则返回空字符串。

时间复杂度 $O(10n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We want the largest three-equal-digit substring of $\textit{num}$. The length is $10^3$, so testing $999,\ldots,000$ from large to small finds the maximum as soon as one occurs.
>
> For $i$ from $9$ down to $0$, check whether $\texttt{str}(i)*3$ is a substring; otherwise return empty.

We can enumerate each digit $i$ from large to small, where $0 \le i \le 9$, and then check whether the string $s$ consisting of three consecutive $i$ is a substring of $\textit{num}$. If it is, we directly return $s$.

If we have enumerated all the possible values of $i$ and still haven't found a substring that satisfies the condition, we return an empty string.

The time complexity is $O(10n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["从 i = 9 到 0 倒序枚举数字"]
    A --> B["构造三位重复子串 s = str(i)×3"]
    B --> C{"num 中包含子串 s?"}
    C -->|"是"| Z1(["立即返回最大三位串 s"])
    C -->|"否"| A
    A -->|"枚举完未命中"| Z2(["返回空字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2264 Largest 3-Same-Digit Number in String.js](./2264%20Largest%203-Same-Digit%20Number%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-3-same-digit-number-in-string/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
function largestGoodInteger(num) {
    for(let i = 9; i >= 0; i--){
        const s = String(i).repeat(3);
        if (num.includes(s)) {
            return s;
        }
    }
    return '';
}
```

### Go

> 源码：[2264 Largest 3-Same-Digit Number in String.go](./2264%20Largest%203-Same-Digit%20Number%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/largest-3-same-digit-number-in-string/description/

func largestGoodInteger(num string) string {
	for c := '9'; c >= '0'; c-- {
		if s := strings.Repeat(string(c), 3); strings.Contains(num, s) {
			return s
		}
	}
	return ""
}
```

### Rust

> 源码：[2264 Largest 3-Same-Digit Number in String.rs](./2264%20Largest%203-Same-Digit%20Number%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-3-same-digit-number-in-string/description/

impl Solution {
    fn helper(mut iter: impl Iterator<Item = u8>) -> u8 {
        let mut current = 0;
        let mut max = 0;

        loop {
            loop {
                if let Some(c) = iter.next() {
                    if c == current {
                        break;
                    }

                    current = c;
                } else {
                    return max;
                }
            }

            loop {
                if let Some(c) = iter.next() {
                    if c == current {
                        max = max.max(c);
                    } else {
                        current = c;

                        break;
                    }
                } else {
                    return max;
                }
            }
        }
    }

    pub fn largest_good_integer(num: String) -> String {
        let best = Self::helper(num.bytes());
        let mut result = num;

        result.clear();

        if best != 0 {
            result.extend([char::from(best), char::from(best), char::from(best)]);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2264](https://leetcode.cn/problems/largest-3-same-digit-number-in-string/description/) · [LeetCode #2264](https://leetcode.com/problems/largest-3-same-digit-number-in-string/description/)。
