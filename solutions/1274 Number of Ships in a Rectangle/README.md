# [1274. 矩形内船只的数目 (Number of Ships in a Rectangle) 🔒](https://leetcode.cn/problems/number-of-ships-in-a-rectangle/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`分治`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ships-in-a-rectangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ships-in-a-rectangle/description/) | 源码：[JavaScript](./1274%20Number%20of%20Ships%20in%20a%20Rectangle.js) · [Go](./1274%20Number%20of%20Ships%20in%20a%20Rectangle.go) · [Rust](./1274%20Number%20of%20Ships%20in%20a%20Rectangle.rs)

## 题目描述

<p><em>(此题是 <strong>交互式问题&nbsp;</strong>)</em></p>

<p>在用笛卡尔坐标系表示的二维海平面上，有一些船。每一艘船都在一个整数点上，且每一个整数点最多只有 1 艘船。</p>

<p>有一个函数&nbsp;<code>Sea.hasShips(topRight, bottomLeft)</code>&nbsp;，输入参数为右上角和左下角两个点的坐标，当且仅当这两个点所表示的矩形区域（包含边界）内至少有一艘船时，这个函数才返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code> 。</p>

<p>给你矩形的右上角&nbsp;<code>topRight</code> 和左下角&nbsp;<code>bottomLeft</code> 的坐标，请你返回此矩形内船只的数目。题目保证矩形内&nbsp;<strong>至多只有 10 艘船</strong>。</p>

<p>调用函数&nbsp;<code>hasShips</code>&nbsp;<strong>超过400次&nbsp;</strong>的提交将被判为&nbsp;<em>错误答案（Wrong Answer）</em>&nbsp;。同时，任何尝试绕过评测系统的行为都将被取消比赛资格。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1445_example_1.png" style="height: 500px; width: 496px;" /></p>

<pre>
<strong>输入：</strong>
ships = [[1,1],[2,2],[3,3],[5,5]], topRight = [4,4], bottomLeft = [0,0]
<strong>输出：</strong>3
<strong>解释：</strong>在 [0,0] 到 [4,4] 的范围内总共有 3 艘船。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>ans = [[1,1],[2,2],[3,3]], topRight = [1000,1000], bottomLeft = [0,0]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>ships</code>&nbsp;数组只用于评测系统内部初始化。你必须“蒙着眼睛”解决这个问题。你无法得知&nbsp;<code>ships</code>&nbsp;的信息，所以只能通过调用&nbsp;<code>hasShips</code>&nbsp;接口来求解。</li>
	<li><code>0 &lt;=&nbsp;bottomLeft[0]&nbsp;&lt;= topRight[0]&nbsp;&lt;= 1000</code></li>
	<li><code>0 &lt;=&nbsp;bottomLeft[1]&nbsp;&lt;= topRight[1]&nbsp;&lt;= 1000</code></li>
	<li><code>topRight != bottomLeft</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：递归 + 分治

> **思考**
>
> 只能调用 $\textit{hasShips}$，矩形内船不超过 $10$ 艘。空矩形不必再分；单格且有船则计 $1$。否则四等分继续。分治把询问集中在真正有船的象限，复杂度随船数与矩形直径的对数增长。

由于矩形内最多只有 $10$ 艘船，所以我们可以将矩形划分为四个子矩形，分别求出每个子矩形内船只的数目 🔒，然后将四个子矩形内船只的数目 🔒 相加即可。如果一个子矩形内没有船只，那么就不需要再继续划分了。

时间复杂度 $O(C \log \max(m, n))$，空间复杂度 $O(\log \max(m, n))$。其中 $C$ 为船只的数目，而 $m$ 和 $n$ 分别为矩形的长和宽。

## Solution Explanation (English)

### Solution 1: Recursion + Divide and Conquer

> **Thinking**
>
> We may only call $\textit{hasShips}$, and a rectangle holds at most $10$ ships. An empty rectangle is not split; a single occupied cell counts $1$. Otherwise we split into four quadrants. Divide-and-conquer spends queries on quadrants that actually contain ships; cost follows the number of ships times the log of the diameter.

Since there are at most $10$ ships in the rectangle, we can divide the rectangle into four sub-rectangles, calculate the number of ships in each sub-rectangle, and then add the number of ships in the four sub-rectangles. If there are no ships in a sub-rectangle, then there is no need to continue dividing.

The time complexity is $O(C \log \max(m, n))$, and the space complexity is $O(\log \max(m, n))$, where $C$ is the number of ships, and $m$ and $n$ are the length and width of the rectangle, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形范围 [x1,y1] 到 [x2,y2]"]) --> A{"越界或 hasShips 为假?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C{"退化为单格 x1=x2 且 y1=y2?"}
    C -->|"是"| D(["返回 1"])
    C -->|"否"| E["按中点 (midx, midy) 四等分矩形"]
    E --> F["递归统计四个子矩形船数并求和"]
    F --> Z(["返回总船数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1274 Number of Ships in a Rectangle.js](./1274%20Number%20of%20Ships%20in%20a%20Rectangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ships-in-a-rectangle/description/
 */

function countShips(sea, topRight, bottomLeft) {
    const [x1, y1] = bottomLeft;
    const [x2, y2] = topRight;
    if (x1 > x2 || y1 > y2 || !sea.hasShips(topRight, bottomLeft)) {
        return 0;
    }
    if (x1 === x2 && y1 === y2) {
        return 1;
    }
    const midx = x1 + x2 >> 1;
    const midy = y1 + y2 >> 1;
    const a = countShips(sea, topRight, [
        midx + 1,
        midy + 1
    ]);
    const b = countShips(sea, [
        midx,
        y2
    ], [
        x1,
        midy + 1
    ]);
    const c = countShips(sea, [
        midx,
        midy
    ], bottomLeft);
    const d = countShips(sea, [
        x2,
        midy
    ], [
        midx + 1,
        y1
    ]);
    return a + b + c + d;
}
```

### Go

> 源码：[1274 Number of Ships in a Rectangle.go](./1274%20Number%20of%20Ships%20in%20a%20Rectangle.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ships-in-a-rectangle/description/

/**
 * // This is Sea's API interface.
 * // You should not implement it, or speculate about its implementation
 * type Sea struct {
 *     func hasShips(topRight, bottomLeft []int) bool {}
 * }
 */

func countShips(sea Sea, topRight, bottomLeft []int) int {
	x1, y1 := bottomLeft[0], bottomLeft[1]
	x2, y2 := topRight[0], topRight[1]
	if x1 > x2 || y1 > y2 {
		return 0
	}
	if !sea.hasShips(topRight, bottomLeft) {
		return 0
	}
	if x1 == x2 && y1 == y2 {
		return 1
	}
	midx := (x1 + x2) >> 1
	midy := (y1 + y2) >> 1
	a := countShips(sea, topRight, []int{midx + 1, midy + 1})
	b := countShips(sea, []int{midx, y2}, []int{x1, midy + 1})
	c := countShips(sea, []int{midx, midy}, bottomLeft)
	d := countShips(sea, []int{x2, midy}, []int{midx + 1, y1})
	return a + b + c + d
}
```

### Rust

> 源码：[1274 Number of Ships in a Rectangle.rs](./1274%20Number%20of%20Ships%20in%20a%20Rectangle.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ships-in-a-rectangle/description/

struct Sea {
    ships: Vec<Vec<i32>>,
}

impl Sea {
    fn new(ships: Vec<Vec<i32>>) -> Self {
        Sea { ships }
    }

    #[allow(non_snake_case)]
    fn hasShips(&self, top_right: Vec<i32>, bottom_left: Vec<i32>) -> bool {
        for ship in &self.ships {
            if ship.inside(&top_right, &bottom_left) {
                return true;
            }
        }
        false
    }
}

trait Inside {
    fn inside(&self, top_right: &[i32], bottom_left: &[i32]) -> bool;
}

impl Inside for Vec<i32> {
    fn inside(&self, top_right: &[i32], bottom_left: &[i32]) -> bool {
        let x = self[0];
        let y = self[1];
        let x1 = bottom_left[0];
        let y1 = bottom_left[1];
        let x2 = top_right[0];
        let y2 = top_right[1];
        x1 <= x && x <= x2 && y1 <= y && y <= y2
    }
}

impl Solution {
    pub fn count_ships(sea: &Sea, top_right: Vec<i32>, bottom_left: Vec<i32>) -> i32 {
        if !sea.hasShips(top_right.clone(), bottom_left.clone()) {
            0
        } else {
            let x1 = bottom_left[0];
            let y1 = bottom_left[1];
            let x2 = top_right[0];
            let y2 = top_right[1];
            let x = (x1 + x2) / 2;
            let y = (y1 + y2) / 2;
            if x1 == x2 && y1 == y2 {
                return 1;
            }
            if x1 == x2 {
                let top = Self::count_ships(sea, vec![x1, y2], vec![x1, y + 1]);
                let bottom = Self::count_ships(sea, vec![x1, y1], vec![x1, y]);
                return top + bottom;
            }
            if y1 == y2 {
                let left = Self::count_ships(sea, vec![x, y1], vec![x1, y1]);
                let right = Self::count_ships(sea, vec![x2, y1], vec![x + 1, y1]);
                return left + right;
            }
            let a = Self::count_ships(sea, vec![x2, y2], vec![x + 1, y + 1]);
            let b = Self::count_ships(sea, vec![x, y2], vec![x1, y + 1]);
            let c = Self::count_ships(sea, vec![x, y], vec![x1, y1]);
            let d = Self::count_ships(sea, vec![x2, y], vec![x + 1, y1]);
            a + b + c + d
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1274](https://leetcode.cn/problems/number-of-ships-in-a-rectangle/description/) · [LeetCode #1274](https://leetcode.com/problems/number-of-ships-in-a-rectangle/description/)。
