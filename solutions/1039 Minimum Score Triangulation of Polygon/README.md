# [1039. 多边形三角剖分的最低得分 (Minimum Score Triangulation of Polygon)](https://leetcode.cn/problems/minimum-score-triangulation-of-polygon/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`多边形`、`三角剖分`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-score-triangulation-of-polygon/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/description/) | 源码：[JavaScript](./1039%20Minimum%20Score%20Triangulation%20of%20Polygon.js) · [Go](./1039%20Minimum%20Score%20Triangulation%20of%20Polygon.go) · [Rust](./1039%20Minimum%20Score%20Triangulation%20of%20Polygon.rs)

## 题目描述

<p>你有一个凸的<meta charset="UTF-8" />&nbsp;<code>n</code>&nbsp;边形，其每个顶点都有一个整数值。给定一个整数数组<meta charset="UTF-8" />&nbsp;<code>values</code>&nbsp;，其中<meta charset="UTF-8" />&nbsp;<code>values[i]</code>&nbsp;是按&nbsp;<strong>顺时针顺序&nbsp;</strong>第 <code>i</code> 个顶点的值。</p>

<p>假设将多边形 <strong>剖分</strong>&nbsp;为 <code>n - 2</code>&nbsp;个三角形。对于每个三角形，该三角形的值是顶点标记的<strong>乘积</strong>，三角剖分的分数是进行三角剖分后所有 <code>n - 2</code>&nbsp;个三角形的值之和。</p>

<p>返回 <em>多边形进行三角剖分后可以得到的最低分</em> 。<br />
&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<p><strong class="example"><img alt="" src="./images/ex0-2.png" style="width: 200px; height: 200px;" /></strong></p>

<pre>
<strong>输入：</strong>values = [1,2,3]
<strong>输出：</strong>6
<strong>解释：</strong>多边形已经三角化，唯一三角形的分数为 6。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex1-2.png" style="width: 432px; height: 200px;" /></p>

<pre>
<strong>输入：</strong>values = [3,7,4,5]
<strong>输出：</strong>144
<strong>解释：</strong>有两种三角剖分，可能得分分别为：3*7*5 + 4*5*7 = 245，或 3*4*5 + 3*4*7 = 144。最低分数为 144。
</pre>

<p><strong>示例 3：</strong></p>

<p><strong class="example"><img alt="" src="./images/ex2.png" style="width: 200px; height: 200px;" /></strong></p>

<pre>
<strong>输入：</strong>values = [1,3,1,4,1,5]
<strong>输出：</strong>13
<strong>解释：</strong>最低分数三角剖分的得分情况为 1*1*3 + 1*1*4 + 1*1*5 + 1*1*1 = 13。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == values.length</code></li>
	<li><code>3 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= values[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 凸多边形的三角剖分方案数是卡特兰数， $n\le 50$ 时不能枚举整棵剖分树。任意剖分都包含一条以边 $(i,j)$ 为底、第三点为 $k$ 的三角形，两侧是规模更小的子多边形。
>
> 子问题只依赖端点对 $(i,j)$，用记忆化 $\textit{dfs}(i,j)$ 枚举 $k\in(i,j)$，代价为两侧答案加上 $\textit{values}[i]\cdot \textit{values}[k]\cdot \textit{values}[j]$。相邻顶点无法剖分，返回 $0$。
>
> 入口为 $\textit{dfs}(0,n-1)$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示将多边形的顶点 $i$ 到 $j$ 进行三角剖分后的最低分数。那么答案就是 $\textit{dfs}(0, n - 1)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

如果 $i + 1 = j$，说明多边形只有两个顶点，无法进行三角剖分，返回 $0$；

否则，我们枚举 $i$ 和 $j$ 之间的一个顶点 $k$，即 $i \lt k \lt j$，将多边形的顶点 $i$ 到 $j$ 进行三角剖分，可以分为两个子问题：将多边形的顶点 $i$ 到 $k$ 进行三角剖分，以及将多边形的顶点 $k$ 到 $j$ 进行三角剖分。这两个子问题的最低分数分别为 $\textit{dfs}(i, k)$ 和 $\textit{dfs}(k, j)$，而顶点 $i$, $j$ 和 $k$ 构成的三角形的分数为 $\textit{values}[i] \times \textit{values}[k] \times \textit{values}[j]$。那么，此次三角剖分的最低分数为 $\textit{dfs}(i, k) + \textit{dfs}(k, j) + \textit{values}[i] \times \textit{values}[k] \times \textit{values}[j]$，我们取所有可能的最小值，即为 $\textit{dfs}(i, j)$ 的值。

为了避免重复计算，我们可以使用记忆化搜索，即使用哈希表或者数组来存储已经计算过的函数值。

最后，我们返回 $\textit{dfs}(0, n - 1)$ 即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为多边形的顶点数。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> The number of triangulations is Catalan; $n\le 50$ forbids enumerating whole trees. Every triangulation of $(i,j)$ has a triangle with third vertex $k$ and two smaller polygons on the sides.
>
> The state is the pair $(i,j)$. Memoized $\textit{dfs}(i,j)$ tries each $k\in(i,j)$ and adds $\textit{values}[i]\cdot \textit{values}[k]\cdot \textit{values}[j]$ to the two subanswers. Adjacent vertices return $0$.
>
> The entry is $\textit{dfs}(0,n-1)$.

We design a function $\textit{dfs}(i, j)$, which represents the minimum score after triangulating the polygon from vertex $i$ to $j$. The answer is $\textit{dfs}(0, n - 1)$.

The calculation process of $\textit{dfs}(i, j)$ is as follows:

- If $i + 1 = j$, it means the polygon has only two vertices and cannot be triangulated, so we return $0$;
- Otherwise, we enumerate a vertex $k$ between $i$ and $j$, i.e., $i \lt k \lt j$. Triangulating the polygon from vertex $i$ to $j$ can be divided into two subproblems: triangulating the polygon from vertex $i$ to $k$ and triangulating the polygon from vertex $k$ to $j$. The minimum scores of these two subproblems are $\textit{dfs}(i, k)$ and $\textit{dfs}(k, j)$, respectively. The score of the triangle formed by vertices $i$, $j$, and $k$ is $\textit{values}[i] \times \textit{values}[k] \times \textit{values}[j]$. Thus, the minimum score for this triangulation is $\textit{dfs}(i, k) + \textit{dfs}(k, j) + \textit{values}[i] \times \textit{values}[k] \times \textit{values}[j]$. We take the minimum value of all possibilities, which is the value of $\textit{dfs}(i, j)$.

To avoid repeated calculations, we can use memoization, i.e., use a hash table or an array to store the already computed function values.

Finally, we return $\textit{dfs}(0, n - 1)$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the number of vertices in the polygon.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多边形顶点值 values"]) --> A["定义记忆化搜索 dfs(i, j)"]
    A --> B{"i + 1 等于 j?"}
    B -->|"是"| C(["无法形成三角形返回 0"])
    B -->|"否"| D{"已缓存 f[i][j]?"}
    D -->|"是"| E(["返回 f[i][j]"])
    D -->|"否"| F["枚举中间点 k ∈ (i, j), 取三点乘积加两侧 dfs 最小值"]
    F --> E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1039 Minimum Score Triangulation of Polygon.js](./1039%20Minimum%20Score%20Triangulation%20of%20Polygon.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-score-triangulation-of-polygon/description/
 */

/**
 * @param {number[]} values
 * @return {number}
 */
function minScoreTriangulation(values) {
    const n = values.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    const dfs = (i, j)=>{
        if (i + 1 === j) {
            return 0;
        }
        if (f[i][j] > 0) {
            return f[i][j];
        }
        let ans = 1 << 30;
        for(let k = i + 1; k < j; ++k){
            ans = Math.min(ans, dfs(i, k) + dfs(k, j) + values[i] * values[k] * values[j]);
        }
        f[i][j] = ans;
        return ans;
    };
    return dfs(0, n - 1);
}
```

### Go

> 源码：[1039 Minimum Score Triangulation of Polygon.go](./1039%20Minimum%20Score%20Triangulation%20of%20Polygon.go)

```go
// @desc see:https://leetcode.com/problems/minimum-score-triangulation-of-polygon/description/

func minScoreTriangulation(values []int) int {
	n := len(values)
	f := [50][50]int{}
	var dfs func(int, int) int
	dfs = func(i, j int) int {
		if i+1 == j {
			return 0
		}
		if f[i][j] != 0 {
			return f[i][j]
		}
		f[i][j] = 1 << 30
		for k := i + 1; k < j; k++ {
			f[i][j] = min(f[i][j], dfs(i, k)+dfs(k, j)+values[i]*values[k]*values[j])
		}
		return f[i][j]
	}
	return dfs(0, n-1)
}
```

### Rust

> 源码：[1039 Minimum Score Triangulation of Polygon.rs](./1039%20Minimum%20Score%20Triangulation%20of%20Polygon.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-score-triangulation-of-polygon/description/

struct Cache {
    data: Box<[i32]>,
    columns: usize,
}

impl Cache {
    fn new(n: usize) -> Self {
        let columns = n - 1;

        Self {
            data: vec![0; columns * columns].into_boxed_slice(),
            columns,
        }
    }

    fn get(&self, length: usize, start: usize) -> i32 {
        self.data[self.columns * (length - 1) + start]
    }

    fn set(&mut self, length: usize, start: usize, value: i32) {
        self.data[self.columns * (length - 1) + start] = value;
    }
}

impl Solution {
    pub fn min_score_triangulation(values: Vec<i32>) -> i32 {
        let n = values.len();
        let mut cache = Cache::new(n);

        for length in 2..n {
            for (start, (left, right)) in values.iter().zip(&values[length..]).enumerate() {
                let left_right = left * right;
                let mut score = i32::MAX;

                for (left_length, middle) in (1..).zip(&values[start + 1..start + length]) {
                    score = score.min(
                        left_right * middle
                            + cache.get(left_length, start)
                            + cache.get(length - left_length, start + left_length),
                    );
                }

                cache.set(length, start, score);
            }
        }

        cache.get(n - 1, 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1039](https://leetcode.cn/problems/minimum-score-triangulation-of-polygon/description/) · [LeetCode #1039](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/description/)。
