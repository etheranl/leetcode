# [2013. 检测正方形 (Detect Squares)](https://leetcode.cn/problems/detect-squares/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`计数`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/detect-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/detect-squares/description/) | 源码：[JavaScript](./2013%20Detect%20Squares.js) · [Go](./2013%20Detect%20Squares.go) · [Rust](./2013%20Detect%20Squares.rs)

## 题目描述

<p>给你一个在 X-Y 平面上的点构成的数据流。设计一个满足下述要求的算法：</p>

<ul>
	<li><strong>添加</strong> 一个在数据流中的新点到某个数据结构中<strong>。</strong>可以添加 <strong>重复</strong> 的点，并会视作不同的点进行处理。</li>
	<li>给你一个查询点，请你从数据结构中选出三个点，使这三个点和查询点一同构成一个 <strong>面积为正</strong> 的 <strong>轴对齐正方形</strong> ，<strong>统计</strong> 满足该要求的方案数目<strong>。</strong></li>
</ul>

<p><strong>轴对齐正方形</strong> 是一个正方形，除四条边长度相同外，还满足每条边都与 x-轴 或 y-轴 平行或垂直。</p>

<p>实现 <code>DetectSquares</code> 类：</p>

<ul>
	<li><code>DetectSquares()</code> 使用空数据结构初始化对象</li>
	<li><code>void add(int[] point)</code> 向数据结构添加一个新的点 <code>point = [x, y]</code></li>
	<li><code>int count(int[] point)</code> 统计按上述方式与点 <code>point = [x, y]</code> 共同构造 <strong>轴对齐正方形</strong> 的方案数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>
<img alt="" src="./images/image.png" style="width: 869px; height: 504px;" />
<pre>
<strong>输入：</strong>
["DetectSquares", "add", "add", "add", "count", "count", "add", "count"]
[[], [[3, 10]], [[11, 2]], [[3, 2]], [[11, 10]], [[14, 8]], [[11, 2]], [[11, 10]]]
<strong>输出：</strong>
[null, null, null, null, 1, 0, null, 2]

<strong>解释：</strong>
DetectSquares detectSquares = new DetectSquares();
detectSquares.add([3, 10]);
detectSquares.add([11, 2]);
detectSquares.add([3, 2]);
detectSquares.count([11, 10]); // 返回 1 。你可以选择：
// - 第一个，第二个，和第三个点
detectSquares.count([14, 8]); // 返回 0 。查询点无法与数据结构中的这些点构成正方形。
detectSquares.add([11, 2]); // 允许添加重复的点。
detectSquares.count([11, 10]); // 返回 2 。你可以选择：
// - 第一个，第二个，和第三个点
// - 第一个，第三个，和第四个点
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>point.length == 2</code></li>
	<li><code>0 &lt;= x, y &lt;= 1000</code></li>
	<li>调用&nbsp;<code>add</code> 和 <code>count</code> 的 <strong>总次数</strong> 最多为 <code>5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 总调用 $\le 5000$，坐标在 $[0,1000]$。每次 $\textit{count}$ 若枚举全部三点组合，最坏偏慢且实现繁琐。轴对齐正方形由一条水平边唯一确定另外两点。
>
> 用 $\textit{cnt}[x][y]$ 记录重点。对查询 $(x_1,y_1)$，枚举已有横坐标 $x_2 \ne x_1$，边长 $d=x_2-x_1$，则上下两个正方形的另外两点坐标随之确定。
>
> 方案数为对应三个位置计数的乘积。 $\textit{add}$ 为 $O(1)$， $\textit{count}$ 对横坐标线性。

我们可以用一个哈希表 $\textit{cnt}$ 维护所有点的信息，其中 $\textit{cnt}[x][y]$ 表示点 $(x, y)$ 的个数。

当调用 $\textit{add}(x, y)$ 方法时，我们将 $\textit{cnt}[x][y]$ 的值加 $1$。

当调用 $\textit{count}(x_1, y_1)$ 方法时，我们需要获取另外的三个点，构成一个轴对齐正方形。我们可以枚举平行于 $x$ 轴且与 $(x_1, y_1)$ 的距离为 $d$ 的点 $(x_2, y_1)$，如果存在这样的点，根据这两个点，我们可以确定另外两个点为 $(x_1, y_1 + d)$ 和 $(x_2, y_1 + d)$，或者 $(x_1, y_1 - d)$ 和 $(x_2, y_1 - d)$。我们将这两种情况的方案数累加即可。

时间复杂度方面，调用 $\textit{add}(x, y)$ 方法的时间复杂度为 $O(1)$，调用 $\textit{count}(x_1, y_1)$ 方法的时间复杂度为 $O(n)$；空间复杂度为 $O(n)$。其中 $n$ 为数据流中的点的个数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> At most $5000$ calls and coordinates in $[0,1000]$. Enumerating all triples per $\textit{count}$ is clumsy. An axis-aligned square is fixed by one horizontal side.
>
> Store frequencies in $\textit{cnt}[x][y]$. For query $(x_1,y_1)$, enumerate existing $x_2 \ne x_1$ with side $d=x_2-x_1$; the other two vertices of the upper/lower squares follow.
>
> The product of the three frequencies is the count. $\textit{add}$ is $O(1)$; $\textit{count}$ is linear in distinct $x$.

We can use a hash table $\textit{cnt}$ to maintain all the information of the points, where $\textit{cnt}[x][y]$ represents the count of point $(x, y)$.

When calling the $\textit{add}(x, y)$ method, we increase the value of $\textit{cnt}[x][y]$ by $1$.

When calling the $\textit{count}(x_1, y_1)$ method, we need to get three other points to form an axis-aligned square. We can enumerate the point $(x_2, y_1)$ that is parallel to the $x$-axis and at a distance $d$ from $(x_1, y_1)$. If such a point exists, based on these two points, we can determine the other two points as $(x_1, y_1 + d)$ and $(x_2, y_1 + d)$, or $(x_1, y_1 - d)$ and $(x_2, y_1 - d)$. We can add up the number of schemes for these two situations.

In terms of time complexity, the time complexity of calling the $\textit{add}(x, y)$ method is $O(1)$, and the time complexity of calling the $\textit{count}(x_1, y_1)$ method is $O(n)$; the space complexity is $O(n)$. Here, $n$ is the number of points in the data stream.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化哈希表 points 统计点坐标频次"]) --> A{"接收操作指令?"}
    A -->|"add(x, y)"| B(["将坐标 (x, y) 频次加 1"])
    A -->|"count(x1, y1)"| C["遍历所有已有坐标 (x2, y2)"]
    C --> D{"满足 abs(x2 - x1) == abs(y2 - y1) 且 x1 ≠ x2?"}
    D -->|"否"| C
    D -->|"是"| E["累加 points[x1, y2] × points[x2, y1] × points[x2, y2]"]
    E --> C
    C -->|"遍历结束"| Z(["返回正方形方案总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2013 Detect Squares.js](./2013%20Detect%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/detect-squares/description/
 */

var DetectSquares = function() {
  this.points = new Map();
};

/**
 * @param {number[]} point
 * @return {void}
 */
DetectSquares.prototype.add = function(point) {
  const [x, y] = point;
  const key = `${x},${y}`;
  this.points.set(key, (this.points.get(key) || 0) + 1);
};

/**
 * @param {number[]} point
 * @return {number}
 */
DetectSquares.prototype.count = function(point) {
  const [x, y] = point;
  let result = 0;

  for (const [key, count] of this.points) {
    const [px, py] = key.split(',').map(Number);
    if (px === x || py === y || Math.abs(px - x) !== Math.abs(py - y)) continue;

    const point1 = `${x},${py}`;
    const point2 = `${px},${y}`;
    result += count * (this.points.get(point1) || 0) * (this.points.get(point2) || 0);
  }

  return result;
};
```

### Go

> 源码：[2013 Detect Squares.go](./2013%20Detect%20Squares.go)

```go
// @desc see:https://leetcode.com/problems/detect-squares/description/

type DetectSquares struct {
	cnt map[int]map[int]int
}

func Constructor() DetectSquares {
	return DetectSquares{map[int]map[int]int{}}
}

func (this *DetectSquares) Add(point []int) {
	x, y := point[0], point[1]
	if _, ok := this.cnt[x]; !ok {
		this.cnt[x] = map[int]int{}
	}
	this.cnt[x][y]++
}

func (this *DetectSquares) Count(point []int) (ans int) {
	x1, y1 := point[0], point[1]
	if cnt1, ok := this.cnt[x1]; ok {
		for x2, cnt2 := range this.cnt {
			if x2 != x1 {
				d := x2 - x1
				ans += cnt2[y1] * cnt1[y1+d] * cnt2[y1+d]
				ans += cnt2[y1] * cnt1[y1-d] * cnt2[y1-d]
			}
		}
	}
	return
}

/**
 * Your DetectSquares object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Add(point);
 * param_2 := obj.Count(point);
 */
```

### Rust

> 源码：[2013 Detect Squares.rs](./2013%20Detect%20Squares.rs)

```rust
// @desc see:https://leetcode.com/problems/detect-squares/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

pub struct DetectSquares {
    points: HashMap<u16, HashMap<u16, u16>>,
}

impl DetectSquares {
    fn new() -> Self {
        Self { points: HashMap::new() }
    }

    fn add(&mut self, point: Vec<i32>) {
        let [x, y] = point.try_into().ok().unwrap();
        let x = x as u16;
        let y = y as u16;

        match self.points.entry(x) {
            Entry::Occupied(entry) => match entry.into_mut().entry(y) {
                Entry::Occupied(entry) => *entry.into_mut() += 1,
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            },
            Entry::Vacant(entry) => {
                entry.insert(HashMap::from([(y, 1)]));
            }
        }
    }

    fn count(&self, point: Vec<i32>) -> i32 {
        let [x_0, y_0] = point.try_into().ok().unwrap();
        let x_0 = x_0 as u16;
        let y_0 = y_0 as u16;
        let mut result = 0;

        if let Some(column_0) = self.points.get(&x_0) {
            for (&y_1, &count_0) in column_0 {
                if y_0 == y_1 {
                    continue;
                }

                let d = y_1.wrapping_sub(y_0);

                for x_1 in [x_0.wrapping_sub(d), x_0.wrapping_add(d)] {
                    if let Some(column_1) = self.points.get(&x_1)
                        && let Some(&count_1) = column_1.get(&y_0)
                        && let Some(&count_2) = column_1.get(&y_1)
                    {
                        result += u32::from(count_0) * u32::from(count_1) * u32::from(count_2);
                    }
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2013](https://leetcode.cn/problems/detect-squares/description/) · [LeetCode #2013](https://leetcode.com/problems/detect-squares/description/)。
