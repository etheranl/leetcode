# [3200. 三角形的最大高度 (Maximum Height of a Triangle)](https://leetcode.cn/problems/maximum-height-of-a-triangle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-height-of-a-triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-height-of-a-triangle/description/) | 源码：[JavaScript](./3200%20Maximum%20Height%20of%20a%20Triangle.js) · [Go](./3200%20Maximum%20Height%20of%20a%20Triangle.go) · [Rust](./3200%20Maximum%20Height%20of%20a%20Triangle.rs)

## 题目描述

<p>给你两个整数 <code>red</code> 和 <code>blue</code>，分别表示红色球和蓝色球的数量。你需要使用这些球来组成一个三角形，满足第 1 行有 1 个球，第 2 行有 2 个球，第 3 行有 3 个球，依此类推。</p>

<p>每一行的球必须是 <strong>相同 </strong>颜色，且相邻行的颜色必须<strong> 不同</strong>。</p>

<p>返回可以实现的三角形的 <strong>最大 </strong>高度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">red = 2, blue = 4</span></p>

<p><strong>输出：</strong> 3</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/brb.png" style="width: 300px; height: 240px; padding: 10px;" /></p>

<p>上图显示了唯一可能的排列方式。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">red = 2, blue = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/br.png" style="width: 150px; height: 135px; padding: 10px;" /><br />
上图显示了唯一可能的排列方式。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">red = 1, blue = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">red = 10, blue = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/br.png" style="width: 150px; height: 135px; padding: 10px;" /><br />
上图显示了唯一可能的排列方式。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= red, blue &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 高度为 $h$ 时需消耗 $h(h+1)/2$ 个球，故 $h$ 至多为 $O(\sqrt{\textit{red}+\textit{blue}})$。在 $1\le \textit{red},\textit{blue}\le 100$ 下即便枚举高度与每行着色，规模也可接受，但相邻行必须异色，整座三角形的着色由第一行唯一决定。
>
> 因此只需枚举第一行取红或取蓝，再按行长 $1,2,\ldots$ 交替扣减对应颜色的剩余数量。若当前行所需个数已超过该色存量则停止，并在两种起点中取最大可行行数。异或翻转下标即可在常数空间内完成这一过程。

我们可以枚举第一行的颜色，然后模拟构造三角形，计算最大高度。

时间复杂度 $O(\sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 为红色球和蓝色球的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A triangle of height $h$ uses $h(h+1)/2$ balls, so $h$ is at most $O(\sqrt{\textit{red}+\textit{blue}})$. With $1\le \textit{red},\textit{blue}\le 100$ we could enumerate heights and row colors, yet adjacent rows must differ, so the whole coloring is fixed once the first row is chosen.
>
> It therefore suffices to try red-first and blue-first, then subtract $1,2,\ldots$ balls from the two colors in alternation. Stop when the next row exceeds the remaining count of that color, and keep the larger feasible height. Flipping the color index by XOR keeps the simulation in constant extra space.

We can enumerate the color of the first row, then simulate the construction of the triangle, calculating the maximum height.

The time complexity is $O(\sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the number of red and blue balls.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入红球数 red 与蓝球数 blue"]) --> A["枚举首行起始颜色 k ∈ {0, 1}"]
    A --> B["按层号 i = 1, 2... 逐层尝试放置"]
    B --> C{"当前颜色余量 c[j] ≥ i?"}
    C -->|"是"| D["扣减 c[j] -= i, 更新最大高度并切换颜色 j ^= 1"]
    C -->|"否"| E["结束当前起点模拟"]
    D --> B
    E --> Z(["取两种起点的最大高度返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3200 Maximum Height of a Triangle.js](./3200%20Maximum%20Height%20of%20a%20Triangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-height-of-a-triangle/description/
 */

/**
 * @param {number} red
 * @param {number} blue
 * @return {number}
 */
function maxHeightOfTriangle(red, blue) {
    let ans = 0;
    for(let k = 0; k < 2; ++k){
        const c = [
            red,
            blue
        ];
        for(let i = 1, j = k; i <= c[j]; ++i, j ^= 1){
            c[j] -= i;
            ans = Math.max(ans, i);
        }
    }
    return ans;
}
```

### Go

> 源码：[3200 Maximum Height of a Triangle.go](./3200%20Maximum%20Height%20of%20a%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/maximum-height-of-a-triangle/description/

func maxHeightOfTriangle(red int, blue int) (ans int) {
	for k := 0; k < 2; k++ {
		c := [2]int{red, blue}
		for i, j := 1, k; i <= c[j]; i, j = i+1, j^1 {
			c[j] -= i
			ans = max(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[3200 Maximum Height of a Triangle.rs](./3200%20Maximum%20Height%20of%20a%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-height-of-a-triangle/description/

impl Solution {
    fn max_even_rows(x: u32) -> u32 {
        x.isqrt()
    }

    fn max_odd_rows(x: u32) -> u32 {
        ((x * 4 + 1).isqrt() - 1) / 2
    }

    fn get_max_rows(even_rows: u32, odd_rows: u32) -> u32 {
        if odd_rows < even_rows {
            odd_rows * 2 + 1
        } else {
            even_rows * 2
        }
    }

    pub fn max_height_of_triangle(red: i32, blue: i32) -> i32 {
        let red = red.cast_unsigned();
        let blue = blue.cast_unsigned();
        let red_even_rows = Self::max_even_rows(red);
        let red_odd_rows = Self::max_odd_rows(red);
        let blue_even_rows = Self::max_even_rows(blue);
        let blue_odd_rows = Self::max_odd_rows(blue);

        Self::get_max_rows(red_even_rows, blue_odd_rows)
            .max(Self::get_max_rows(blue_even_rows, red_odd_rows))
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3200](https://leetcode.cn/problems/maximum-height-of-a-triangle/description/) · [LeetCode #3200](https://leetcode.com/problems/maximum-height-of-a-triangle/description/)。
