# [709. 转换成小写字母 (To Lower Case)](https://leetcode.cn/problems/to-lower-case/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/to-lower-case/description/) · [LeetCode 英文题面](https://leetcode.com/problems/to-lower-case/description/) | 源码：[JavaScript](./709%20To%20Lower%20Case.js) · [Go](./709%20To%20Lower%20Case.go) · [Rust](./709%20To%20Lower%20Case.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，将该字符串中的大写字母转换成相同的小写字母，返回新的字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "Hello"
<strong>输出：</strong>"hello"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "here"
<strong>输出：</strong>"here"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "LOVELY"
<strong>输出：</strong>"lovely"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 100</code></li>
	<li><code>s</code> 由 ASCII 字符集中的可打印字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 将字符串中的大写字母改为小写，长度不超过 $100$。直接调用库函数即可，也可以按 ASCII 自行转换。
>
> 大写与对应小写恰好相差 $32$，在二进制上等价于把第 $5$ 位置 $1$。对大写字母做按位或 $32$ 便得到小写，其余字符保持不变。
>
> 遍历每个字符，若为大写则 $\textit{ord}(c)\,|\,32$，再拼回字符串。时间 $O(n)$。

我们可以遍历字符串，对于每个大写字母，将其转换为小写字母。最后返回转换后的字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Convert uppercase letters to lowercase; $n \le 100$. A library call works, and so does an ASCII walk.
>
> Each uppercase letter is $32$ below its lowercase counterpart, i.e. bit $5$ of the code point. Bitwise-or with $32$ lowercases it; other characters stay unchanged.
>
> Map every character: if it is uppercase, emit $\textit{ord}(c)\,|\,32$. Time $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["遍历每个字符 c"]
    A --> B{"c 为大写字母 A 到 Z?"}
    B -->|"是"| C["按位或 32 转为小写字母"]
    B -->|"否"| D["保持字符 c 不变"]
    C --> E["拼接字符并继续下一位"]
    D --> E
    E --> Z(["遍历结束返回结果串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[709 To Lower Case.js](./709%20To%20Lower%20Case.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/to-lower-case/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function toLowerCase(s) {
    return s.toLowerCase();
}
```

### Go

> 源码：[709 To Lower Case.go](./709%20To%20Lower%20Case.go)

```go
// @desc see:https://leetcode.com/problems/to-lower-case/description/

func toLowerCase(s string) string {
	cs := []byte(s)
	for i, c := range cs {
		if c >= 'A' && c <= 'Z' {
			cs[i] |= 32
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[709 To Lower Case.rs](./709%20To%20Lower%20Case.rs)

```rust
// @desc see:https://leetcode.com/problems/to-lower-case/description/

impl Solution {
    pub fn to_lower_case(s: String) -> String {
        s.to_ascii_lowercase()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #709](https://leetcode.cn/problems/to-lower-case/description/) · [LeetCode #709](https://leetcode.com/problems/to-lower-case/description/)。
