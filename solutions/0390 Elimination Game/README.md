# [390. 消除游戏 (Elimination Game)](https://leetcode.cn/problems/elimination-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/elimination-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/elimination-game/description/) | 源码：[JavaScript](./390%20Elimination%20Game.js) · [Go](./390%20Elimination%20Game.go) · [Rust](./390%20Elimination%20Game.rs)

## 题目描述

<p>列表 <code>arr</code> 由在范围 <code>[1, n]</code> 中的所有整数组成，并按严格递增排序。请你对 <code>arr</code> 应用下述算法：</p>

<div class="original__bRMd">
<div>
<ul>
	<li>从左到右，删除第一个数字，然后每隔一个数字删除一个，直到到达列表末尾。</li>
	<li>重复上面的步骤，但这次是从右到左。也就是，删除最右侧的数字，然后剩下的数字每隔一个删除一个。</li>
	<li>不断重复这两步，从左到右和从右到左交替进行，直到只剩下一个数字。</li>
</ul>

<p>给你整数 <code>n</code> ，返回 <code>arr</code> 最后剩下的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 9
<strong>输出：</strong>6
<strong>解释：</strong>
arr = [<strong><em>1</em></strong>, 2, <em><strong>3</strong></em>, 4, <em><strong>5</strong></em>, 6, <em><strong>7</strong></em>, 8, <em><strong>9</strong></em>]
arr = [2, <em><strong>4</strong></em>, 6, <em><strong>8</strong></em>]
arr = [<em><strong>2</strong></em>, 6]
arr = [6]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从 $1\ldots n$ 交替从左、从右每隔一个删除，求最后剩下的数。模拟链表为 $O(n)$，而 $n$ 达 $10^9$。每轮长度减半，首尾与步长有闭式。
>
> 维护当前区间首 $\textit{a1}$、尾 $an$、步长与剩余个数。从左删则首一定右移；从右删且长度为奇时首也右移。尾对称更新。剩一个时返回 $\textit{a1}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Delete every other number, alternating left-to-right and right-to-left. A list simulation is $O(n)$ for $n\le 10^9$. Each round halves the count; head, tail, and step have a closed update.
>
> Keep the current first $\textit{a1}$, last $an$, step, and count. A left-to-right pass always moves the head; a right-to-left pass moves it when the count is odd. The tail is symmetric. When one remains, return $\textit{a1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入序列上界 n"]) --> A["设头元素 head = 1, 步长 step = 1, 剩余数 rem = n, 方向左起"]
    A --> B{"剩余元素 rem 大于 1?"}
    B -->|"否"| Z(["仅剩一个数返回 head"])
    B -->|"是"| C{"从左删或 rem 为奇数?"}
    C -->|"是"| D["首元素被删，更新 head += step"]
    C -->|"否"| E["首元素保留不变"]
    D --> F["更新 rem = rem / 2, step *= 2 并反转方向"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[390 Elimination Game.js](./390%20Elimination%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/elimination-game/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var lastRemaining = function (n) {
  let head = 1, step = 1, remaining = n, fromLeft = true;
  while (remaining > 1) {
    if (fromLeft || remaining % 2 === 1) head += step;
    remaining = Math.floor(remaining / 2);
    step *= 2;
    fromLeft = !fromLeft;
  }
  return head;
};
```

### Go

> 源码：[390 Elimination Game.go](./390%20Elimination%20Game.go)

```go
// @desc see:https://leetcode.com/problems/elimination-game/description/

func lastRemaining(n int) int {
	a1, an, step := 1, n, 1
	for i, cnt := 0, n; cnt > 1; cnt, step, i = cnt>>1, step<<1, i+1 {
		if i%2 == 1 {
			an -= step
			if cnt%2 == 1 {
				a1 += step
			}
		} else {
			a1 += step
			if cnt%2 == 1 {
				an -= step
			}
		}
	}
	return a1
}
```

### Rust

> 源码：[390 Elimination Game.rs](./390%20Elimination%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/elimination-game/description/

impl Solution {
    pub fn last_remaining(n: i32) -> i32 {
        (((1 << (31 - n.leading_zeros())) - 1) & (n | 0x5555_5555)) + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #390](https://leetcode.cn/problems/elimination-game/description/) · [LeetCode #390](https://leetcode.com/problems/elimination-game/description/)。
