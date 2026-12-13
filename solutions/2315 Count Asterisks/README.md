# [2315. 统计星号 (Count Asterisks)](https://leetcode.cn/problems/count-asterisks/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-asterisks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-asterisks/description/) | 源码：[JavaScript](./2315%20Count%20Asterisks.js) · [Go](./2315%20Count%20Asterisks.go) · [Rust](./2315%20Count%20Asterisks.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，每&nbsp;<strong>两个</strong>&nbsp;连续竖线&nbsp;<code>'|'</code>&nbsp;为 <strong>一对</strong>&nbsp;。换言之，第一个和第二个&nbsp;<code>'|'</code>&nbsp;为一对，第三个和第四个&nbsp;<code>'|'</code>&nbsp;为一对，以此类推。</p>

<p>请你返回 <strong>不在</strong> 竖线对之间，<code>s</code>&nbsp;中&nbsp;<code>'*'</code>&nbsp;的数目。</p>

<p><strong>注意</strong>，每个竖线&nbsp;<code>'|'</code>&nbsp;都会 <strong>恰好</strong>&nbsp;属于一个对。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "l|*e*et|c**o|*de|"
<b>输出：</b>2
<b>解释：</b>不在竖线对之间的字符加粗加斜体后，得到字符串："<strong><em>l</em></strong>|*e*et|<strong><em>c**o</em></strong>|*de|" 。
第一和第二条竖线 '|' 之间的字符不计入答案。
同时，第三条和第四条竖线 '|' 之间的字符也不计入答案。
不在竖线对之间总共有 2 个星号，所以我们返回 2 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "iamprogrammer"
<b>输出：</b>0
<b>解释：</b>在这个例子中，s 中没有星号。所以返回 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "yo|uar|e**|b|e***au|tifu|l"
<b>输出：</b>5
<b>解释：</b>需要考虑的字符加粗加斜体后："<strong><em>yo</em></strong>|uar|<strong><em>e**</em></strong>|b|<strong><em>e***au</em></strong>|tifu|<strong><em>l</em></strong>" 。不在竖线对之间总共有 5 个星号。所以我们返回 5 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母，竖线&nbsp;<code>'|'</code>&nbsp;和星号&nbsp;<code>'*'</code>&nbsp;。</li>
	<li><code>s</code>&nbsp;包含 <strong>偶数</strong>&nbsp;个竖线&nbsp;<code>'|'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 竖线成对出现，只需统计不在任何一对之间的星号。 $s$ 长度不超过 $1000$，一次扫描足够。
>
> 用开关 $ok$ 表示当前是否处于成对竖线之外。遇到 `|` 翻转开关，遇到 `*` 仅在开关打开时计数。无需真正切分字符串。

我们定义一个整型变量 $ok$，表示遇到 `*` 时是否能计数，初始时 $ok=1$，表示可以计数。

遍历字符串 $s$，如果遇到 `*`，则根据 $ok$ 的值决定是否计数，如果遇到 `|`，则 $ok$ 的值取反。

最后返回计数的结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Bars come in pairs; we count stars that lie outside every pair. $|s| \le 1000$, so one scan is enough.
>
> A flag $ok$ tells whether we are outside a pair. Toggle it on `|`, and count `*` only while it is on. There is no need to split the string.

We define an integer variable $ok$ to indicate whether we can count when encountering `*`. Initially, $ok=1$, meaning we can count.

Traverse the string $s$. If we encounter `*`, we decide whether to count based on the value of $ok$. If we encounter `|`, we toggle the value of $ok$.

Finally, return the count result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 ans = 0, 开关 ok = 1"]
    A --> B["顺序遍历字符 c"]
    B -->|"仍有字符"| C{"c 是竖线还是星号?"}
    C -->|"竖线"| D["ok 异或 1 翻转计数开关"]
    C -->|"星号"| E["ans 累加 ok"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回星号总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2315 Count Asterisks.js](./2315%20Count%20Asterisks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-asterisks/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countAsterisks(s) {
    let ans = 0;
    let ok = 1;
    for (const c of s){
        if (c === '*') {
            ans += ok;
        } else if (c === '|') {
            ok ^= 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[2315 Count Asterisks.go](./2315%20Count%20Asterisks.go)

```go
// @desc see:https://leetcode.com/problems/count-asterisks/description/

func countAsterisks(s string) (ans int) {
	ok := 1
	for _, c := range s {
		if c == '*' {
			ans += ok
		} else if c == '|' {
			ok ^= 1
		}
	}
	return
}
```

### Rust

> 源码：[2315 Count Asterisks.rs](./2315%20Count%20Asterisks.rs)

```rust
// @desc see:https://leetcode.com/problems/count-asterisks/description/

impl Solution {
    pub fn count_asterisks(s: String) -> i32 {
        let mut ans = 0;
        let mut ok = 1;
        for &c in s.as_bytes() {
            if c == b'*' {
                ans += ok;
            } else if c == b'|' {
                ok ^= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2315](https://leetcode.cn/problems/count-asterisks/description/) · [LeetCode #2315](https://leetcode.com/problems/count-asterisks/description/)。
