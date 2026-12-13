# [755. 倒水 (Pour Water) 🔒](https://leetcode.cn/problems/pour-water/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/pour-water/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pour-water/description/) | 源码：[JavaScript](./755%20Pour%20Water.js) · [Go](./755%20Pour%20Water.go) · [Rust](./755%20Pour%20Water.rs)

## 题目描述

<p>给定一个地形高度图，用一个整数数组 <code>heights</code> 表示，其中 <code>heights[i]</code> 表示索引 <code>i</code> 处的地形高度。每个位置的宽度为 <code>1</code>。同时给定两个整数 <code>volume</code> 和 <code>k</code>，表示有 <code>volume</code> 单位的水将落在索引 <code>k</code> 处。</p>

<p>水首先落在索引 <code>k</code> 处，并停留在该位置当前的最高高度（地形或已有水）之上。然后，它会按照以下规则流动：</p>

<ul>
	<li>如果水滴向左移动最终会下降，则向左移动。</li>
	<li>否则，如果水滴向右移动最终会下降，则向右移动。</li>
	<li>否则，停留在当前位置并堆积。</li>
</ul>

<p>这里，“<strong>最终会下降</strong>”指的是水滴如果沿该方向移动，最终会到达一个更低的高度位置。这里的“高度”是指地形高度加上该位置已有的水量。</p>

<p>可以假设数组两侧边界之外是无限高的地形。此外，每一单位水必须完全位于某一个格子中，不会被均匀分散到多个格子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pour11-grid.jpg" style="width: 450px; height: 303px;" />
<pre>
<strong>输入：</strong>heights = [2,1,1,2,1,2,2], V = 4, K = 3
<strong>输出：</strong>[2,2,2,3,2,2,2]
<strong>解释：</strong>
第一个水滴降落在索引 K = 3 上。当向左或向右移动时，水可以移动到相同或更低的高度。（从水平上看，意思是该列的地形高度加上水的高度）
由于向左移动可以最终下落，因此向左移动。（一个水滴 “下落” 的意思是可以相比之前可以进入更低的高度）
由于向左移动不会使其降落，所以停在该位置上。
<img alt="" src="./images/pour12-grid.jpg" style="width: 400px; height: 269px;" />
下一个水滴降落在索引 K = 3 上。由于新水滴向左移动可以最终下落，因此向左移动。注意水滴仍然是优先选择向左移动，尽管可以向右移动（而且向右移动可以下落更快）
<img alt="" src="./images/pour13-grid.jpg" style="width: 400px; height: 269px;" />
经过刚才的阶段后，第三个水滴下落。由于向左移动不会最终下落，因此尝试向右移动。由于向右移动可以最终下落，因此向右移动。
<img alt="" src="./images/pour14-grid.jpg" style="width: 400px; height: 269px;" />
最终，第四个水滴下落。由于向左移动不会最终下落，因此尝试向右移动。由于向右移动不会最终下落，因此停在当前位置：
<img alt="" src="./images/pour15-grid.jpg" style="width: 400px; height: 269px;" />
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>heights = [1,2,3,4], V = 2, K = 2
<strong>输出：</strong>[2,3,3,4]
<strong>解释：</strong>
最后的水滴落在索引 1 位置，因为继续向左移动不会使其下降到更低的高度。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>heights = [3,1,3], V = 5, K = 1
<strong>输出：</strong>[4,4,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= heights.length &lt;= 100</code></li>
	<li><code>0 &lt;= heights[i] &lt;= 99</code></li>
	<li><code>0 &lt;= volume &lt;= 2000</code></li>
	<li><code>0 &lt;= k &lt; heights.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 从下标 $k$ 逐滴倒水，每滴先尽量向左流到更低处，否则向右，再否则停在 $k$。高度与滴数都不大，按滴模拟。
>
> 向某一侧走时，只能走到高度不超过当前的位置，并记下严格更低的最远（实际是最左侧/最右侧的谷底）位置。
>
> 先试 $d=-1$ 再试 $d=1$，找到 $j\ne k$ 则该处加一；两侧都不动则 $\textit{heights}[k]$ 加一。

我们可以模拟每一单位的水滴下落的过程，每次下落时，我们首先尝试向左移动，如果可以移动到更低的高度，则移动到最低的高度处；如果不能移动到更低的高度，则尝试向右移动，如果可以移动到更低的高度，则移动到最低的高度处；如果不能移动到更低的高度，则在当前位置上升。

时间复杂度 $O(vn)$，空间复杂度 $O(1)$。其中 $v$ 和 $n$ 分别是水滴的数量和高度数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Drop water at index $k$, one unit at a time: flow left to a lower valley if possible, else right, else stay. Heights and volume are small.
>
> A walk in direction $d$ may continue while the next bar is not higher, remembering the last strictly lower index—the valley floor.
>
> Try $d=-1$ then $d=1$; increment that $j$ if it moved, otherwise increment $k$.

We can simulate the process of each unit of water dropping. Each time a drop falls, we first try to move left. If it can move to a lower height, it moves to the lowest height; if it cannot move to a lower height, we try to move right. If it can move to a lower height, it moves to the lowest height; if it cannot move to a lower height, it rises at the current position.

The time complexity is $O(vn)$, and the space complexity is $O(1)$, where $v$ and $n$ are the number of water drops and the length of the height array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入地形 heights, volume, k"]) --> A{"剩余水滴 volume 大于 0?"}
    A -->|"是"| B["从 k 优先向左在高度不升前提下找最低位 j"]
    B --> C{"左侧找到更低处 j ≠ k?"}
    C -->|"是"| D["该位置高度加 1 并进入下一滴"]
    C -->|"否"| E["同理向右找更低处，若仍无则 heights[k] 加 1"]
    D --> A
    E --> A
    A -->|"否"| Z(["返回最终 heights"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[755 Pour Water.js](./755%20Pour%20Water.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pour-water/description/
 */

function pourWater(heights, volume, k) {
    while(volume-- > 0){
        let find = false;
        for(let d = -1; d < 2 && !find; d += 2){
            let i = k, j = k;
            while(i + d >= 0 && i + d < heights.length && heights[i + d] <= heights[i]){
                if (heights[i + d] < heights[i]) {
                    j = i + d;
                }
                i += d;
            }
            if (j !== k) {
                find = true;
                ++heights[j];
            }
        }
        if (!find) {
            ++heights[k];
        }
    }
    return heights;
}
```

### Go

> 源码：[755 Pour Water.go](./755%20Pour%20Water.go)

```go
// @desc see:https://leetcode.com/problems/pour-water/description/

func pourWater(heights []int, volume int, k int) []int {
	for ; volume > 0; volume-- {
		find := false
		for _, d := range [2]int{-1, 1} {
			i, j := k, k
			for i+d >= 0 && i+d < len(heights) && heights[i+d] <= heights[i] {
				if heights[i+d] < heights[i] {
					j = i + d
				}
				i += d
			}
			if j != k {
				find = true
				heights[j]++
				break
			}
		}
		if !find {
			heights[k]++
		}
	}
	return heights
}
```

### Rust

> 源码：[755 Pour Water.rs](./755%20Pour%20Water.rs)

```rust
// @desc see:https://leetcode.com/problems/pour-water/description/

impl Solution {
    pub fn pour_water(mut heights: Vec<i32>, v: i32, k: i32) -> Vec<i32> {
        for _ in 0..v {
            let mut cur = k as usize;
            while cur > 0 && heights[cur] >= heights[cur - 1] {
                cur -= 1;
            }
            while cur < heights.len() - 1 && heights[cur] >= heights[cur + 1] {
                cur += 1;
            }
            while cur > k as usize && heights[cur] >= heights[cur - 1] {
                cur -= 1;
            }
            heights[cur] += 1;
        }
        heights
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #755](https://leetcode.cn/problems/pour-water/description/) · [LeetCode #755](https://leetcode.com/problems/pour-water/description/)。
