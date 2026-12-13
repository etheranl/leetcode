# [3218. 切蛋糕的最小总开销 I (Minimum Cost for Cutting Cake I)](https://leetcode.cn/problems/minimum-cost-for-cutting-cake-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-for-cutting-cake-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/description/) | 源码：[JavaScript](./3218%20Minimum%20Cost%20for%20Cutting%20Cake%20I.js) · [Go](./3218%20Minimum%20Cost%20for%20Cutting%20Cake%20I.go) · [Rust](./3218%20Minimum%20Cost%20for%20Cutting%20Cake%20I.rs)

## 题目描述

<p>有一个&nbsp;<code>m x n</code>&nbsp;大小的矩形蛋糕，需要切成&nbsp;<code>1 x 1</code>&nbsp;的小块。</p>

<p>给你整数&nbsp;<code>m</code>&nbsp;，<code>n</code>&nbsp;和两个数组：</p>

<ul>
	<li><code>horizontalCut</code> 的大小为&nbsp;<code>m - 1</code>&nbsp;，其中&nbsp;<code>horizontalCut[i]</code>&nbsp;表示沿着水平线 <code>i</code>&nbsp;切蛋糕的开销。</li>
	<li><code>verticalCut</code> 的大小为&nbsp;<code>n - 1</code>&nbsp;，其中&nbsp;<code>verticalCut[j]</code>&nbsp;表示沿着垂直线&nbsp;<code>j</code>&nbsp;切蛋糕的开销。</li>
</ul>

<p>一次操作中，你可以选择任意不是&nbsp;<code>1 x 1</code>&nbsp;大小的矩形蛋糕并执行以下操作之一：</p>

<ol>
	<li>沿着水平线&nbsp;<code>i</code>&nbsp;切开蛋糕，开销为&nbsp;<code>horizontalCut[i]</code>&nbsp;。</li>
	<li>沿着垂直线&nbsp;<code>j</code>&nbsp;切开蛋糕，开销为&nbsp;<code>verticalCut[j]</code>&nbsp;。</li>
</ol>

<p>每次操作后，这块蛋糕都被切成两个独立的小蛋糕。</p>

<p>每次操作的开销都为最开始对应切割线的开销，并且不会改变。</p>

<p>请你返回将蛋糕全部切成&nbsp;<code>1 x 1</code>&nbsp;的蛋糕块的&nbsp;<strong>最小</strong>&nbsp;总开销。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>m = 3, n = 2, horizontalCut = [1,3], verticalCut = [5]</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/ezgifcom-animated-gif-maker-1.gif" style="width: 280px; height: 320px;" /></p>

<ul>
	<li>沿着垂直线 0 切开蛋糕，开销为 5 。</li>
	<li>沿着水平线 0 切开&nbsp;<code>3 x 1</code>&nbsp;的蛋糕块，开销为 1 。</li>
	<li>沿着水平线 0 切开 <code>3 x 1</code>&nbsp;的蛋糕块，开销为 1 。</li>
	<li>沿着水平线 1 切开 <code>2 x 1</code>&nbsp;的蛋糕块，开销为 3 。</li>
	<li>沿着水平线 1 切开 <code>2 x 1</code>&nbsp;的蛋糕块，开销为 3 。</li>
</ul>

<p>总开销为&nbsp;<code>5 + 1 + 1 + 3 + 3 = 13</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>m = 2, n = 2, horizontalCut = [7], verticalCut = [4]</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>沿着水平线 0 切开蛋糕，开销为 7 。</li>
	<li>沿着垂直线 0 切开&nbsp;<code>1 x 2</code>&nbsp;的蛋糕块，开销为 4 。</li>
	<li>沿着垂直线 0 切开&nbsp;<code>1 x 2</code>&nbsp;的蛋糕块，开销为 4 。</li>
</ul>

<p>总开销为&nbsp;<code>7 + 4 + 4 = 15</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 20</code></li>
	<li><code>horizontalCut.length == m - 1</code></li>
	<li><code>verticalCut.length == n - 1</code></li>
	<li><code>1 &lt;= horizontalCut[i], verticalCut[i] &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 横切与纵切的费用会乘上当前已切开的块数，越晚切乘数越大。 $m,n\le 20$，状压或记忆化搜索可以过，但最优策略有更简单的序。
>
> 费用大的刀应尽早切，以乘上较小的块数。将两条费用数组降序，双指针每次取当前更大的一刀：横切乘已有竖块数 $v$，纵切乘已有横块数 $h$，并更新对应块数。贪心序与模拟一致。

对于一个位置，越早切，所需要切的次数越少，因此，显然是开销越大的位置越早切。

所以，我们可以对数组 $\textit{horizontalCut}$ 和 $\textit{verticalCut}$ 按照从大到小的顺序排序，然后使用两个指针 $i$ 和 $j$ 分别指向 $\textit{horizontalCut}$ 和 $\textit{verticalCut}$ 的开销，每次选择开销较大的位置进行切割，同时更新对应的行数和列数。

每次在水平方向上切割时，如果此前列数为 $v$，那么此次的开销为 $\textit{horizontalCut}[i] \times v$，然后行数 $h$ 加一；同理，每次在垂直方向上切割时，如果此前行数为 $h$，那么此次的开销为 $\textit{verticalCut}[j] \times h$，然后列数 $v$ 加一。

最后，当 $i$ 和 $j$ 都到达末尾时，返回总开销即可。

时间复杂度 $O(m \log m + n \log n)$，空间复杂度 $O(\log m + \log n)$。其中 $m$ 和 $n$ 分别为 $\textit{horizontalCut}$ 和 $\textit{verticalCut}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> Each cut is multiplied by how many pieces already exist in the other direction, so later cuts cost more. $m,n\le 20$ would allow DP, but the optimum has a simple order.
>
> Expensive cuts should happen early, while the multiplier is still small. Sort both cost arrays descending and always take the currently larger cut: a horizontal cut multiplies by the vertical piece count $v$, a vertical cut by $h$, then update that count. The greedy order matches the simulation.

For a given position, the earlier you cut, the fewer cuts are needed, so it is clear that positions with higher costs should be cut earlier.

Therefore, we can sort the arrays $\textit{horizontalCut}$ and $\textit{verticalCut}$ in descending order, and then use two pointers $i$ and $j$ to point to the costs in $\textit{horizontalCut}$ and $\textit{verticalCut}$, respectively. Each time, we choose the position with the larger cost to cut, while updating the corresponding number of rows and columns.

Each time a horizontal cut is made, if the number of columns before the cut was $v$, then the cost of this cut is $\textit{horizontalCut}[i] \times v$, and then the number of rows $h$ is incremented by one; similarly, each time a vertical cut is made, if the number of rows before the cut was $h$, then the cost of this cut is $\textit{verticalCut}[j] \times h$, and then the number of columns $v$ is incremented by one.

Finally, when both $i$ and $j$ reach the end, return the total cost.

The time complexity is $O(m \log m + n \log n)$, and the space complexity is $O(\log m + \log n)$, where $m$ and $n$ are the lengths of $\textit{horizontalCut}$ and $\textit{verticalCut}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与横竖切割代价"]) --> A["将 horizontalCut 与 verticalCut 均降序排序"]
    A --> B["初始化块数 h=1, v=1 与双指针 i=0, j=0"]
    B --> C{"还有未切的边?"}
    C -->|"是"| D{"当前横切代价 ≥ 当前纵切代价?"}
    D -->|"是"| E["累加 hCut[i] * v, 令 h += 1, i += 1"]
    D -->|"否"| F["累加 vCut[j] * h, 令 v += 1, j += 1"]
    E --> C
    F --> C
    C --> Z(["切完所有边返回最小总开销"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3218 Minimum Cost for Cutting Cake I.js](./3218%20Minimum%20Cost%20for%20Cutting%20Cake%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} horizontalCut
 * @param {number[]} verticalCut
 * @return {number}
 */
function minimumCost(m, n, horizontalCut, verticalCut) {
    horizontalCut.sort((a, b)=>b - a);
    verticalCut.sort((a, b)=>b - a);
    let ans = 0;
    let [i, j] = [
        0,
        0
    ];
    let [h, v] = [
        1,
        1
    ];
    while(i < m - 1 || j < n - 1){
        if (j === n - 1 || i < m - 1 && horizontalCut[i] > verticalCut[j]) {
            ans += horizontalCut[i] * v;
            h++;
            i++;
        } else {
            ans += verticalCut[j] * h;
            v++;
            j++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3218 Minimum Cost for Cutting Cake I.go](./3218%20Minimum%20Cost%20for%20Cutting%20Cake%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/description/

func minimumCost(m int, n int, horizontalCut []int, verticalCut []int) (ans int) {
	sort.Sort(sort.Reverse(sort.IntSlice(horizontalCut)))
	sort.Sort(sort.Reverse(sort.IntSlice(verticalCut)))
	i, j := 0, 0
	h, v := 1, 1
	for i < m-1 || j < n-1 {
		if j == n-1 || (i < m-1 && horizontalCut[i] > verticalCut[j]) {
			ans += horizontalCut[i] * v
			h++
			i++
		} else {
			ans += verticalCut[j] * h
			v++
			j++
		}
	}
	return
}
```

### Rust

> 源码：[3218 Minimum Cost for Cutting Cake I.rs](./3218%20Minimum%20Cost%20for%20Cutting%20Cake%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/description/

impl Solution {
    pub fn minimum_cost(
        m: i32,
        n: i32,
        mut horizontal_cut: Vec<i32>,
        mut vertical_cut: Vec<i32>,
    ) -> i32 {
        horizontal_cut.sort();
        vertical_cut.sort();
        let (mut i, mut j) = ((m - 2) as isize, (n - 2) as isize);
        let (mut h, mut v) = (1, 1);
        let mut ans = 0;

        while i >= 0 || j >= 0 {
            if j < 0 || (i >= 0 && horizontal_cut[i as usize] > vertical_cut[j as usize]) {
                ans += horizontal_cut[i as usize] * v;
                i -= 1;
                h += 1;
            } else {
                ans += vertical_cut[j as usize] * h;
                j -= 1;
                v += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3218](https://leetcode.cn/problems/minimum-cost-for-cutting-cake-i/description/) · [LeetCode #3218](https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/description/)。
