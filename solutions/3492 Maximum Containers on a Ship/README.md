# [3492. 船上可以装载的最大集装箱数量 (Maximum Containers on a Ship)](https://leetcode.cn/problems/maximum-containers-on-a-ship/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-containers-on-a-ship/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-containers-on-a-ship/description/) | 源码：[JavaScript](./3492%20Maximum%20Containers%20on%20a%20Ship.js) · [Go](./3492%20Maximum%20Containers%20on%20a%20Ship.go) · [Rust](./3492%20Maximum%20Containers%20on%20a%20Ship.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>，表示船上的一个 <code>n x n</code> 的货物甲板。甲板上的每个单元格可以装载一个重量<strong> 恰好 </strong>为 <code>w</code> 的集装箱。</p>

<p>然而，如果将所有集装箱装载到甲板上，其总重量不能超过船的最大承载重量 <code>maxWeight</code>。</p>

<p>请返回可以装载到船上的 <strong>最大 </strong>集装箱数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, w = 3, maxWeight = 15</span></p>

<p><strong>输出：</strong> 4</p>

<p><strong>解释：</strong></p>

<p>甲板有 4 个单元格，每个集装箱的重量为 3。将所有集装箱装载后，总重量为 12，未超过 <code>maxWeight</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, w = 5, maxWeight = 20</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>甲板有 9 个单元格，每个集装箱的重量为 5。可以装载的最大集装箱数量为 4，此时总重量不超过 <code>maxWeight</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= w &lt;= 1000</code></li>
	<li><code>1 &lt;= maxWeight &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 甲板有 $n^2$ 个格，每格最多一箱，每箱重 $w$，总重不超过 $\textit{maxWeight}$。
>
> 箱数还受格子数限制，故为 $\min(n^2,\lfloor \textit{maxWeight}/w\rfloor)$，也就是 $\lfloor\min(n^2 w,\textit{maxWeight})/w\rfloor$。
>
> 常数时间取最小再整除即可，无需模拟装载。

我们先计算出船上可以装载的最大重量，即 $n \times n \times w$，然后取其与 $\textit{maxWeight}$ 的最小值，再除以 $w$ 即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The deck has $n^2$ cells, one box per cell, each of weight $w$, under a total cap $\textit{maxWeight}$.
>
> The count is limited by both cells and weight, hence $\min(n^2,\lfloor \textit{maxWeight}/w\rfloor)=\lfloor\min(n^2 w,\textit{maxWeight})/w\rfloor$.
>
> A constant-time min and integer division suffice; no loading simulation is required.

First, we calculate the maximum weight the boat can carry, which is $n \times n \times w$. Then, we take the minimum of this value and $\textit{maxWeight}$, and divide it by $w$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、单箱重 w 与上限 maxWeight"]) --> A["计算甲板容量理论最大重量 n × n × w"]
    A --> B["取甲板总重上限与 maxWeight 的较小值"]
    B --> C["较小总重整除 w 得到最大箱数"]
    C --> Z(["返回可装载最大集装箱数量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3492 Maximum Containers on a Ship.js](./3492%20Maximum%20Containers%20on%20a%20Ship.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-containers-on-a-ship/description/
 */

/**
 * @param {number} n
 * @param {number} w
 * @param {number} maxWeight
 * @return {number}
 */
function maxContainers(n, w, maxWeight) {
    return Math.min(n * n * w, maxWeight) / w | 0;
}
```

### Go

> 源码：[3492 Maximum Containers on a Ship.go](./3492%20Maximum%20Containers%20on%20a%20Ship.go)

```go
// @desc see:https://leetcode.com/problems/maximum-containers-on-a-ship/description/

func maxContainers(n int, w int, maxWeight int) int {
	return min(n*n*w, maxWeight) / w
}
```

### Rust

> 源码：[3492 Maximum Containers on a Ship.rs](./3492%20Maximum%20Containers%20on%20a%20Ship.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-containers-on-a-ship/description/

impl Solution {
    pub fn max_containers(n: i32, w: i32, max_weight: i32) -> i32 {
        (max_weight.cast_unsigned() / w.cast_unsigned())
            .min(n.cast_unsigned().pow(2))
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3492](https://leetcode.cn/problems/maximum-containers-on-a-ship/description/) · [LeetCode #3492](https://leetcode.com/problems/maximum-containers-on-a-ship/description/)。
