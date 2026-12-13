# [3210. 找出加密后的字符串 (Find the Encrypted String)](https://leetcode.cn/problems/find-the-encrypted-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-encrypted-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-encrypted-string/description/) | 源码：[JavaScript](./3210%20Find%20the%20Encrypted%20String.js) · [Go](./3210%20Find%20the%20Encrypted%20String.go) · [Rust](./3210%20Find%20the%20Encrypted%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code>。请你使用以下算法加密字符串：</p>

<ul>
	<li>对于字符串 <code>s</code> 中的每个字符 <code>c</code>，用字符串中 <code>c</code> 后面的第 <code>k</code> 个字符替换 <code>c</code>（以循环方式）。</li>
</ul>

<p>返回加密后的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "dart", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">"tdar"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>i = 0</code>，<code>'d'</code> 后面的第 3 个字符是 <code>'t'</code>。</li>
	<li>对于 <code>i = 1</code>，<code>'a'</code> 后面的第 3 个字符是 <code>'d'</code>。</li>
	<li>对于 <code>i = 2</code>，<code>'r'</code> 后面的第 3 个字符是 <code>'a'</code>。</li>
	<li>对于 <code>i = 3</code>，<code>'t'</code> 后面的第 3 个字符是 <code>'r'</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aaa", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">"aaa"</span></p>

<p><strong>解释：</strong></p>

<p>由于所有字符都相同，加密后的字符串也将相同。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 100$，按定义把每位换成其后第 $k$ 个字符即可。 $k$ 可达 $10^4$，直接数 $k$ 步会重复绕圈，但循环移位只依赖 $k\bmod n$。
>
> 因此对每个下标 $i$ 取 $s[(i+k)\bmod n]$ 写入新串。一次线性构造，无需真正旋转 $k$ 轮。

我们可以使用模拟的方法，对字符串的第 $i$ 个字符，我们将其替换为字符串的第 $(i + k) \bmod n$ 个字符。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n\le 100$, so we can replace each character by the one $k$ steps ahead. $k$ may reach $10^4$, so stepping $k$ times would wrap many times, yet a cyclic shift depends only on $k\bmod n$.
>
> Write $s[(i+k)\bmod n]$ into a new string for every $i$. One linear pass builds the answer without rotating $k$ rounds.

We can use the simulation method. For the $i^{th}$ character of the string, we replace it with the character at position $(i + k) \bmod n$ of the string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与偏移量 k"]) --> A["初始化长 n 的字符数组 cs"]
    A --> B["从 i = 0 遍历至 n - 1"]
    B --> C["计算循环后移位置 (i + k) % n"]
    C --> D["赋值 cs[i] = s[(i + k) % n]"]
    D --> B
    B --> Z(["拼接 cs 为字符串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3210 Find the Encrypted String.js](./3210%20Find%20the%20Encrypted%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-encrypted-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function getEncryptedString(s, k) {
    const cs = [];
    const n = s.length;
    for(let i = 0; i < n; ++i){
        cs[i] = s[(i + k) % n];
    }
    return cs.join('');
}
```

### Go

> 源码：[3210 Find the Encrypted String.go](./3210%20Find%20the%20Encrypted%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-the-encrypted-string/description/

func getEncryptedString(s string, k int) string {
	cs := []byte(s)
	for i := range s {
		cs[i] = s[(i+k)%len(s)]
	}
	return string(cs)
}
```

### Rust

> 源码：[3210 Find the Encrypted String.rs](./3210%20Find%20the%20Encrypted%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-encrypted-string/description/

use std::num::NonZero;

impl Solution {
    pub fn get_encrypted_string(s: String, k: i32) -> String {
        let mut s = s;
        let k = k as usize;

        if let Some(n) = NonZero::new(s.len()).filter(|&n| k % n != 0) {
            let mut bytes = s.into_bytes();

            bytes.rotate_left(k % n);

            s = String::from_utf8(bytes).unwrap();
        }

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3210](https://leetcode.cn/problems/find-the-encrypted-string/description/) · [LeetCode #3210](https://leetcode.com/problems/find-the-encrypted-string/description/)。
