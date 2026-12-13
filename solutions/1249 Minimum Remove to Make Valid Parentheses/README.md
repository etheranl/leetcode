# [1249. 移除无效的括号 (Minimum Remove to Make Valid Parentheses)](https://leetcode.cn/problems/minimum-remove-to-make-valid-parentheses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-remove-to-make-valid-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/description/) | 源码：[JavaScript](./1249%20Minimum%20Remove%20to%20Make%20Valid%20Parentheses.js) · [Go](./1249%20Minimum%20Remove%20to%20Make%20Valid%20Parentheses.go) · [Rust](./1249%20Minimum%20Remove%20to%20Make%20Valid%20Parentheses.rs)

## 题目描述

<p>给你一个由 <code>'('</code>、<code>')'</code> 和小写字母组成的字符串 <code>s</code>。</p>

<p>你需要从字符串中删除最少数目的 <code>'('</code> 或者 <code>')'</code>&nbsp;（可以删除任意位置的括号)，使得剩下的「括号字符串」有效。</p>

<p>请返回任意一个合法字符串。</p>

<p>有效「括号字符串」应当符合以下&nbsp;<strong>任意一条&nbsp;</strong>要求：</p>

<ul>
	<li>空字符串或只包含小写字母的字符串</li>
	<li>可以被写作&nbsp;<code>AB</code>（<code>A</code>&nbsp;连接&nbsp;<code>B</code>）的字符串，其中&nbsp;<code>A</code>&nbsp;和&nbsp;<code>B</code>&nbsp;都是有效「括号字符串」</li>
	<li>可以被写作&nbsp;<code>(A)</code>&nbsp;的字符串，其中&nbsp;<code>A</code>&nbsp;是一个有效的「括号字符串」</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "lee(t(c)o)de)"
<strong>输出：</strong>"lee(t(c)o)de"
<strong>解释：</strong>"lee(t(co)de)" , "lee(t(c)ode)" 也是一个可行答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "a)b(c)d"
<strong>输出：</strong>"ab(c)d"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "))(("
<strong>输出：</strong>""
<strong>解释：</strong>空字符串也是有效的
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;可能是&nbsp;<code>'('</code>、<code>')'</code>&nbsp;或英文小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：两遍扫描

> **思考**
>
> 要删最少括号使剩余串合法， $n \le 10^5$。栈匹配可以标出所有非法括号，但也可以用计数器分向扫描：从左向右丢掉无法匹配的右括号，再从右向左丢掉多余左括号。
>
> 第一遍保证前缀中右括号从不超过左括号；第二遍对称处理左括号。两遍后剩余括号可一一匹配，字母原样保留。

我们先从左向右扫描，将多余的右括号删除，再从右向左扫描，将多余的左括号删除。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

相似题目：

- [678. 有效的括号字符串](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0678.Valid%20Parenthesis%20String/README.md)
- [2116. 判断一个括号字符串是否有效](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2116.Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid/README.md)

## Solution Explanation (English)

### Solution 1: Two Passes

> **Thinking**
>
> We delete the fewest parentheses to make the string valid, $n \le 10^5$. A stack can mark illegal brackets; a counter also works: left to right we drop unmatched $)$, then right to left we drop extra $($.
>
> The first pass keeps every prefix from having more rights than lefts; the second pass is symmetric for lefts. Remaining brackets match; letters stay.

First, we scan from left to right and remove the extra right parentheses. Then, we scan from right to left and remove the extra left parentheses.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

Similar problems:

- [678. Valid Parenthesis String](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0678.Valid%20Parenthesis%20String/README_EN.md)
- [2116. Check if a Parentheses String Can Be Valid](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2116.Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含括号字符串 s"]) --> A["从左向右扫描，统计可配对括号并跳过多余右括号"]
    A --> B["根据已匹配的右括号数量确定保留左括号上限"]
    B --> C["再次扫描，按上限保留左括号及合法右括号与字母"]
    C --> Z(["拼接输出合法括号字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1249 Minimum Remove to Make Valid Parentheses.js](./1249%20Minimum%20Remove%20to%20Make%20Valid%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function minRemoveToMakeValid(s) {
    let left = 0;
    let right = 0;
    for (const c of s){
        if (c === '(') {
            left++;
        } else if (c === ')') {
            if (right < left) {
                right++;
            }
        }
    }
    let hasLeft = 0;
    let res = '';
    for (const c of s){
        if (c === '(') {
            if (hasLeft < right) {
                hasLeft++;
                res += c;
            }
        } else if (c === ')') {
            if (hasLeft != 0 && right !== 0) {
                right--;
                hasLeft--;
                res += c;
            }
        } else {
            res += c;
        }
    }
    return res;
}
```

### Go

> 源码：[1249 Minimum Remove to Make Valid Parentheses.go](./1249%20Minimum%20Remove%20to%20Make%20Valid%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/description/

func minRemoveToMakeValid(s string) string {
	stk := []byte{}
	x := 0
	for i := range s {
		c := s[i]
		if c == ')' && x == 0 {
			continue
		}
		if c == '(' {
			x++
		} else if c == ')' {
			x--
		}
		stk = append(stk, c)
	}
	ans := []byte{}
	x = 0
	for i := len(stk) - 1; i >= 0; i-- {
		c := stk[i]
		if c == '(' && x == 0 {
			continue
		}
		if c == ')' {
			x++
		} else if c == '(' {
			x--
		}
		ans = append(ans, c)
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return string(ans)
}
```

### Rust

> 源码：[1249 Minimum Remove to Make Valid Parentheses.rs](./1249%20Minimum%20Remove%20to%20Make%20Valid%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/description/

impl Solution {
    pub fn min_remove_to_make_valid(s: String) -> String {
        let bs = s.as_bytes();
        let mut right = {
            let mut left = 0;
            let mut right = 0;
            for c in bs.iter() {
                match c {
                    &b'(' => {
                        left += 1;
                    }
                    &b')' if right < left => {
                        right += 1;
                    }
                    _ => {}
                }
            }
            right
        };
        let mut has_left = 0;
        let mut res = vec![];
        for c in bs.iter() {
            match c {
                &b'(' => {
                    if has_left < right {
                        has_left += 1;
                        res.push(*c);
                    }
                }
                &b')' => {
                    if has_left != 0 && right != 0 {
                        right -= 1;
                        has_left -= 1;
                        res.push(*c);
                    }
                }
                _ => {
                    res.push(*c);
                }
            }
        }
        String::from_utf8_lossy(&res).to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1249](https://leetcode.cn/problems/minimum-remove-to-make-valid-parentheses/description/) · [LeetCode #1249](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/description/)。
