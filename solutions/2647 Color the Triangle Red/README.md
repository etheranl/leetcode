# [2647. 把三角形染成红色 (Color the Triangle Red) 🔒](https://leetcode.cn/problems/color-the-triangle-red/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/color-the-triangle-red/description/) · [LeetCode 英文题面](https://leetcode.com/problems/color-the-triangle-red/description/) | 源码：[JavaScript](./2647%20Color%20the%20Triangle%20Red.js) · [Go](./2647%20Color%20the%20Triangle%20Red.go) · [Rust](./2647%20Color%20the%20Triangle%20Red.rs)

## 题目描述

<p>现给定你一个整数 <code>n</code> 。考虑一个边长为 <code>n</code> 的等边三角形，被分成 <code>n<sup>2</sup></code> 个单位等边三角形。这个三角形有 <code>n</code> 个 <strong>从 1 开始编号</strong> 的行，其中第 <code>i</code> 行有 <code>2i - 1</code> 个单位等边三角形。</p>

<p>第 <code>i</code> 行的三角形也是&nbsp;<strong>从 1 开始编号&nbsp;</strong>的，其坐标从 <code>(i, 1)</code> 到 <code>(i, 2i - 1)</code>&nbsp;。下面的图像显示了一个边长为 <code>4</code> 的三角形及其三角形的索引。</p>
<img alt="" src="./images/triangle4.jpg" style="width: 402px; height: 242px;" />
<p>如果两个三角形 <strong>共享一条边</strong> ，则它们是 <strong>相邻</strong> 的。例如：</p>

<ul>
	<li>三角形 <code>(1,1)</code> 和 <code>(2,2)</code> 是相邻的。</li>
	<li>三角形 <code>(3,2)</code> 和 <code>(3,3)</code> 是相邻的。</li>
	<li>三角形 <code>(2,2)</code> 和 <code>(3,3)</code> 不相邻，因为它们没有共享任何边。</li>
</ul>

<p>初始时，所有单位三角形都是 <strong>白色</strong> 的。你想选择 <code>k</code> 个三角形并将它们涂成 <strong>红色</strong> 。然后我们将运行以下算法：</p>

<ol>
	<li>选择一个 <strong>至少有两个</strong> 红色相邻三角形的白色三角形。
    <ul>
    	<li>如果没有这样的三角形，请停止算法。</li>
    </ul>
    </li>
    <li>将该三角形涂成 <strong>红色</strong> 。</li>
    <li>回到步骤 1。</li>

</ol>

<p>选择最小的 <code>k</code> 并在运行此算法之前将 <code>k</code> 个三角形涂成红色，使得在算法停止后，所有单元三角形都被涂成红色。</p>

<p>返回一个二维列表，其中包含你要最初涂成红色的三角形的坐标。答案必须尽可能小。如果有多个有效的解决方案，请返回其中任意一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>
<img alt="" src="./images/example1.jpg" style="width: 500px; height: 263px;" />
<pre>
<b>输入：</b>n = 3
<b>输出：</b>[[1,1],[2,1],[2,3],[3,1],[3,5]]
<b>解释：</b>初始时，我们选择展示的5个三角形染成红色。然后，我们运行以下算法：
- 选择(2,2)，它有三个红色相邻的三角形，并将其染成红色。
- 选择(3,2)，它有两个红色相邻的三角形，并将其染成红色。
- 选择(3,4)，它有三个红色相邻的三角形，并将其染成红色。
- 选择(3,3)，它有三个红色相邻的三角形，并将其染成红色。 
可以证明，选择任何4个三角形并运行算法都无法将所有三角形都染成红色。</pre>

<p><strong class="example">示例 2 ：</strong></p>
<img alt="" src="./images/example2.jpg" style="width: 300px; height: 101px;" />
<pre>
<b>输入：</b>n = 2
<b>输出：</b>[[1,1],[2,1],[2,3]]
<b>解释：</b>初始时，我们选择图中所示的 3 个三角形为红色。然后，我们运行以下算法： 
-选择有三个红色相邻的 (2,2) 三角形并将其染成红色。 
可以证明，选择任意 2 个三角形并运行该算法都不能使所有三角形变为红色。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：找规律

> **思考**
>
> 要涂尽可能少的红格使每个白三角形恰有两边被红格挡住。穷举涂色在 $n \le 1000$ 下格子数为 $O(n^2)$，搜索不可行。
>
> 作图可见：顶行必涂，其余自底向上每四行循环一种稀疏涂法。按该周期从第 $n$ 行走到第 $2$ 行输出坐标即可。

我们画图观察，可以发现，第一行只有一个三角形，一定要涂色，而从最后一行开始，到第二行结束，每四行的涂色方案是一样的：

1. 最后一行涂色坐标为 $(n, 1)$, $(n, 3)$, ..., $(n, 2n - 1)$。
1. 第 $n - 1$ 行涂色坐标为 $(n - 1, 2)$。
1. 第 $n - 2$ 行涂色坐标为 $(n - 2, 3)$, $(n - 2, 5)$, ..., $(n - 2, 2n - 5)$。
1. 第 $n - 3$ 行涂色坐标为 $(n - 3, 1)$。

<img alt="" src="./images/demo3.png" style="width: 50%">

因此，我们可以按照上述规律，先给第一行涂色，然后从最后一行开始，每四行涂色一次，直到第二行结束。

<img alt="" src="./images/demo2.png" style="width: 80%">

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的参数。

## Solution Explanation (English)

### Solution 1: Find the Pattern

> **Thinking**
>
> We must color as few cells as possible so every white triangle has two red sides. The triangle has $O(n^2)$ cells for $n \le 1000$, so search is impossible.
>
> Drawings show the top cell is always red, and every four rows from the bottom repeat a sparse pattern. Emit coordinates from row $n$ down to row $2$ on that cycle.

We draw a graph to observe, and we can find that the first row only has one triangle and must be colored, and from the last row to the second row, the coloring scheme of every four rows is the same:

1. The last row is colored at $(n, 1)$, $(n, 3)$, ..., $(n, 2n - 1)$.
1. The $n - 1$ row is colored at $(n - 1, 2)$.
1. The $n - 2$ row is colored at $(n - 2, 3)$, $(n - 2, 5)$, ..., $(n - 2, 2n - 5)$.
1. The $n - 3$ row is colored at $(n - 3, 1)$.

<img alt="" src="./images/demo3.png" style="width: 50%">

Therefore, we can color the first row according to the above rules, and then start from the last row, and color every four rows once until the second row ends.

<img alt="" src="./images/demo2.png" style="width: 80%">

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the parameter given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入层数 n"]) --> A["先染顶行 [1, 1], 设 i = n, k = 0"]
    A --> B{"行号 i 大于 1?"}
    B -->|"否"| Z(["返回染色坐标列表"])
    B -->|"是"| C{"周期 k 值?"}
    C -->|"0 或 2"| D["k=0 染 1 起奇数列, k=2 染 3 起奇数列"]
    C -->|"1"| E["仅染第 i 行第 2 格 [i, 2]"]
    C -->|"3"| F["仅染第 i 行第 1 格 [i, 1]"]
    D -->|"i-=1, k=(k+1)%4"| B
    E -->|"i-=1, k=(k+1)%4"| B
    F -->|"i-=1, k=(k+1)%4"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2647 Color the Triangle Red.js](./2647%20Color%20the%20Triangle%20Red.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/color-the-triangle-red/description/
 */

function colorRed(n) {
    const ans = [
        [
            1,
            1
        ]
    ];
    for(let i = n, k = 0; i > 1; --i, k = (k + 1) % 4){
        if (k === 0) {
            for(let j = 1; j < i << 1; j += 2){
                ans.push([
                    i,
                    j
                ]);
            }
        } else if (k === 1) {
            ans.push([
                i,
                2
            ]);
        } else if (k === 2) {
            for(let j = 3; j < i << 1; j += 2){
                ans.push([
                    i,
                    j
                ]);
            }
        } else {
            ans.push([
                i,
                1
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2647 Color the Triangle Red.go](./2647%20Color%20the%20Triangle%20Red.go)

```go
// @desc see:https://leetcode.com/problems/color-the-triangle-red/description/

func colorRed(n int) (ans [][]int) {
	ans = append(ans, []int{1, 1})
	for i, k := n, 0; i > 1; i, k = i-1, (k+1)%4 {
		if k == 0 {
			for j := 1; j < i<<1; j += 2 {
				ans = append(ans, []int{i, j})
			}
		} else if k == 1 {
			ans = append(ans, []int{i, 2})
		} else if k == 2 {
			for j := 3; j < i<<1; j += 2 {
				ans = append(ans, []int{i, j})
			}
		} else {
			ans = append(ans, []int{i, 1})
		}
	}
	return
}
```

### Rust

> 源码：[2647 Color the Triangle Red.rs](./2647%20Color%20the%20Triangle%20Red.rs)

```rust
// @desc see:https://leetcode.com/problems/color-the-triangle-red/description/

impl Solution {
    pub fn color_red(n: i32) -> Vec<Vec<i32>> {
        let mut ans = vec![vec![1, 1]];
        let mut i = n;
        let mut k = 0;
        while i > 1 {
            match k {
                0 => {
                    for j in (1..(i << 1)).step_by(2) {
                        ans.push(vec![i, j]);
                    }
                }
                1 => ans.push(vec![i, 2]),
                2 => {
                    for j in (3..(i << 1)).step_by(2) {
                        ans.push(vec![i, j]);
                    }
                }
                _ => ans.push(vec![i, 1]),
            }
            i -= 1;
            k = (k + 1) % 4;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2647](https://leetcode.cn/problems/color-the-triangle-red/description/) · [LeetCode #2647](https://leetcode.com/problems/color-the-triangle-red/description/)。
