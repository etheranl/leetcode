# [3609. 到达目标点的最小移动次数 (Minimum Moves to Reach Target in Grid)](https://leetcode.cn/problems/minimum-moves-to-reach-target-in-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-reach-target-in-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/description/) | 源码：[JavaScript](./3609%20Minimum%20Moves%20to%20Reach%20Target%20in%20Grid.js) · [Go](./3609%20Minimum%20Moves%20to%20Reach%20Target%20in%20Grid.go) · [Rust](./3609%20Minimum%20Moves%20to%20Reach%20Target%20in%20Grid.rs)

## 题目描述

<p>给你四个整数 <code>sx</code>、<code>sy</code>、<code>tx</code> 和 <code>ty</code>，表示在一个无限大的二维网格上的两个点 <code>(sx, sy)</code> 和 <code>(tx, ty)</code>。</p>

<p>你的起点是 <code>(sx, sy)</code>。</p>

<p>在任何位置 <code>(x, y)</code>，定义 <code>m = max(x, y)</code>。你可以执行以下两种操作之一：</p>

<ul>
	<li>移动到 <code>(x + m, y)</code>，或者</li>
	<li>移动到 <code>(x, y + m)</code>。</li>
</ul>

<p>返回到达 <code>(tx, ty)</code> 所需的&nbsp;<strong>最小&nbsp;</strong>移动次数。如果无法到达目标点，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">sx = 1, sy = 2, tx = 5, ty = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最优路径如下：</p>

<ul>
	<li>移动 1：<code>max(1, 2) = 2</code>。增加 y 坐标 2，从 <code>(1, 2)</code> 移动到 <code>(1, 2 + 2) = (1, 4)</code>。</li>
	<li>移动 2：<code>max(1, 4) = 4</code>。增加 x 坐标 4，从 <code>(1, 4)</code> 移动到 <code>(1 + 4, 4) = (5, 4)</code>。</li>
</ul>

<p>因此，到达 <code>(5, 4)</code> 的最小移动次数是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">sx = 0, sy = 1, tx = 2, ty = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最优路径如下：</p>

<ul>
	<li>移动 1：<code>max(0, 1) = 1</code>。增加 x 坐标 1，从 <code>(0, 1)</code> 移动到 <code>(0 + 1, 1) = (1, 1)</code>。</li>
	<li>移动 2：<code>max(1, 1) = 1</code>。增加 x 坐标 1，从 <code>(1, 1)</code> 移动到 <code>(1 + 1, 1) = (2, 1)</code>。</li>
	<li>移动 3：<code>max(2, 1) = 2</code>。增加 y 坐标 2，从 <code>(2, 1)</code> 移动到 <code>(2, 1 + 2) = (2, 3)</code>。</li>
</ul>

<p>因此，到达 <code>(2, 3)</code> 的最小移动次数是 3。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">sx = 1, sy = 1, tx = 2, ty = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>无法通过题中允许的移动方式从 <code>(1, 1)</code> 到达 <code>(2, 2)</code>。因此，答案是 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= sx &lt;= tx &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= sy &lt;= ty &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 坐标可达 $10^9$，每步把某一维加上 $\max(x,y)$，正向搜索的状态空间无法承受。操作可逆：较大维若严格大于另一维，则上一步必然加在较大维上。
>
> 从 $(t_x,t_y)$ 向 $(s_x,s_y)$ 逆推。设 $t_x\ge t_y$，若 $t_x\ge 2t_y$，则可一次性减去若干个 $t_y$（对应连续多次加在 $x$ 上）；否则减去 $t_y$ 一次。对称处理 $t_y>t_x$。
>
> 若某一步会使坐标低于起点，或两维相等却尚未到达，则不可达。逆推保证每一步唯一，步数即为最少移动次数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Coordinates reach $10^9$ and each move adds $\max(x,y)$ to one axis, so a forward search cannot enumerate the state space. The move is reversible: if one coordinate is strictly larger, the last addition was on that axis.
>
> Walk backwards from $(t_x,t_y)$ toward $(s_x,s_y)$. When $t_x\ge t_y$, if $t_x\ge 2t_y$ subtract a multiple of $t_y$ (several additions to $x$); otherwise subtract $t_y$ once. Handle $t_y>t_x$ symmetrically.
>
> If a step would fall below the start, or both coordinates are equal before the start is reached, the target is unreachable. Each reverse step is unique, so the step count is the minimum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 (sx, sy) 与终点 (tx, ty)"]) --> A{"tx 小于 sx 或 ty 小于 sy?"}
    A -->|"是"| Z(["无法到达 返回 -1"])
    A -->|"否"| B{"已到达 sx == tx 且 sy == ty?"}
    B -->|"是"| C(["返回累计步数"])
    B -->|"否"| D["令较大维为 big 较小维为 small"]
    D --> E{"big ≥ 2 * small?"}
    E -->|"是"| F["若 big 为偶数则折半 否则返回 -1"]
    E -->|"否"| G["big 减去 small 步数加一"]
    F --> A
    G --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3609 Minimum Moves to Reach Target in Grid.js](./3609%20Minimum%20Moves%20to%20Reach%20Target%20in%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/description/
 */

/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} tx
 * @param {number} ty
 * @return {number}
 */
var minMoves = function(sx, sy, tx, ty) {
  let result = 0;
  while (sx !== tx || sy !== ty) {
    if (sx > tx || sy > ty) return -1;
    if (tx < ty) {
      if (tx > ty - tx) {
        ty -= tx;
      } else {
        if (ty % 2 !== 0) return -1;
        ty /= 2;
      }
    } else if (tx > ty) {
      if (ty > tx - ty) {
        tx -= ty;
      } else {
        if (tx % 2 !== 0) return -1;
        tx /= 2;
      }
    } else {
      if (sx === 0) {
        tx -= ty;
      } else if (sy === 0) {
        ty -= tx;
      } else {
        return -1;
      }
    }
    result++;
  }
  return result;
};
```

### Go

> 源码：[3609 Minimum Moves to Reach Target in Grid.go](./3609%20Minimum%20Moves%20to%20Reach%20Target%20in%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/description/

func minMoves(sx int, sy int, tx int, ty int) int {
	result := 0
	for sx != tx || sy != ty {
		if sx > tx || sy > ty {
			return -1
		}
		if tx < ty {
			if tx > ty-tx {
				ty -= tx
			} else {
				if ty%2 != 0 {
					return -1
				}
				ty /= 2
			}
		} else if tx > ty {
			if ty > tx-ty {
				tx -= ty
			} else {
				if tx%2 != 0 {
					return -1
				}
				tx /= 2
			}
		} else {
			if sx == 0 {
				tx -= ty
			} else if sy == 0 {
				ty -= tx
			} else {
				return -1
			}
		}
		result++
	}
	return result
}
```

### Rust

> 源码：[3609 Minimum Moves to Reach Target in Grid.rs](./3609%20Minimum%20Moves%20to%20Reach%20Target%20in%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/description/

impl Solution {
    pub fn min_moves(sx: i32, sy: i32, mut tx: i32, mut ty: i32) -> i32 {
        let mut result = 0;
        while sx != tx || sy != ty {
            if sx > tx || sy > ty {
                return -1;
            }
            if tx < ty {
                if tx > ty - tx {
                    ty -= tx;
                } else {
                    if ty % 2 != 0 {
                        return -1;
                    }
                    ty /= 2;
                }
            } else if tx > ty {
                if ty > tx - ty {
                    tx -= ty;
                } else {
                    if tx % 2 != 0 {
                        return -1;
                    }
                    tx /= 2;
                }
            } else if sx == 0 {
                tx -= ty;
            } else if sy == 0 {
                ty -= tx;
            } else {
                return -1;
            }
            result += 1;
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3609](https://leetcode.cn/problems/minimum-moves-to-reach-target-in-grid/description/) · [LeetCode #3609](https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/description/)。
