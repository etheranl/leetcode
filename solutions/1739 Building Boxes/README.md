# [1739. 放置盒子 (Building Boxes)](https://leetcode.cn/problems/building-boxes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/building-boxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/building-boxes/description/) | 源码：[JavaScript](./1739%20Building%20Boxes.js) · [Go](./1739%20Building%20Boxes.go) · [Rust](./1739%20Building%20Boxes.rs)

## 题目描述

<p>有一个立方体房间，其长度、宽度和高度都等于 <code>n</code> 个单位。请你在房间里放置 <code>n</code> 个盒子，每个盒子都是一个单位边长的立方体。放置规则如下：</p>

<ul>
	<li>你可以把盒子放在地板上的任何地方。</li>
	<li>如果盒子 <code>x</code> 需要放置在盒子 <code>y</code> 的顶部，那么盒子 <code>y</code> 竖直的四个侧面都 <strong>必须</strong> 与另一个盒子或墙相邻。</li>
</ul>

<p>给你一个整数 <code>n</code> ，返回接触地面的盒子的 <strong>最少</strong> 可能数量<em>。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/3-boxes.png" style="width: 135px; height: 143px;" /></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>3
<strong>解释：</strong>上图是 3 个盒子的摆放位置。
这些盒子放在房间的一角，对应左侧位置。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/4-boxes.png" style="width: 135px; height: 179px;" /></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>3
<strong>解释：</strong>上图是 3 个盒子的摆放位置。
这些盒子放在房间的一角，对应左侧位置。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/10-boxes.png" style="width: 271px; height: 257px;" /></p>

<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>6
<strong>解释：</strong>上图是 10 个盒子的摆放位置。
这些盒子放在房间的一角，对应后方位置。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学规律

> **思考**
>
> 盒子堆在墙角呈阶梯，上层盒子要求下方四面被支撑。要使触地盒子尽量少，应先堆满尽可能高的正四面体状阶梯。
>
> 第 $k$ 层若摆满，个数为 $1+\cdots+k$。先累加完整层直到不能再加一整层，再在底层按 $1,2,3,\ldots$ 补剩余盒子，每补一批触地数加一。

根据题目描述，层数最高的盒子需要放在墙角，并且盒子的摆放呈阶梯状，这样可以使得接触地面的盒子数量最少。

假设盒子摆放 $k$ 层，从上到下，每一层如果摆满，那么个数分别是 $1, 1+2, 1+2+3, \cdots, 1+2+\cdots+k$。

如果此时盒子还有剩余，那么可以从最低一层继续摆放，假设摆放 $i$ 个，那么累计可摆放的盒子个数为 $1+2+\cdots+i$。

时间复杂度 $O(\sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的盒子数量。

## Solution Explanation (English)

### Solution 1: Mathematical Rule

> **Thinking**
>
> Boxes stack in a corner as a staircase; an upper box needs all four sides supported. Minimizing ground boxes means filling the tallest complete tetrahedral pile first.
>
> A full layer $k$ holds $1+\cdots+k$ boxes. Add complete layers while possible, then place the remainder on the ground in groups of $1,2,3,\ldots$, incrementing the ground count each time.

According to the problem description, the box with the highest number of layers needs to be placed in the corner of the wall, and the arrangement of the boxes is in a step-like shape, which can minimize the number of boxes touching the ground.

Assume that the boxes are arranged in $k$ layers. From top to bottom, if each layer is filled, then the number of boxes in each layer is $1, 1+2, 1+2+3, \cdots, 1+2+\cdots+k$.

If there are still remaining boxes at this point, they can continue to be placed from the lowest layer. Assume that $i$ boxes are placed, then the cumulative number of boxes that can be placed is $1+2+\cdots+i$.

The time complexity is $O(\sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the number of boxes given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入盒子总数 n"]) --> A["当 n 小于 4 时直接返回 n"]
    A --> B["逐层累加完整正四面体阶梯直到下一层会超过 n"]
    B --> C["计算剩余盒子 remaining = n - totalBoxes"]
    C --> D["在底层按 1, 2, 3... 补齐 remaining，每步底面计数加 1"]
    D --> Z(["返回总触地盒子数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1739 Building Boxes.js](./1739%20Building%20Boxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/building-boxes/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var minimumBoxes = function(n) {
  if (n < 4) return n;

  let baseSize = 0;
  let totalBoxes = 0;
  const triangular = k => k * (k + 1) / 2;

  while (totalBoxes + triangular(baseSize + 1) <= n) {
    baseSize++;
    totalBoxes += triangular(baseSize);
  }

  const remaining = n - totalBoxes;
  let extraFloor = 0;

  while (triangular(extraFloor) < remaining) extraFloor++;

  return triangular(baseSize) + extraFloor;
};
```

### Go

> 源码：[1739 Building Boxes.go](./1739%20Building%20Boxes.go)

```go
// @desc see:https://leetcode.com/problems/building-boxes/description/

func minimumBoxes(n int) int {
	s, k := 0, 1
	for s+k*(k+1)/2 <= n {
		s += k * (k + 1) / 2
		k++
	}
	k--
	ans := k * (k + 1) / 2
	k = 1
	for s < n {
		ans++
		s += k
		k++
	}
	return ans
}
```

### Rust

> 源码：[1739 Building Boxes.rs](./1739%20Building%20Boxes.rs)

```rust
// @desc see:https://leetcode.com/problems/building-boxes/description/

// See <https://leetcode.com/problems/building-boxes/discuss/1288308/C%2B%2B-O(1)-~0ms-no-loop-math-solution-with-detailed-explanation>.

impl Solution {
    pub fn minimum_boxes(n: i32) -> i32 {
        let mut n = u64::from(n.cast_unsigned());

        #[expect(clippy::cast_precision_loss, reason = "optimal")]
        let mut h = ((n * 6) as f64).cbrt() as u64;

        let mut full_box_count = h * (h + 1) * (h + 2) / 6;

        if full_box_count > n {
            h -= 1;
            full_box_count = h * (h + 1) * (h + 2) / 6;
        }

        let base_count = h * (h + 1) / 2;

        n -= full_box_count;

        let mut extra_count = (n * 2).isqrt();

        if extra_count * (extra_count + 1) / 2 < n {
            extra_count += 1;
        }

        (base_count + extra_count) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1739](https://leetcode.cn/problems/building-boxes/description/) · [LeetCode #1739](https://leetcode.com/problems/building-boxes/description/)。
