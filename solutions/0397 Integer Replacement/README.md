# [397. 整数替换 (Integer Replacement)](https://leetcode.cn/problems/integer-replacement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`记忆化`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/integer-replacement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/integer-replacement/description/) | 源码：[JavaScript](./397%20Integer%20Replacement.js) · [Go](./397%20Integer%20Replacement.go) · [Rust](./397%20Integer%20Replacement.rs)

## 题目描述

<p>给定一个正整数&nbsp;<code>n</code> ，你可以做如下操作：</p>

<ol>
	<li>如果&nbsp;<code>n</code><em>&nbsp;</em>是偶数，则用&nbsp;<code>n / 2</code>替换&nbsp;<code>n</code><em> </em>。</li>
	<li>如果&nbsp;<code>n</code><em>&nbsp;</em>是奇数，则可以用&nbsp;<code>n + 1</code>或<code>n - 1</code>替换&nbsp;<code>n</code> 。</li>
</ol>

<p>返回 <code>n</code><em>&nbsp;</em>变为 <code>1</code> 所需的 <em>最小替换次数</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 8
<strong>输出：</strong>3
<strong>解释：</strong>8 -&gt; 4 -&gt; 2 -&gt; 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 7
<strong>输出：</strong>4
<strong>解释：</strong>7 -&gt; 8 -&gt; 4 -&gt; 2 -&gt; 1
或 7 -&gt; 6 -&gt; 3 -&gt; 2 -&gt; 1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 偶则除 $2$，奇则加一或减一，求到 $1$ 的最少步。BFS 可行，但贪心按二进制更短。偶必右移；奇时若末两位为 $11$ 且不是 $3$，加一可消更多 $1$，否则减一。
>
> $3$ 特判减一，避免加到 $4$ 再除两次多走。循环直到 $1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Even: divide by $2$; odd: $\pm 1$. Minimize steps to $1$. BFS works; a bit greedy is shorter. Evens must shift; odds with suffix $11$ (except $3$) increment to clear more ones, otherwise decrement.
>
> Treat $3$ as decrement so we do not go $3\to 4$. Loop until $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化操作步数 steps = 0"]
    A --> B{"n 是否不等于 1?"}
    B -->|"否"| Z(["返回最少步数 steps"])
    B -->|"是"| C{"判断 n 的奇偶性与二进制末两位?"}
    C -->|"偶数"| D["直接除以 2"]
    C -->|"n == 3 或 n % 4 == 1"| E["减 1 消去末尾 1"]
    C -->|"n % 4 == 3"| F["加 1 产生进位减少后续 1"]
    D --> G["步数 steps 自增 1"]
    E --> G
    F --> G
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[397 Integer Replacement.js](./397%20Integer%20Replacement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/integer-replacement/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var integerReplacement = function (n) {
  let steps = 0;
  while (n !== 1) {
    if (n % 2 === 0) n /= 2;
    else if (n === 3 || n % 4 === 1) n--;
    else n++;
    steps++;
  }
  return steps;
};
```

### Go

> 源码：[397 Integer Replacement.go](./397%20Integer%20Replacement.go)

```go
// @desc see:https://leetcode.com/problems/integer-replacement/description/

func integerReplacement(n int) int {
	ans := 0
	for n != 1 {
		if (n & 1) == 0 {
			n >>= 1
		} else if n != 3 && (n&3) == 3 {
			n++
		} else {
			n--
		}
		ans++
	}
	return ans
}
```

### Rust

> 源码：[397 Integer Replacement.rs](./397%20Integer%20Replacement.rs)

```rust
// @desc see:https://leetcode.com/problems/integer-replacement/description/

use std::collections::HashMap;

impl Solution {
    fn helper(mut n: u32, cache: &mut HashMap<u32, u32>) -> u32 {
        let base = n.trailing_zeros();

        n >>= n.trailing_zeros();

        if n < 4 {
            base + n - 1
        } else if let Some(&value) = cache.get(&n) {
            base + value
        } else {
            let value = 1 + Self::helper(n - 1, cache).min(Self::helper(n + 1, cache));

            cache.insert(n, value);

            base + value
        }
    }

    pub fn integer_replacement(n: i32) -> i32 {
        Self::helper(n.cast_unsigned(), &mut HashMap::new()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #397](https://leetcode.cn/problems/integer-replacement/description/) · [LeetCode #397](https://leetcode.com/problems/integer-replacement/description/)。
