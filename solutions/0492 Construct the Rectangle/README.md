# [492. 构造矩形 (Construct the Rectangle)](https://leetcode.cn/problems/construct-the-rectangle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-the-rectangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-the-rectangle/description/) | 源码：[JavaScript](./492%20Construct%20the%20Rectangle.js) · [Go](./492%20Construct%20the%20Rectangle.go) · [Rust](./492%20Construct%20the%20Rectangle.rs)

## 题目描述

<p>作为一位web开发者， 懂得怎样去规划一个页面的尺寸是很重要的。 所以，现给定一个具体的矩形页面面积，你的任务是设计一个长度为 L 和宽度为 W 且满足以下要求的矩形的页面。要求：</p>

<ol>
	<li>你设计的矩形页面必须等于给定的目标面积。</li>
	<li>宽度 <code>W</code>&nbsp;不应大于长度 <code>L</code> ，换言之，要求 <code>L &gt;= W </code>。</li>
	<li>长度 <code>L</code> 和宽度 <code>W</code>&nbsp;之间的差距应当尽可能小。</li>
</ol>

<p>返回一个&nbsp;<em>数组</em>&nbsp;<code>[L, W]</code>，其中 <em><code>L</code> 和 <code>W</code> 是你按照顺序设计的网页的长度和宽度</em>。<br />
&nbsp;</p>

<p><strong>示例1：</strong></p>

<pre>
<strong>输入:</strong> 4
<strong>输出:</strong> [2, 2]
<strong>解释:</strong> 目标面积是 4， 所有可能的构造方案有 [1,4], [2,2], [4,1]。
但是根据要求2，[1,4] 不符合要求; 根据要求3，[2,2] 比 [4,1] 更能符合要求. 所以输出长度 L 为 2， 宽度 W 为 2。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> area = 37
<strong>输出:</strong> [37,1]
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> area = 122122
<strong>输出:</strong> [427,286]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= area &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 面积固定，要求 $L\ge W$ 且 $L-W$ 最小，即尽量接近正方形。从 $1$ 扫到 $\textit{area}$ 找因子偏慢。
>
> 从 $W=\lfloor\sqrt{\textit{area}}\rfloor$ 向下找能整除的 $W$，则 $L=\textit{area}/W$ 自动不小于 $W$，差值最小。
>
> 从平方根向下保证第一组因子就是最接近的一对。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The area is fixed; we want $L\ge W$ with $L-W$ minimized, i.e. a near-square. Scanning every divisor from $1$ is slower than needed.
>
> Start at $W=\lfloor\sqrt{\textit{area}}\rfloor$ and decrease until $W$ divides the area. Then $L=\textit{area}/W$ is at least $W$ and the gap is the smallest possible.
>
> Coming down from the square root makes the first factor pair the closest one.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标面积 area"]) --> A["初始化宽 W = floor(sqrt(area))"]
    A --> B{"area % W == 0?"}
    B -->|"否"| C["W 减 1"]
    C --> B
    B -->|"是"| D(["返回 [area / W, W]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[492 Construct the Rectangle.js](./492%20Construct%20the%20Rectangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-the-rectangle/description/
 */

/**
 * @param {number} area
 * @return {number[]}
 */
var constructRectangle = function (area) {
  let w = Math.floor(Math.sqrt(area));
  while (area % w !== 0) w--;
  return [area / w, w];
};
```

### Go

> 源码：[492 Construct the Rectangle.go](./492%20Construct%20the%20Rectangle.go)

```go
// @desc see:https://leetcode.com/problems/construct-the-rectangle/description/

func constructRectangle(area int) []int {
	w := int(math.Sqrt(float64(area)))
	for area%w != 0 {
		w--
	}
	return []int{area / w, w}
}
```

### Rust

> 源码：[492 Construct the Rectangle.rs](./492%20Construct%20the%20Rectangle.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-the-rectangle/description/

impl Solution {
    pub fn construct_rectangle(area: i32) -> Vec<i32> {
        (f64::from(area).sqrt().ceil() as _..area)
            .find(|length| area % length == 0)
            .map_or_else(|| [area, 1], |length| [length, area / length])
            .to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #492](https://leetcode.cn/problems/construct-the-rectangle/description/) · [LeetCode #492](https://leetcode.com/problems/construct-the-rectangle/description/)。
