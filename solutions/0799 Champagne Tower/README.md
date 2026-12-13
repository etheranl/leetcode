# [799. 香槟塔 (Champagne Tower)](https://leetcode.cn/problems/champagne-tower/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/champagne-tower/description/) · [LeetCode 英文题面](https://leetcode.com/problems/champagne-tower/description/) | 源码：[JavaScript](./799%20Champagne%20Tower.js) · [Go](./799%20Champagne%20Tower.go) · [Rust](./799%20Champagne%20Tower.rs)

## 题目描述

<p>我们把玻璃杯摆成金字塔的形状，其中&nbsp;<strong>第一层</strong>&nbsp;有 <code>1</code> 个玻璃杯， <strong>第二层</strong>&nbsp;有 <code>2</code> 个，依次类推到第 100 层，每个玻璃杯将盛有香槟。</p>

<p>从顶层的第一个玻璃杯开始倾倒一些香槟，当顶层的杯子满了，任何溢出的香槟都会立刻等流量的流向左右两侧的玻璃杯。当左右两边的杯子也满了，就会等流量的流向它们左右两边的杯子，依次类推。（当最底层的玻璃杯满了，香槟会流到地板上）</p>

<p>例如，在倾倒一杯香槟后，最顶层的玻璃杯满了。倾倒了两杯香槟后，第二层的两个玻璃杯各自盛放一半的香槟。在倒三杯香槟后，第二层的香槟满了 - 此时总共有三个满的玻璃杯。在倒第四杯后，第三层中间的玻璃杯盛放了一半的香槟，他两边的玻璃杯各自盛放了四分之一的香槟，如下图所示。</p>

<p><img alt="" src="./images/tower.png" style="height: 241px; width: 350px;" /></p>

<p>现在当倾倒了非负整数杯香槟后，返回第 <code>i</code> 行 <code>j</code>&nbsp;个玻璃杯所盛放的香槟占玻璃杯容积的比例（ <code>i</code> 和 <code>j</code>&nbsp;都从0开始）。</p>

<p>&nbsp;</p>

<pre>
<strong>示例 1:</strong>
<strong>输入:</strong> poured(倾倒香槟总杯数) = 1, query_glass(杯子的位置数) = 1, query_row(行数) = 1
<strong>输出:</strong> 0.00000
<strong>解释:</strong> 我们在顶层（下标是（0，0））倒了一杯香槟后，没有溢出，因此所有在顶层以下的玻璃杯都是空的。

<strong>示例 2:</strong>
<strong>输入:</strong> poured(倾倒香槟总杯数) = 2, query_glass(杯子的位置数) = 1, query_row(行数) = 1
<strong>输出:</strong> 0.50000
<strong>解释:</strong> 我们在顶层（下标是（0，0）倒了两杯香槟后，有一杯量的香槟将从顶层溢出，位于（1，0）的玻璃杯和（1，1）的玻璃杯平分了这一杯香槟，所以每个玻璃杯有一半的香槟。
</pre>

<p><meta charset="UTF-8" /></p>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> poured = 100000009, query_row = 33, query_glass = 17
<strong>输出:</strong> 1.00000
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;=&nbsp;poured &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= query_glass &lt;= query_row&nbsp;&lt; 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 从塔顶倒 $\textit{poured}$ 杯，求指定杯的容积（至多 $1$）。行数至多 $99$，按层模拟溢出。
>
> 一杯超过 $1$ 则多出的一半流向左下与右下。先填当前杯再下溢，查到目标行即可。

我们直接模拟倒香槟的过程。

定义一个二维数组 $f$，其中 $f[i][j]$ 表示第 $i$ 层第 $j$ 个玻璃杯中的香槟量。初始时 $f[0][0] = \textit{poured}$。

对于每一层，如果当前杯子的香槟量 $f[i][j]$ 大于 $1$，香槟会流向下一层的两个杯子，流入的量为 $\frac{f[i][j]-1}{2}$，即当前杯子的香槟量减去 $1$ 后除以 $2$，然后当前杯子的香槟量更新为 $1$。

模拟结束，返回 $f[\textit{query\_row}][\textit{query\_glass}]$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为层数，即 $\textit{query\_row}$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Pour $\textit{poured}$ cups from the top and read one glass (capped at $1$). At most $99$ rows: simulate overflow.
>
> Anything above $1$ splits equally to the two glasses below. Fill, then overflow, through the query row.

We directly simulate the process of pouring champagne.

Define a 2D array $f$, where $f[i][j]$ represents the amount of champagne in the $j$-th glass of the $i$-th layer. Initially, $f[0][0] = \textit{poured}$.

For each layer, if the amount of champagne in the current glass $f[i][j]$ is greater than $1$, the champagne will flow to two glasses in the next layer. The amount flowing in is $\frac{f[i][j]-1}{2}$, which is the amount of champagne in the current glass minus $1$ and then divided by $2$. Then the amount of champagne in the current glass is updated to $1$.

After the simulation ends, return $f[\textit{query\_row}][\textit{query\_glass}]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of layers, i.e., $\textit{query\_row}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 poured, query_row, query_glass"]) --> A["初始化二维数组 f，置 f[0][0] = poured"]
    A --> B["逐层 i = 0..query_row 遍历各杯 (i, j)"]
    B --> C{"当前杯水量 f[i][j] 大于 1?"}
    C -->|"是"| D["溢出量 (f[i][j] - 1) / 2 流向 f[i+1][j] 与 f[i+1][j+1]"]
    C -->|"否"| E["不向下一层溢出"]
    D --> F{"已处理完目标行?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 min(1, f[query_row][query_glass])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[799 Champagne Tower.js](./799%20Champagne%20Tower.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/champagne-tower/description/
 */

/**
 * @param {number} poured
 * @param {number} query_row
 * @param {number} query_glass
 * @return {number}
 */
function champagneTower(poured, query_row, query_glass) {
    const f = Array.from({
        length: 101
    }, ()=>Array(101).fill(0));
    f[0][0] = poured;
    for(let i = 0; i <= query_row; ++i){
        for(let j = 0; j <= i; ++j){
            if (f[i][j] > 1) {
                const half = (f[i][j] - 1) / 2.0;
                f[i][j] = 1;
                f[i + 1][j] += half;
                f[i + 1][j + 1] += half;
            }
        }
    }
    return f[query_row][query_glass];
}
```

### Go

> 源码：[799 Champagne Tower.go](./799%20Champagne%20Tower.go)

```go
// @desc see:https://leetcode.com/problems/champagne-tower/description/

func champagneTower(poured int, query_row int, query_glass int) float64 {
	f := [101][101]float64{}
	f[0][0] = float64(poured)
	for i := 0; i <= query_row; i++ {
		for j := 0; j <= i; j++ {
			if f[i][j] > 1 {
				half := (f[i][j] - 1) / 2.0
				f[i][j] = 1
				f[i+1][j] += half
				f[i+1][j+1] += half
			}
		}
	}
	return f[query_row][query_glass]
}
```

### Rust

> 源码：[799 Champagne Tower.rs](./799%20Champagne%20Tower.rs)

```rust
// @desc see:https://leetcode.com/problems/champagne-tower/description/

impl Solution {
    pub fn champagne_tower(poured: i32, query_row: i32, query_glass: i32) -> f64 {
        let mut f = vec![vec![0.0; 101]; 101];
        f[0][0] = poured as f64;
        for i in 0..=query_row as usize {
            for j in 0..=i {
                if f[i][j] > 1.0 {
                    let half = (f[i][j] - 1.0) / 2.0;
                    f[i][j] = 1.0;
                    f[i + 1][j] += half;
                    f[i + 1][j + 1] += half;
                }
            }
        }
        f[query_row as usize][query_glass as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #799](https://leetcode.cn/problems/champagne-tower/description/) · [LeetCode #799](https://leetcode.com/problems/champagne-tower/description/)。
