# [3782. 交替删除操作后最后剩下的整数 (Last Remaining Integer After Alternating Deletion Operations)](https://leetcode.cn/problems/last-remaining-integer-after-alternating-deletion-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/last-remaining-integer-after-alternating-deletion-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/) | 源码：[JavaScript](./3782%20Last%20Remaining%20Integer%20After%20Alternating%20Deletion%20Operations.js) · [Go](./3782%20Last%20Remaining%20Integer%20After%20Alternating%20Deletion%20Operations.go) · [Rust](./3782%20Last%20Remaining%20Integer%20After%20Alternating%20Deletion%20Operations.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>我们将 1 到 <code>n</code> 的整数按从左到右的顺序排成一个序列。然后，<strong>交替&nbsp;</strong>地执行以下两种操作，直到只剩下一个整数为止，从操作 1 开始：</p>

<ul>
	<li><strong>操作 1</strong>：从左侧开始，隔一个数删除一个数。</li>
	<li><strong>操作 2</strong>：从右侧开始，隔一个数删除一个数。</li>
</ul>

<p>返回最后剩下的那个整数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>写下序列 <code>[1, 2, 3, 4, 5, 6, 7, 8]</code>。</li>
	<li>从左侧开始，我们删除每隔一个数字：<code>[1, <u><strong>2</strong></u>, 3, <u><strong>4</strong></u>, 5, <u><strong>6</strong></u>, 7, <u><strong>8</strong></u>]</code>。剩下的整数是 <code>[1, 3, 5, 7]</code>。</li>
	<li>从右侧开始，我们删除每隔一个数字：<code>[<u><strong>1</strong></u>, 3, <u><strong>5</strong></u>, 7]</code>。剩下的整数是 <code>[3, 7]</code>。</li>
	<li>从左侧开始，我们删除每隔一个数字：<code>[3, <u><strong>7</strong></u>]</code>。剩下的整数是 <code>[3]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>写下序列 <code>[1, 2, 3, 4, 5]</code>。</li>
	<li>从左侧开始，我们删除每隔一个数字：<code>[1, <u><strong>2</strong></u>, 3, <u><strong>4</strong></u>, 5]</code>。剩下的整数是 <code>[1, 3, 5]</code>。</li>
	<li>从右侧开始，我们删除每隔一个数字：<code>[1, <u><strong>3</strong></u>, 5]</code>。剩下的整数是 <code>[1, 5]</code>。</li>
	<li>从左侧开始，我们删除每隔一个数字：<code>[1, <u><strong>5</strong></u>]</code>。剩下的整数是 <code>[1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>写下序列 <code>[1]</code>。</li>
	<li>最后剩下的整数是 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n$ 可达 $10^{15}$，不能模拟删除。这是从左、从右交替隔位删除的约瑟夫过程：每次长度约减半，起点与步长随方向变化。用闭式或递归表示当前剩余序列的首项与公差，直到只剩一个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n$ can be $10^{15}$, so we cannot simulate the deletions. The process is a Josephus variant that alternately drops every other number from the left then the right. We keep the first term and common difference of the surviving arithmetic progression until one value remains.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化首项 a = 1 步长 d = 1 长度 len = n 左向标志"]
    A --> B{"len 大于 1?"}
    B -->|"否"| Z(["返回最终剩下的 a"])
    B -->|"是"| C{"从左删除或 len 为奇数?"}
    C -->|"是"| D["首项推进 a = a + d"]
    C -->|"否"| E["保持首项 a 不变"]
    D --> F["步长翻倍 d *= 2 且 len 减半并反转方向"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3782 Last Remaining Integer After Alternating Deletion Operations.js](./3782%20Last%20Remaining%20Integer%20After%20Alternating%20Deletion%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var lastInteger = function(n) {
  return Number((BigInt(n - 1) & 0xAAAAAAAAAAAAAn) + 1n);
};
```

### Go

> 源码：[3782 Last Remaining Integer After Alternating Deletion Operations.go](./3782%20Last%20Remaining%20Integer%20After%20Alternating%20Deletion%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/

func lastInteger1(n int64) int64 {
	start, d := int64(1), int64(1) // 等差数列首项，公差
	for ; n > 1; n = (n + 1) / 2 {
		start += (n - 2 + n%2) * d
		d *= -2
	}
	return start
}

// https://oeis.org/A090569
func lastInteger(n int64) int64 {
	const mask = 0xAAAAAAAAAAAAAAA // ...1010
	return (n-1)&mask + 1 // 取出 n-1 的从低到高第 2,4,6,... 位，最后再加一（从 1 开始）
}
```

### Rust

> 源码：[3782 Last Remaining Integer After Alternating Deletion Operations.rs](./3782%20Last%20Remaining%20Integer%20After%20Alternating%20Deletion%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/

impl Solution {
    pub fn last_integer(n: i64) -> i64 {
        (((n - 1) as u64 & 0xAAAA_AAAA_AAAA_AAAA) + 1) as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3782](https://leetcode.cn/problems/last-remaining-integer-after-alternating-deletion-operations/description/) · [LeetCode #3782](https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/)。
