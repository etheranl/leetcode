# [780. 到达终点 (Reaching Points)](https://leetcode.cn/problems/reaching-points/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`最大公约数`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/reaching-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reaching-points/description/) | 源码：[JavaScript](./780%20Reaching%20Points.js) · [Go](./780%20Reaching%20Points.go) · [Rust](./780%20Reaching%20Points.rs)

## 题目描述

<p>给定四个整数&nbsp;<code>sx</code>&nbsp;,&nbsp;<code>sy</code>&nbsp;，<code>tx</code>&nbsp;和&nbsp;<code>ty</code>，如果通过一系列的<strong>转换</strong>可以从起点&nbsp;<code>(sx, sy)</code>&nbsp;到达终点&nbsp;<code>(tx, ty)</code>，则返回 <code>true</code>，否则返回&nbsp;<code>false</code>。</p>

<p>从点&nbsp;<code>(x, y)</code>&nbsp;可以<strong>转换</strong>到&nbsp;<code>(x, x+y)</code>&nbsp; 或者&nbsp;<code>(x+y, y)</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> sx = 1, sy = 1, tx = 3, ty = 5
<strong>输出:</strong> true
<strong>解释:
</strong>可以通过以下一系列<strong>转换</strong>从起点转换到终点：
(1, 1) -&gt; (1, 2)
(1, 2) -&gt; (3, 2)
(3, 2) -&gt; (3, 5)
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> sx = 1, sy = 1, tx = 2, ty = 2 
<strong>输出:</strong> false
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> sx = 1, sy = 1, tx = 1, ty = 1 
<strong>输出:</strong> true
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= sx, sy, tx, ty &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆向计算

> **思考**
>
> 从 $(sx,sy)$ 只能做 $(x,x+y)$ 或 $(x+y,y)$，终点坐标可以很大，正向搜索分支无法收敛。逆运算是从较大维减去若干个较小维，即取模。
>
> 当两维都还大于起点且不相等时，把大的对小的取模，相当于一次走完能减的步。落到某一维已对齐后，另一维若能被该维整除地减到起点，则可达。
>
> 相等且等于起点则成功；两维都对不上则失败。取模避免逐次减法。

从 `(tx, ty)` 开始逆向计算，判断是否可以到达状态 `(sx, sy)`。由于逆向计算是将 tx, ty 中的较大值减少，因此当 `tx > ty` 时可以直接将 tx 的值更新为 `tx % ty`，当 `tx < ty` 时可以将 ty 的值更新为 `ty % tx`。逆向计算需要满足 `tx > sx && ty > sy && tx != ty`。

当条件不成立时，根据此时 tx 和 ty 判断是否可以从起点转换到终点。

- 如果 `tx == sx && ty == sy`，说明此时已经到达起点状态，返回 true；
- 如果 `tx == sx`，若 `ty > sy && (ty - sy) % tx == 0`，返回 true，否则返回 false；
- 如果 `ty == sy`，若 `tx > sx && (tx - sx) % ty == 0`，返回 true，否则返回 false；
- 如果 `tx ≠ sx && ty ≠ sy`，则不可以从起点转换到终点。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> From $(sx,sy)$ we may add one coordinate onto the other. The target can be huge, so searching forward does not terminate well. The inverse subtracts the smaller from the larger—i.e. modulo.
>
> While both coordinates exceed the start and differ, replace the larger by $a\bmod b$. Once one coordinate matches, the other must drop to the start by a multiple of that value.
>
> Equal to the start succeeds; otherwise fail. Modulo folds many subtractions into one.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 (sx, sy) 与 (tx, ty)"]) --> A{"tx ≥ sx 且 ty ≥ sy?"}
    A -->|"否"| Z1(["返回 false"])
    A -->|"是"| B{"tx == sx 且 ty == sy?"}
    B -->|"是"| Z2(["返回 true"])
    B -->|"否"| C{"tx 大于 ty?"}
    C -->|"是"| D["若 ty==sy 判 (tx-sx)%ty==0，否则 tx %= ty"]
    C -->|"否"| E["若 tx==sx 判 (ty-sy)%tx==0，否则 ty %= tx"]
    D --> A
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[780 Reaching Points.js](./780%20Reaching%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reaching-points/description/
 */

/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} tx
 * @param {number} ty
 * @return {boolean}
 */
var reachingPoints = function(sx, sy, tx, ty) {
  while (tx >= sx && ty >= sy) {
    if (tx === sx && ty === sy) {
      return true;
    }

    if (tx > ty) {
      // If we can directly reach sx by making proper subtractions
      if (ty === sy) {
        return (tx - sx) % ty === 0;
      }
      tx %= ty;
    } else {
      // If we can directly reach sy by making proper subtractions
      if (tx === sx) {
        return (ty - sy) % tx === 0;
      }
      ty %= tx;
    }
  }

  return false;
};
```

### Go

> 源码：[780 Reaching Points.go](./780%20Reaching%20Points.go)

```go
// @desc see:https://leetcode.com/problems/reaching-points/description/

func reachingPoints(sx int, sy int, tx int, ty int) bool {
	for tx > sx && ty > sy && tx != ty {
		if tx > ty {
			tx %= ty
		} else {
			ty %= tx
		}
	}
	if tx == sx && ty == sy {
		return true
	}
	if tx == sx {
		return ty > sy && (ty-sy)%tx == 0
	}
	if ty == sy {
		return tx > sx && (tx-sx)%ty == 0
	}
	return false
}
```

### Rust

> 源码：[780 Reaching Points.rs](./780%20Reaching%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/reaching-points/description/

use std::cmp::Ordering;

impl Solution {
    pub fn reaching_points(sx: i32, sy: i32, tx: i32, ty: i32) -> bool {
        let (mut sx, mut sy, mut tx, mut ty) = (
            sx.cast_unsigned(),
            sy.cast_unsigned(),
            tx.cast_unsigned(),
            ty.cast_unsigned(),
        );

        loop {
            match tx.cmp(&sx) {
                Ordering::Less => return false,
                Ordering::Equal => return ty.checked_sub(sy).is_some_and(|diff| diff % sx == 0),
                Ordering::Greater => {
                    let (source_x, source_y, target_x, target_y) = (sy, sx, ty % tx, tx);

                    sx = source_x;
                    sy = source_y;
                    tx = target_x;
                    ty = target_y;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #780](https://leetcode.cn/problems/reaching-points/description/) · [LeetCode #780](https://leetcode.com/problems/reaching-points/description/)。
