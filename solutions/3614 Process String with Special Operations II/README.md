# [3614. 用特殊操作处理字符串 II (Process String with Special Operations II)](https://leetcode.cn/problems/process-string-with-special-operations-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/process-string-with-special-operations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/process-string-with-special-operations-ii/description/) | 源码：[JavaScript](./3614%20Process%20String%20with%20Special%20Operations%20II.js) · [Go](./3614%20Process%20String%20with%20Special%20Operations%20II.go) · [Rust](./3614%20Process%20String%20with%20Special%20Operations%20II.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，由小写英文字母和特殊字符：<code>'*'</code>、<code>'#'</code> 和 <code>'%'</code> 组成。</p>

<p>同时给你一个整数 <code>k</code>。</p>

<p>请根据以下规则从左到右处理 <code>s</code>&nbsp;中每个字符，构造一个新的字符串 <code>result</code>：</p>

<ul>
	<li>如果字符是&nbsp;<strong>小写</strong> 英文字母，则将其添加到 <code>result</code> 中。</li>
	<li>字符 <code>'*'</code> 会&nbsp;<strong>删除</strong> <code>result</code> 中的最后一个字符（如果存在）。</li>
	<li>字符 <code>'#'</code> 会&nbsp;<strong>复制&nbsp;</strong>当前的 <code>result</code> 并<strong>追加</strong>到其自身后面。</li>
	<li>字符 <code>'%'</code> 会&nbsp;<strong>反转&nbsp;</strong>当前的 <code>result</code>。</li>
</ul>

<p>返回最终字符串 <code>result</code> 中第 <code>k</code>&nbsp;个字符（下标从 0 开始）。如果 <code>k</code> 超出 <code>result</code> 的下标索引范围，则返回 <code>'.'</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "a#b%*", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">"a"</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>s[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">当前 <code>result</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>'a'</code></td>
			<td style="border: 1px solid black;">添加 <code>'a'</code></td>
			<td style="border: 1px solid black;"><code>"a"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>'#'</code></td>
			<td style="border: 1px solid black;">复制 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"aa"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>'b'</code></td>
			<td style="border: 1px solid black;">添加 <code>'b'</code></td>
			<td style="border: 1px solid black;"><code>"aab"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>'%'</code></td>
			<td style="border: 1px solid black;">反转 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"baa"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;"><code>'*'</code></td>
			<td style="border: 1px solid black;">删除最后一个字符</td>
			<td style="border: 1px solid black;"><code>"ba"</code></td>
		</tr>
	</tbody>
</table>

<p>最终的 <code>result</code> 是 <code>"ba"</code>。下标为 <code>k = 1</code> 的字符是 <code>'a'</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "cd%#*#", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">"d"</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>s[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">当前 <code>result</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>'c'</code></td>
			<td style="border: 1px solid black;">添加 <code>'c'</code></td>
			<td style="border: 1px solid black;"><code>"c"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>'d'</code></td>
			<td style="border: 1px solid black;">添加 <code>'d'</code></td>
			<td style="border: 1px solid black;"><code>"cd"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>'%'</code></td>
			<td style="border: 1px solid black;">反转 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"dc"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>'#'</code></td>
			<td style="border: 1px solid black;">复制 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"dcdc"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;"><code>'*'</code></td>
			<td style="border: 1px solid black;">删除最后一个字符</td>
			<td style="border: 1px solid black;"><code>"dcd"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;"><code>'#'</code></td>
			<td style="border: 1px solid black;">复制 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"dcddcd"</code></td>
		</tr>
	</tbody>
</table>

<p>最终的 <code>result</code> 是 <code>"dcddcd"</code>。下标为 <code>k = 3</code> 的字符是 <code>'d'</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "z*#", k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">"."</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>s[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">当前 <code>result</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>'z'</code></td>
			<td style="border: 1px solid black;">添加 <code>'z'</code></td>
			<td style="border: 1px solid black;"><code>"z"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>'*'</code></td>
			<td style="border: 1px solid black;">删除最后一个字符</td>
			<td style="border: 1px solid black;"><code>""</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>'#'</code></td>
			<td style="border: 1px solid black;">复制字符串</td>
			<td style="border: 1px solid black;"><code>""</code></td>
		</tr>
	</tbody>
</table>

<p>最终的 <code>result</code> 是 <code>""</code>。由于下标&nbsp;<code>k = 0</code> 越界，输出为 <code>'.'</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 只包含小写英文字母和特殊字符 <code>'*'</code>、<code>'#'</code> 和 <code>'%'</code>。</li>
	<li><code>0 &lt;= k &lt;= 10<sup>15</sup></code></li>
	<li>处理 <code>s</code> 后得到的 <code>result</code> 的长度不超过 <code>10<sup>15</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：倒推

> **思考**
>
> 与上一题不同，这里只需结果串的第 $k$ 个字符，而 `#` 会使长度倍增，物化整串不可行。
>
> 先正演一遍只维护长度 $m$：字母加一，`*` 减一（下界 $0$），`#` 左移一位。若 $k\ge m$ 则越界，返回 `'.'`。
>
> 再倒序把 $k$ 映射回源字符。遇到 `#` 时长度减半，若 $k$ 落在后半段则减掉前半长度；`%` 将 $k$ 对称到 $m-1-k$；字母使长度减一，当 $k$ 恰好等于新的 $m$ 时即找到该字符。

我们首先计算出处理过的结果字符串 $\textit{result}$ 的长度 $m$，如果 $k \geq m$，说明 $k$ 超出了结果字符串的下标，返回 '.'。

否则，我们倒序遍历字符串 $s$，分情况讨论：

1. 如果 $s[i]$ 是 '\*'，我们将 $m$ 增加 $1$。
1. 如果 $s[i]$ 是 '#'，我们将 $m$ 除以 $2$，此时如果 $k \geq m$，我们应该将 $k$ 减去 $m$。
1. 如果 $s[i]$ 是 '%'，我们将 $k$ 置为 $m - 1 - k$。
1. 否则，说明 $s[i]$ 是字母，我们将 $m$ 减去 $1$，如果 $k = m$，此时我们就找到了第 $k$ 个字符，返回 $s[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Reverse Tracking

> **Thinking**
>
> Unlike the previous problem, only index $k$ of the result is required, and `#` doubles the length, so materializing the string is impossible.
>
> A forward pass tracks only the length $m$: letters add one, `*` subtracts one with a floor of $0$, and `#` shifts left. If $k\ge m$, return `'.'`.
>
> A reverse pass maps $k$ back to a source letter. On `#`, halve $m$ and subtract the first half when $k$ lands in the second; `%` sends $k$ to $m-1-k$; a letter decrements $m$, and $k=m$ after that decrement is the character we want.

We first calculate the length $m$ of the processed result string $\textit{result}$. If $k \geq m$, it indicates that $k$ exceeds the valid indices of the result string, so we return '.'.

Otherwise, we traverse the string $s$ in reverse order and handle each character based on the following cases:

1. If $s[i]$ is '\*', we increase $m$ by $1$.
2. If $s[i]$ is '#', we divide $m$ by $2$. At this point, if $k \geq m$, we subtract $m$ from $k$.
3. If $s[i]$ is '%', we update $k$ to $m - 1 - k$.
4. Otherwise, $s[i]$ is a letter. We decrease $m$ by $1$. If $k = m$, it means we have found the $k$-th character, so we return $s[i]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入指令串 s 与下标 k"]) --> A["正序扫描统计最终长度 m"]
    A --> B{"k ≥ m?"}
    B -->|"是"| Z(["下标越界 返回点号"])
    B -->|"否"| C["倒序遍历 s 将下标 k 逆映射回源位置"]
    C --> D{"当前指令类型?"}
    D -->|"井号"| E["长度减半并令 k %= m"]
    D -->|"百分号"| F["对称翻转 k = m - 1 - k"]
    D -->|"字母"| G["长度减一 若 k == m 则返回该字符"]
    E --> C
    F --> C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3614 Process String with Special Operations II.js](./3614%20Process%20String%20with%20Special%20Operations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/process-string-with-special-operations-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {character}
 */
function processStr(s, k) {
    let m = 0n;
    for(let i = 0; i < s.length; i++){
        const c = s[i];
        if (c === '*') {
            const sub = m - 1n;
            m = sub > 0n ? sub : 0n;
        } else if (c === '#') {
            m <<= 1n;
        } else if (c !== '%') {
            m += 1n;
        }
    }
    if (BigInt(k) >= m) {
        return '.';
    }
    let bigK = BigInt(k);
    for(let i = s.length - 1;; i--){
        const c = s[i];
        if (c === '*') {
            m += 1n;
        } else if (c === '#') {
            m /= 2n;
            if (bigK >= m) {
                bigK -= m;
            }
        } else if (c === '%') {
            bigK = m - 1n - bigK;
        } else {
            m -= 1n;
            if (bigK === m) {
                return c;
            }
        }
    }
}
```

### Go

> 源码：[3614 Process String with Special Operations II.go](./3614%20Process%20String%20with%20Special%20Operations%20II.go)

```go
// @desc see:https://leetcode.com/problems/process-string-with-special-operations-ii/description/

func processStr(s string, k int64) byte {
	var m int64 = 0
	for i := 0; i < len(s); i++ {
		c := s[i]
		if c == '*' {
			if m-1 > 0 {
				m = m - 1
			} else {
				m = 0
			}
		} else if c == '#' {
			m <<= 1
		} else if c != '%' {
			m += 1
		}
	}
	if k >= m {
		return '.'
	}
	for i := len(s) - 1; ; i-- {
		c := s[i]
		if c == '*' {
			m += 1
		} else if c == '#' {
			m /= 2
			if k >= m {
				k -= m
			}
		} else if c == '%' {
			k = m - 1 - k
		} else {
			m -= 1
			if k == m {
				return c
			}
		}
	}
}
```

### Rust

> 源码：[3614 Process String with Special Operations II.rs](./3614%20Process%20String%20with%20Special%20Operations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/process-string-with-special-operations-ii/description/

impl Solution {
    pub fn process_str(s: String, mut k: i64) -> char {
        let bytes = s.as_bytes();
        let mut m: i64 = 0;
        for &c in bytes {
            match c {
                b'*' => m = (m - 1).max(0),
                b'#' => m <<= 1,
                b'%' => {}
                _ => m += 1,
            }
        }
        if k >= m {
            return '.';
        }
        for &c in bytes.iter().rev() {
            match c {
                b'*' => m += 1,
                b'#' => {
                    m /= 2;
                    if k >= m {
                        k -= m;
                    }
                }
                b'%' => k = m - 1 - k,
                _ => {
                    m -= 1;
                    if k == m {
                        return c as char;
                    }
                }
            }
        }
        '.'
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3614](https://leetcode.cn/problems/process-string-with-special-operations-ii/description/) · [LeetCode #3614](https://leetcode.com/problems/process-string-with-special-operations-ii/description/)。
