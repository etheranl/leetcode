# [3340. 检查平衡字符串 (Check Balanced String)](https://leetcode.cn/problems/check-balanced-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-balanced-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-balanced-string/description/) | 源码：[JavaScript](./3340%20Check%20Balanced%20String.js) · [Go](./3340%20Check%20Balanced%20String.go) · [Rust](./3340%20Check%20Balanced%20String.rs)

## 题目描述

<p>给你一个仅由数字 0 - 9 组成的字符串 <code>num</code>。如果偶数下标处的数字之和等于奇数下标处的数字之和，则认为该数字字符串是一个 <b>平衡字符串</b>。</p>

<p>如果 <code>num</code> 是一个 <strong>平衡字符串</strong>，则返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>num<span class="example-io"> = "1234"</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>偶数下标处的数字之和为 <code>1 + 3 = 4</code>，奇数下标处的数字之和为 <code>2 + 4 = 6</code>。</li>
	<li>由于 4 不等于 6，<code>num</code> 不是平衡字符串。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>num<span class="example-io"> = "24123"</span></p>

<p><strong>输出：</strong>true</p>

<p><strong>解释：</strong></p>

<ul>
	<li>偶数下标处的数字之和为 <code>2 + 1 + 3 = 6</code>，奇数下标处的数字之和为 <code>4 + 2 = 6</code>。</li>
	<li>由于两者相等，<code>num</code> 是平衡字符串。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= num.length &lt;= 100</code></li>
	<li><code>num</code> 仅由数字 0 - 9 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 平衡串要求偶数下标数字之和等于奇数下标之和。 $n \le 100$，一次扫描即可。
>
> 用长度为 $2$ 的数组按 $i \bmod 2$ 累加，最后比较两格是否相等。
>
> 无需真正拆出两个子序列，下标奇偶已足够。

我们可以用一个长度为 $2$ 的数组 $f$ 来记录偶数下标和奇数下标的数字之和，然后遍历字符串 $\textit{nums}$，根据下标的奇偶性将数字加到对应的位置上，最后判断 $f[0]$ 是否等于 $f[1]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A balanced string has equal digit sums on even and odd indices. With $n \le 100$, one scan is enough.
>
> A two-cell array accumulates by $i \bmod 2$; the string is balanced iff the cells are equal.
>
> We never materialize the two subsequences; parity of the index is sufficient.

We can use an array $f$ of length $2$ to record the sum of numbers at even indices and odd indices. Then, we traverse the string $\textit{nums}$ and add the numbers to the corresponding positions based on the parity of the indices. Finally, we check whether $f[0]$ is equal to $f[1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["初始化奇偶位累加器 f = [0, 0]"]
    A --> B["遍历字符串下标 i = 0..n-1"]
    B --> C["将字符转为数字并累加到 f[i & 1]"]
    C --> B
    B --> D{"f[0] = f[1]?"}
    D -->|"是"| Z1(["返回 true"])
    D -->|"否"| Z2(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3340 Check Balanced String.js](./3340%20Check%20Balanced%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-balanced-string/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
var isBalanced = function (num) {
    const f = [0, 0];
    for (let i = 0; i < num.length; ++i) {
        f[i & 1] += +num[i];
    }
    return f[0] === f[1];
};
```

### Go

> 源码：[3340 Check Balanced String.go](./3340%20Check%20Balanced%20String.go)

```go
// @desc see:https://leetcode.com/problems/check-balanced-string/description/

func isBalanced(num string) bool {
	f := [2]int{}
	for i, c := range num {
		f[i&1] += int(c - '0')
	}
	return f[0] == f[1]
}
```

### Rust

> 源码：[3340 Check Balanced String.rs](./3340%20Check%20Balanced%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/check-balanced-string/description/

impl Solution {
    pub fn is_balanced(num: String) -> bool {
        let mut f = [0; 2];
        for (i, x) in num.as_bytes().iter().enumerate() {
            f[i & 1] += (x - b'0') as i32;
        }
        f[0] == f[1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3340](https://leetcode.cn/problems/check-balanced-string/description/) · [LeetCode #3340](https://leetcode.com/problems/check-balanced-string/description/)。
