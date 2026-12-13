# [1725. 可以形成最大正方形的矩形数目 (Number Of Rectangles That Can Form The Largest Square)](https://leetcode.cn/problems/number-of-rectangles-that-can-form-the-largest-square/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-rectangles-that-can-form-the-largest-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/description/) | 源码：[JavaScript](./1725%20Number%20Of%20Rectangles%20That%20Can%20Form%20The%20Largest%20Square.js) · [Go](./1725%20Number%20Of%20Rectangles%20That%20Can%20Form%20The%20Largest%20Square.go) · [Rust](./1725%20Number%20Of%20Rectangles%20That%20Can%20Form%20The%20Largest%20Square.rs)

## 题目描述

<p>给你一个数组 <code>rectangles</code> ，其中 <code>rectangles[i] = [l<sub>i</sub>, w<sub>i</sub>]</code> 表示第 <code>i</code> 个矩形的长度为 <code>l<sub>i</sub></code> 、宽度为 <code>w<sub>i</sub></code> 。</p>

<p>如果存在 <code>k</code> 同时满足 <code>k <= l<sub>i</sub></code> 和 <code>k <= w<sub>i</sub></code> ，就可以将第 <code>i</code> 个矩形切成边长为 <code>k</code> 的正方形。例如，矩形 <code>[4,6]</code> 可以切成边长最大为 <code>4</code> 的正方形。</p>

<p>设 <code>maxLen</code> 为可以从矩形数组 <code>rectangles</code> 切分得到的 <strong>最大正方形</strong> 的边长。</p>

<p>请你统计有多少个矩形能够切出边长为<em> </em><code>maxLen</code> 的正方形，并返回矩形 <strong>数目</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rectangles = [[5,8],[3,9],[5,12],[16,5]]
<strong>输出：</strong>3
<strong>解释：</strong>能从每个矩形中切出的最大正方形边长分别是 [5,3,5,5] 。
最大正方形的边长为 5 ，可以由 3 个矩形切分得到。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rectangles = [[2,3],[3,7],[4,3],[3,7]]
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= rectangles.length <= 1000</code></li>
	<li><code>rectangles[i].length == 2</code></li>
	<li><code>1 <= l<sub>i</sub>, w<sub>i</sub> <= 10<sup>9</sup></code></li>
	<li><code>l<sub>i</sub> != w<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 每个矩形能切出的最大正方形边长为 $\min(l,w)$。要统计能达到全局最大边长的矩形个数。
>
> 一遍扫描维护当前最大边长 $mx$ 及其出现次数：发现更大边长则重置计数，相等则累加。不必单独再扫一遍。

我们定义一个变量 $\textit{ans}$ 来记录当前最大边长的正方形的个数，定义另一个变量 $mx$ 来记录当前最大的边长。

遍历数组 $\textit{rectangles}$，对于每个矩形 $[l, w]$，我们取 $x = \min(l, w)$，如果 $mx < x$，说明我们找到了一个更大的边长，此时我们将 $mx$ 更新为 $x$，并将 $\textit{ans}$ 更新为 $1$；如果 $mx = x$，说明我们找到了一个和当前最大边长相同的边长，此时我们将 $\textit{ans}$ 增加 $1$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{rectangles}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The largest square from a rectangle has side $\min(l,w)$. We need how many rectangles attain the global maximum side.
>
> One scan keeps the current maximum $mx$ and its count: reset on a larger side, increment on a tie. A second pass is unnecessary.

We define a variable $\textit{ans}$ to record the count of squares with the current maximum side length, and another variable $mx$ to record the current maximum side length.

We traverse the array $\textit{rectangles}$. For each rectangle $[l, w]$, we take $x = \min(l, w)$. If $mx < x$, it means we have found a larger side length, so we update $mx$ to $x$ and update $\textit{ans}$ to $1$. If $mx = x$, it means we have found a side length equal to the current maximum side length, so we increase $\textit{ans}$ by $1$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{rectangles}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形数组 rectangles"]) --> A["初始化最大边长 mx = 0，数量 ans = 0"]
    A --> B["遍历每个矩形 [l, w]，计算最大正方形边长 x = min(l, w)"]
    B --> C{"比较 x 与 mx"}
    C -->|"x 大于 mx"| D["更新 mx = x，重置 ans = 1"]
    C -->|"x == mx"| E["累加计数 ans++"]
    C -->|"x 小于 mx"| B
    D --> B
    E --> B
    B --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1725 Number Of Rectangles That Can Form The Largest Square.js](./1725%20Number%20Of%20Rectangles%20That%20Can%20Form%20The%20Largest%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/description/
 */

/**
 * @param {number[][]} rectangles
 * @return {number}
 */
function countGoodRectangles(rectangles) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const [l, w] of rectangles){
        const x = Math.min(l, w);
        if (mx < x) {
            mx = x;
            ans = 1;
        } else if (mx === x) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1725 Number Of Rectangles That Can Form The Largest Square.go](./1725%20Number%20Of%20Rectangles%20That%20Can%20Form%20The%20Largest%20Square.go)

```go
// @desc see:https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/description/

func countGoodRectangles(rectangles [][]int) (ans int) {
	mx := 0
	for _, e := range rectangles {
		x := min(e[0], e[1])
		if mx < x {
			mx = x
			ans = 1
		} else if mx == x {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1725 Number Of Rectangles That Can Form The Largest Square.rs](./1725%20Number%20Of%20Rectangles%20That%20Can%20Form%20The%20Largest%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/description/

use std::cmp::Ordering;

impl Solution {
    pub fn count_good_rectangles(rectangles: Vec<Vec<i32>>) -> i32 {
        let mut max_length = 0;
        let mut count = 0;

        for rectangle in rectangles {
            let [length, width] = rectangle.try_into().ok().unwrap();
            let min_length = length.min(width);

            match min_length.cmp(&max_length) {
                Ordering::Less => {}
                Ordering::Equal => count += 1,
                Ordering::Greater => {
                    max_length = min_length;
                    count = 1;
                }
            }
        }

        count
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1725](https://leetcode.cn/problems/number-of-rectangles-that-can-form-the-largest-square/description/) · [LeetCode #1725](https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/description/)。
