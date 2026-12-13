# [2078. 两栋颜色不同且距离最远的房子 (Two Furthest Houses With Different Colors)](https://leetcode.cn/problems/two-furthest-houses-with-different-colors/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/two-furthest-houses-with-different-colors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-furthest-houses-with-different-colors/description/) | 源码：[JavaScript](./2078%20Two%20Furthest%20Houses%20With%20Different%20Colors.js) · [Go](./2078%20Two%20Furthest%20Houses%20With%20Different%20Colors.go) · [Rust](./2078%20Two%20Furthest%20Houses%20With%20Different%20Colors.rs)

## 题目描述

<p>街上有 <code>n</code> 栋房子整齐地排成一列，每栋房子都粉刷上了漂亮的颜色。给你一个下标从 <strong>0</strong> 开始且长度为 <code>n</code> 的整数数组 <code>colors</code> ，其中 <code>colors[i]</code> 表示第&nbsp; <code>i</code> 栋房子的颜色。</p>

<p>返回 <strong>两栋</strong> 颜色 <strong>不同</strong> 房子之间的 <strong>最大</strong> 距离。</p>

<p>第 <code>i</code> 栋房子和第 <code>j</code> 栋房子之间的距离是 <code>abs(i - j)</code> ，其中 <code>abs(x)</code> 是 <code>x</code> 的绝对值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1.png" style="width: 610px; height: 84px;" /></p>

<pre>
<strong>输入：</strong>colors = [<strong><em>1</em></strong>,1,1,<em><strong>6</strong></em>,1,1,1]
<strong>输出：</strong>3
<strong>解释：</strong>上图中，颜色 1 标识成蓝色，颜色 6 标识成红色。
两栋颜色不同且距离最远的房子是房子 0 和房子 3 。
房子 0 的颜色是颜色 1 ，房子 3 的颜色是颜色 6 。两栋房子之间的距离是 abs(0 - 3) = 3 。
注意，房子 3 和房子 6 也可以产生最佳答案。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2.png" style="width: 426px; height: 84px;" /></p>

<pre>
<strong>输入：</strong>colors = [<em><strong>1</strong></em>,8,3,8,<em><strong>3</strong></em>]
<strong>输出：</strong>4
<strong>解释：</strong>上图中，颜色 1 标识成蓝色，颜色 8 标识成黄色，颜色 3 标识成绿色。
两栋颜色不同且距离最远的房子是房子 0 和房子 4 。
房子 0 的颜色是颜色 1 ，房子 4 的颜色是颜色 3 。两栋房子之间的距离是 abs(0 - 4) = 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>colors = [<em><strong>0</strong></em>,<em><strong>1</strong></em>]
<strong>输出：</strong>1
<strong>解释：</strong>两栋颜色不同且距离最远的房子是房子 0 和房子 1 。
房子 0 的颜色是颜色 0 ，房子 1 的颜色是颜色 1 。两栋房子之间的距离是 abs(0 - 1) = 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n ==&nbsp;colors.length</code></li>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= colors[i] &lt;= 100</code></li>
	<li>生成的测试数据满足 <strong>至少 </strong>存在 2 栋颜色不同的房子</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> $n \le 100$，枚举所有异色对可行，但最优解必有一端在数组端点：若两端同色，则与该色不同的最左、最右房子分别与另一端组成候选。
>
> 先比较 $\textit{colors}[0]$ 与 $\textit{colors}[-1]$；相同则向内找到第一个异色下标，取较大跨度。

我们可以发现，如果第一栋房子和最后一栋房子颜色不同，那么它们之间的距离就是最大的距离，即 $n - 1$。

如果第一栋房子和最后一栋房子颜色相同，那么我们可以从左向右找到第一栋颜色不同的房子，记为 $i$，从右向左找到第一栋颜色不同的房子，记为 $j$，那么最大的距离就是 $\max(n - i - 1, j)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是房子的数量。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> $n \le 100$ allows all pairs, yet an optimum always uses an endpoint: if the two ends share a color, the farthest opposite-colored houses pair with the other end.
>
> Compare $\textit{colors}[0]$ and $\textit{colors}[-1]$; if equal, walk inward to the first different color and take the larger span.

We can observe that if the first and last houses have different colors, the maximum distance is $n - 1$.

If the first and last houses have the same color, we can scan from the left to find the first house with a different color (let its index be $i$), and scan from the right to find the first house with a different color (let its index be $j$). The maximum distance is then $\max(n - i - 1, j)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of houses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色数组 colors"]) --> A{"首尾颜色 colors[0] ≠ colors[n - 1]?"}
    A -->|"是"| B(["直接返回最大距离 n - 1"])
    A -->|"否"| C["从左向右找首个异色位置 i, 从右向左找首个异色位置 j"]
    C --> Z(["返回 max(n - 1 - i, j)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2078 Two Furthest Houses With Different Colors.js](./2078%20Two%20Furthest%20Houses%20With%20Different%20Colors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-furthest-houses-with-different-colors/description/
 */

/**
 * @param {number[]} colors
 * @return {number}
 */
function maxDistance(colors) {
    const n = colors.length;
    if (colors[0] !== colors[n - 1]) {
        return n - 1;
    }
    let [i, j] = [
        1,
        n - 2
    ];
    while(colors[i] === colors[0]){
        i++;
    }
    while(colors[j] === colors[0]){
        j--;
    }
    return Math.max(n - i - 1, j);
}
```

### Go

> 源码：[2078 Two Furthest Houses With Different Colors.go](./2078%20Two%20Furthest%20Houses%20With%20Different%20Colors.go)

```go
// @desc see:https://leetcode.com/problems/two-furthest-houses-with-different-colors/description/

func maxDistance(colors []int) int {
	n := len(colors)
	if colors[0] != colors[n-1] {
		return n - 1
	}
	i, j := 1, n-2
	for colors[i] == colors[0] {
		i++
	}
	for colors[j] == colors[0] {
		j--
	}
	return max(n-i-1, j)
}
```

### Rust

> 源码：[2078 Two Furthest Houses With Different Colors.rs](./2078%20Two%20Furthest%20Houses%20With%20Different%20Colors.rs)

```rust
// @desc see:https://leetcode.com/problems/two-furthest-houses-with-different-colors/description/

impl Solution {
    pub fn max_distance(colors: Vec<i32>) -> i32 {
        let n = colors.len();
        if colors[0] != colors[n - 1] {
            return (n - 1) as i32;
        }
        let mut i = 1;
        while colors[i] == colors[0] {
            i += 1;
        }
        let mut j = n - 2;
        while colors[j] == colors[0] {
            j -= 1;
        }
        std::cmp::max((n - i - 1) as i32, j as i32)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2078](https://leetcode.cn/problems/two-furthest-houses-with-different-colors/description/) · [LeetCode #2078](https://leetcode.com/problems/two-furthest-houses-with-different-colors/description/)。
