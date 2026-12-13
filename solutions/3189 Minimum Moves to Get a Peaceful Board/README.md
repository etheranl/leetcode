# [3189. 得到一个和平棋盘的最少步骤 (Minimum Moves to Get a Peaceful Board) 🔒](https://leetcode.cn/problems/minimum-moves-to-get-a-peaceful-board/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-get-a-peaceful-board/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/description/) | 源码：[JavaScript](./3189%20Minimum%20Moves%20to%20Get%20a%20Peaceful%20Board.js) · [Go](./3189%20Minimum%20Moves%20to%20Get%20a%20Peaceful%20Board.go) · [Rust](./3189%20Minimum%20Moves%20to%20Get%20a%20Peaceful%20Board.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的二维数组&nbsp;<code>rooks</code>，其中&nbsp;<code>rooks[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示 <code>n x n</code>&nbsp;棋盘上一个车的位置。你的任务是每次在垂直或水平方向上移动&nbsp;<strong>1 格</strong>&nbsp;车（到一个相邻的格子）使得棋盘变得&nbsp;<strong>和平</strong>。</p>

<p>如果每行每列都 <strong>只有</strong> 一个车，那么这块棋盘就是和平的。</p>

<p>返回获得和平棋盘所需的 <strong>最少</strong> 步数。</p>

<p><strong>注意 任何时刻&nbsp;</strong>两个车都不能在同一个格子。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">rooks = [[0,0],[1,0],[1,1]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>
<img alt="" src="./images/ex1-edited.gif" style="width: 200px; height: 200px;" /></div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">rooks = [[0,0],[0,1],[0,2],[0,3]]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>
<img alt="" src="./images/ex2-edited.gif" style="width: 200px; height: 200px;" /></div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == rooks.length &lt;= 500</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= n - 1</code></li>
	<li>输入保证没有两个车在相同的格子。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 车只能四向平移，目标是每行每列恰一车。行与列的冲突互相独立，二维匹配没有必要。
>
> 把车按行坐标排序后，第 $i$ 小的行应落到行 $i$，列同理。交换任意两车的目标只会不减总步数。
>
> 两次排序分别累加 $|x-i|$ 与 $|y-j|$。曼哈顿步数在行列上可加。

我们可以将所有的车按照横坐标排序，然后将车按顺序分配给每一行，计算每个车到目标位置的距离之和。然后将所有的车按照纵坐标排序，按照同样的方法计算每个车到目标位置的距离之和。最后将两个距离之和相加即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为车的数量。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Rooks move in four directions and must occupy distinct rows and columns. Row conflicts never interact with column conflicts.
>
> After sorting by row, the $i$-th rook should go to row $i$, and likewise for columns. Swapping two targets never decreases the total.
>
> Two sorts accumulate $|x-i|$ and $|y-j|$. Manhattan steps add across the two axes.

We can sort all the cars by their x-coordinates, and then allocate the cars to each row in order, calculating the sum of distances from each car to its target position. Then, sort all the cars by their y-coordinates and use the same method to calculate the sum of distances from each car to its target position. Finally, the sum of these two distances is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of cars.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入车坐标数组 rooks"]) --> A["按横坐标 x 升序排序"]
    A --> B["累加每个车到第 i 行的步数 |x - i|"]
    B --> C["按纵坐标 y 升序排序"]
    C --> D["累加每个车到第 j 列的步数 |y - j|"]
    D --> Z(["返回行列总移动步数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3189 Minimum Moves to Get a Peaceful Board.js](./3189%20Minimum%20Moves%20to%20Get%20a%20Peaceful%20Board.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/description/
 */

function minMoves(rooks) {
    rooks.sort((a, b)=>a[0] - b[0]);
    let ans = rooks.reduce((sum, rook, i)=>sum + Math.abs(rook[0] - i), 0);
    rooks.sort((a, b)=>a[1] - b[1]);
    ans += rooks.reduce((sum, rook, j)=>sum + Math.abs(rook[1] - j), 0);
    return ans;
}
```

### Go

> 源码：[3189 Minimum Moves to Get a Peaceful Board.go](./3189%20Minimum%20Moves%20to%20Get%20a%20Peaceful%20Board.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/description/

func minMoves(rooks [][]int) (ans int) {
	sort.Slice(rooks, func(i, j int) bool { return rooks[i][0] < rooks[j][0] })
	for i, row := range rooks {
		ans += int(math.Abs(float64(row[0] - i)))
	}
	sort.Slice(rooks, func(i, j int) bool { return rooks[i][1] < rooks[j][1] })
	for j, col := range rooks {
		ans += int(math.Abs(float64(col[1] - j)))
	}
	return
}
```

### Rust

> 源码：[3189 Minimum Moves to Get a Peaceful Board.rs](./3189%20Minimum%20Moves%20to%20Get%20a%20Peaceful%20Board.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/description/

impl Solution {
    pub fn min_moves(mut rooks: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        rooks.sort_unstable_by_key(|r| r[0]);
        for (i, r) in rooks.iter().enumerate() {
            ans += (r[0] - i as i32).abs();
        }
        rooks.sort_unstable_by_key(|r| r[1]);
        for (j, r) in rooks.iter().enumerate() {
            ans += (r[1] - j as i32).abs();
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3189](https://leetcode.cn/problems/minimum-moves-to-get-a-peaceful-board/description/) · [LeetCode #3189](https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/description/)。
