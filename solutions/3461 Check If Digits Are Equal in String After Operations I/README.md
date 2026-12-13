# [3461. 判断操作后字符串中的数字是否相等 I (Check If Digits Are Equal in String After Operations I)](https://leetcode.cn/problems/check-if-digits-are-equal-in-string-after-operations-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`组合数学`、`数论`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-digits-are-equal-in-string-after-operations-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/description/) | 源码：[JavaScript](./3461%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20I.js) · [Go](./3461%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20I.go) · [Rust](./3461%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20I.rs)

## 题目描述

<p>给你一个由数字组成的字符串 <code>s</code>&nbsp;。重复执行以下操作，直到字符串恰好包含&nbsp;<strong>两个&nbsp;</strong>数字：</p>

<ul>
	<li>从第一个数字开始，对于 <code>s</code> 中的每一对连续数字，计算这两个数字的和&nbsp;<strong>模&nbsp;</strong>10。</li>
	<li>用计算得到的新数字依次替换 <code>s</code>&nbsp;的每一个字符，并保持原本的顺序。</li>
</ul>

<p>如果 <code>s</code>&nbsp;最后剩下的两个数字 <strong>相同</strong> ，返回 <code>true</code>&nbsp;。否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "3902"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一开始，<code>s = "3902"</code></li>
	<li>第一次操作：
	<ul>
		<li><code>(s[0] + s[1]) % 10 = (3 + 9) % 10 = 2</code></li>
		<li><code>(s[1] + s[2]) % 10 = (9 + 0) % 10 = 9</code></li>
		<li><code>(s[2] + s[3]) % 10 = (0 + 2) % 10 = 2</code></li>
		<li><code>s</code> 变为 <code>"292"</code></li>
	</ul>
	</li>
	<li>第二次操作：
	<ul>
		<li><code>(s[0] + s[1]) % 10 = (2 + 9) % 10 = 1</code></li>
		<li><code>(s[1] + s[2]) % 10 = (9 + 2) % 10 = 1</code></li>
		<li><code>s</code> 变为 <code>"11"</code></li>
	</ul>
	</li>
	<li>由于 <code>"11"</code> 中的数字相同，输出为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "34789"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一开始，<code>s = "34789"</code>。</li>
	<li>第一次操作后，<code>s = "7157"</code>。</li>
	<li>第二次操作后，<code>s = "862"</code>。</li>
	<li>第三次操作后，<code>s = "48"</code>。</li>
	<li>由于 <code>'4' != '8'</code>，输出为 <code>false</code>。</li>
</ul>

<p>&nbsp;</p>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次把相邻两数之和模 $10$ 写成新串，直到剩两位。 $n\le 100$，直接模拟 $O(n^2)$ 即可。
>
> 不必保留历史串，原地把第 $i$ 位写成 $(t[i]+t[i+1])\bmod 10$，层数从 $n-1$ 降到 $2$。
>
> 最后比较 $t[0]$ 与 $t[1]$。

我们可以模拟题目描述的操作，直到字符串 $s$ 中只剩下两个数字为止，判断这两个数字是否相同。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each step replaces the string by adjacent sums modulo $10$ until two digits remain. $n\le 100$ makes an $O(n^2)$ simulation fine.
>
> History strings are unnecessary: write $(t[i]+t[i+1])\bmod 10$ in place while the length drops from $n-1$ to $2$.
>
> Compare $t[0]$ with $t[1]$ at the end.

We can simulate the operations described in the problem until the string $s$ contains exactly two digits, and then check if these two digits are the same.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["转换为数字数组 t，层长 k = n - 1"]
    A --> B{"k 大于 1?"}
    B -->|"否"| Z(["比较并返回 t[0] == t[1]"])
    B -->|"是"| C["遍历 i=0..k-1，更新 t[i] = (t[i]+t[i+1]) % 10"]
    C --> D["层长 k 减一"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3461 Check If Digits Are Equal in String After Operations I.js](./3461%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function hasSameDigits(s) {
    const t = s.split('').map(Number);
    const n = t.length;
    for(let k = n - 1; k > 1; --k){
        for(let i = 0; i < k; ++i){
            t[i] = (t[i] + t[i + 1]) % 10;
        }
    }
    return t[0] === t[1];
}
```

### Go

> 源码：[3461 Check If Digits Are Equal in String After Operations I.go](./3461%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20I.go)

```go
// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/description/

func hasSameDigits(s string) bool {
	t := []byte(s)
	n := len(t)
	for k := n - 1; k > 1; k-- {
		for i := 0; i < k; i++ {
			t[i] = (t[i]-'0'+t[i+1]-'0')%10 + '0'
		}
	}
	return t[0] == t[1]
}
```

### Rust

> 源码：[3461 Check If Digits Are Equal in String After Operations I.rs](./3461%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/description/

impl Solution {
    pub fn has_same_digits(s: String) -> bool {
        let mut t: Vec<u8> = s.bytes().map(|b| b - b'0').collect();
        let n = t.len();
        for k in (2..n).rev() {
            for i in 0..k {
                t[i] = (t[i] + t[i + 1]) % 10;
            }
        }
        t[0] == t[1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3461](https://leetcode.cn/problems/check-if-digits-are-equal-in-string-after-operations-i/description/) · [LeetCode #3461](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/description/)。
