# [593. 有效的正方形 (Valid Square)](https://leetcode.cn/problems/valid-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-square/description/) | 源码：[JavaScript](./593%20Valid%20Square.js) · [Go](./593%20Valid%20Square.go) · [Rust](./593%20Valid%20Square.rs)

## 题目描述

<p>给定2D空间中四个点的坐标&nbsp;<code>p1</code>,&nbsp;<code>p2</code>,&nbsp;<code>p3</code>&nbsp;和&nbsp;<code>p4</code>，如果这四个点构成一个正方形，则返回 <code>true</code> 。</p>

<p>点的坐标&nbsp;<code>p<sub>i</sub></code> 表示为 <code>[xi, yi]</code> 。 <code>输入没有任何顺序</code> 。</p>

<p>一个 <strong>有效的正方形</strong> 有四条等边和四个等角(90度角)。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]
<strong>输出:</strong> true
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,12]
<b>输出：</b>false
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<b>输入：</b>p1 = [1,0], p2 = [-1,0], p3 = [0,1], p4 = [0,-1]
<b>输出：</b>true
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>p1.length == p2.length == p3.length == p4.length == 2</code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 四点能否构成正方形：四边相等且邻边垂直，或等价地任意三点都是等腰直角三角形。枚举排列再判断 quadrilateral 较繁。
>
> 对每三个点检查三条边是否满足两边相等且勾股（并排除零边长）。四个三点组都成立则四点构成正方形。用平方距离避免开方。

若任选三个点，都能构成等腰直角三角形，说明是有效的正方形。

时间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Four points form a square if the sides are equal and adjacent sides are perpendicular — equivalently, every triple is an isosceles right triangle. Testing permutations of a quadrilateral is messy.
>
> For each triple, check that two squared sides are equal and the Pythagorean identity holds, rejecting zero length. If all four triples pass, the points form a square.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入四个二维点 p1..p4"]) --> A["计算四点两两之间的 6 个平方距离"]
    A --> B["对 6 个距离升序排序存入 dists"]
    B --> C{"前 4 条边大于 0 且全相等?"}
    C -->|"否"| D(["返回 false"])
    C -->|"是"| E{"后 2 条对角线相等且为边平方的 2 倍?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[593 Valid Square.js](./593%20Valid%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-square/description/
 */

/**
 * @param {number[]} p1
 * @param {number[]} p2
 * @param {number[]} p3
 * @param {number[]} p4
 * @return {boolean}
 */
var validSquare = function (p1, p2, p3, p4) {
  const points = [p1, p2, p3, p4], dists = [];
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) dists.push((points[i][0] - points[j][0]) ** 2 + (points[i][1] - points[j][1]) ** 2);
  }
  dists.sort((a, b) => a - b);
  return dists[0] > 0 && dists[0] === dists[3] && dists[4] === dists[5] && dists[4] === 2 * dists[0];
};
```

### Go

> 源码：[593 Valid Square.go](./593%20Valid%20Square.go)

```go
// @desc see:https://leetcode.com/problems/valid-square/description/

func validSquare(p1 []int, p2 []int, p3 []int, p4 []int) bool {
	check := func(a, b, c []int) bool {
		x1, y1 := a[0], a[1]
		x2, y2 := b[0], b[1]
		x3, y3 := c[0], c[1]
		d1 := (x1-x2)*(x1-x2) + (y1-y2)*(y1-y2)
		d2 := (x1-x3)*(x1-x3) + (y1-y3)*(y1-y3)
		d3 := (x2-x3)*(x2-x3) + (y2-y3)*(y2-y3)
		if d1 == d2 && d1+d2 == d3 && d1 > 0 {
			return true
		}
		if d1 == d3 && d1+d3 == d2 && d1 > 0 {
			return true
		}
		if d2 == d3 && d2+d3 == d1 && d2 > 0 {
			return true
		}
		return false
	}
	return check(p1, p2, p3) && check(p1, p3, p4) && check(p1, p2, p4) && check(p2, p3, p4)
}
```

### Rust

> 源码：[593 Valid Square.rs](./593%20Valid%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-square/description/

impl Solution {
    fn displacement((x1, y1): (i32, i32), (x2, y2): (i32, i32)) -> (i32, i32) {
        (x2 - x1, y2 - y1)
    }

    fn squared_norm((x, y): (i32, i32)) -> i32 {
        x * x + y * y
    }

    fn inner_product((x1, y1): (i32, i32), (x2, y2): (i32, i32)) -> i32 {
        x1 * x2 + y1 * y2
    }

    fn add((x1, y1): (i32, i32), (x2, y2): (i32, i32)) -> (i32, i32) {
        (x1 + x2, y1 + y2)
    }

    pub fn valid_square(p1: Vec<i32>, p2: Vec<i32>, p3: Vec<i32>, p4: Vec<i32>) -> bool {
        let p1 = <(_, _)>::from(<[_; 2]>::try_from(p1).ok().unwrap());
        let p2 = <(_, _)>::from(<[_; 2]>::try_from(p2).ok().unwrap());
        let p3 = <(_, _)>::from(<[_; 2]>::try_from(p3).ok().unwrap());
        let p4 = <(_, _)>::from(<[_; 2]>::try_from(p4).ok().unwrap());
        let mut points = [p1, p2, p3, p4];

        points.sort_unstable();

        let [p1, p2, p3, p4] = points;

        if p1 == p2 {
            false
        } else {
            let vec_12 = Self::displacement(p1, p2);
            let vec_24 = Self::displacement(p2, p4);

            Self::squared_norm(vec_12) == Self::squared_norm(vec_24)
                && Self::inner_product(vec_12, vec_24) == 0
                && p4 == Self::add(p3, vec_12)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #593](https://leetcode.cn/problems/valid-square/description/) · [LeetCode #593](https://leetcode.com/problems/valid-square/description/)。
