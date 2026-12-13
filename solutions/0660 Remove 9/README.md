# [660. 移除 9 (Remove 9) 🔒](https://leetcode.cn/problems/remove-9/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-9/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-9/description/) | 源码：[JavaScript](./660%20Remove%209.js) · [Go](./660%20Remove%209.go) · [Rust](./660%20Remove%209.rs)

## 题目描述

<p>从 <code>1</code> 开始，移除包含数字 <code>9</code> 的所有整数，例如 <code>9</code>，<code>19</code>，<code>29</code>，……</p>

<p>这样就获得了一个新的整数数列：<code>1</code>，<code>2</code>，<code>3</code>，<code>4</code>，<code>5</code>，<code>6</code>，<code>7</code>，<code>8</code>，<code>10</code>，<code>11</code>，……</p>

<p>给你一个整数 <code>n</code>，请你返回新数列中第 <code>n</code> 个数字是多少（下标从 <strong>1</strong> 开始）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 9
<strong>输出：</strong>10
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>11
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 8 * 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 去掉所有含数字 $9$ 的自然数后，求第 $n$ 个剩余数。直接枚举到第 $n$ 个合法数， $n$ 可达 $9$ 位数时过慢。
>
> 不含 $9$ 等价于用 $0..8$ 这九个符号计数，即把 $n$ 写成九进制再按位解释。当前题解页尚未填入实现代码。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After dropping every natural number that contains a digit $9$, find the $n$-th remaining value. Scanning until the $n$-th valid number is too slow for large $n$.
>
> Numbers without a $9$ are exactly base-$9$ numerals written with digits $0..8$. Convert $n$ to base $9$. The solution tabs are still empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化 result = 0, 位权 base = 1"]
    A --> B{"n 大于 0?"}
    B -->|"否"| Z(["返回九进制映射数 result"])
    B -->|"是"| C["将 (n mod 9) × base 累加到 result"]
    C --> D["更新 n = floor(n / 9) 且 base ×= 10"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[660 Remove 9.js](./660%20Remove%209.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-9/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var newInteger = function(n) {
  let result = 0;
  let base = 1;

  while (n > 0) {
    result += (n % 9) * base;
    n = Math.floor(n / 9);
    base *= 10;
  }

  return result;
};
```

### Go

> 源码：[660 Remove 9.go](./660%20Remove%209.go)

```go
// @desc see:https://leetcode.com/problems/remove-9/description/

func newInteger(n int) int {
	result := 0
	base := 1
	for n > 0 {
		result += (n % 9) * base
		n /= 9
		base *= 10
	}
	return result
}
```

### Rust

> 源码：[660 Remove 9.rs](./660%20Remove%209.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-9/description/

impl Solution {
    pub fn new_integer(mut n: i32) -> i32 {
        let mut res = 0;
        let mut base = 1;
        while n > 0 {
            res += n % 9 * base;
            n /= 9;
            base *= 10;
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #660](https://leetcode.cn/problems/remove-9/description/) · [LeetCode #660](https://leetcode.com/problems/remove-9/description/)。
