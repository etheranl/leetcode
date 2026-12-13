# [3798. 最大的偶数 (Largest Even Number)](https://leetcode.cn/problems/largest-even-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-even-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-even-number/description/) | 源码：[JavaScript](./3798%20Largest%20Even%20Number.js) · [Go](./3798%20Largest%20Even%20Number.go) · [Rust](./3798%20Largest%20Even%20Number.rs)

## 题目描述

<p>给你一个仅由字符<code>'1'</code>和<code>'2'</code>组成的字符串<code>s</code>。</p>

<p>你可以删除字符串<code>s</code>中的任意数量的字符，但必须保持剩余字符的顺序不变。</p>

<p>返回可以表示<strong>&nbsp;偶数</strong>&nbsp;整数的<strong>&nbsp;最大结果字符串&nbsp;</strong>。如果不存在这样的字符串，则返回空字符串<code>""</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "1112"</span></p>

<p><strong>输出:</strong> <span class="example-io">"1112"</span></p>

<p><strong>解释:</strong></p>

<p>该字符串已经表示了最大的偶数，因此不需要删除任何字符。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "221"</span></p>

<p><strong>输出:</strong> <span class="example-io">"22"</span></p>

<p><strong>解释:</strong></p>

<p>删除<code>'1'</code>后，可以得到最大的偶数，即 22。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "1"</span></p>

<p><strong>输出:</strong> <span class="example-io">""</span></p>

<p><strong>解释:</strong></p>

<p>无法通过删除字符得到偶数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由字符 <code>'1'</code> 和 <code>'2'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 字符只有 `1` 和 `2`，偶数必须以 `2` 结尾。为使数值最大应尽量保留全部数字，只需去掉后缀中的 `1` 直到露出 `2`；若没有 `2` 则得到空串。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The string contains only `1` and `2`, so an even integer must end with `2`. Keeping every character maximizes the value, hence we strip trailing `1`s until a `2` remains; if none exists the result is empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入只含 1 和 2 的字符串 s"]) --> A["从字符串末尾向前扫描指针 i"]
    A --> B{"当前末尾字符是否为 1?"}
    B -->|"是"| C["删除末尾字符 1 并继续向左"]
    C --> B
    B -->|"否"| D["停在最后一个 2 或空串处"]
    D --> Z(["返回截断后的最大偶数串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3798 Largest Even Number.js](./3798%20Largest%20Even%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-even-number/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function largestEven(s) {
    return s.replace(/1+$/, '');
}
```

### Go

> 源码：[3798 Largest Even Number.go](./3798%20Largest%20Even%20Number.go)

```go
// @desc see:https://leetcode.com/problems/largest-even-number/description/

func largestEven(s string) string {
	return strings.TrimRight(s, "1")
}
```

### Rust

> 源码：[3798 Largest Even Number.rs](./3798%20Largest%20Even%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-even-number/description/

impl Solution {
    pub fn largest_even(s: String) -> String {
        let mut s = s;
        let keep = s.bytes().rposition(|c| c != b'1').map_or(0, |i| i + 1);

        s.truncate(keep);

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3798](https://leetcode.cn/problems/largest-even-number/description/) · [LeetCode #3798](https://leetcode.com/problems/largest-even-number/description/)。
