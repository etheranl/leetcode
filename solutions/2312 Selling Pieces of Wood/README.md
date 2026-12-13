# [2312. 卖木头块 (Selling Pieces of Wood)](https://leetcode.cn/problems/selling-pieces-of-wood/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/selling-pieces-of-wood/description/) · [LeetCode 英文题面](https://leetcode.com/problems/selling-pieces-of-wood/description/) | 源码：[JavaScript](./2312%20Selling%20Pieces%20of%20Wood.js) · [Go](./2312%20Selling%20Pieces%20of%20Wood.go) · [Rust](./2312%20Selling%20Pieces%20of%20Wood.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>m</code> 和&nbsp;<code>n</code>&nbsp;，分别表示一块矩形木块的高和宽。同时给你一个二维整数数组&nbsp;<code>prices</code>&nbsp;，其中&nbsp;<code>prices[i] = [h<sub>i</sub>, w<sub>i</sub>, price<sub>i</sub>]</code>&nbsp;表示你可以以&nbsp;<code>price<sub>i</sub></code>&nbsp;元的价格卖一块高为&nbsp;<code>h<sub>i</sub></code>&nbsp;宽为&nbsp;<code>w<sub>i</sub></code>&nbsp;的矩形木块。</p>

<p>每一次操作中，你必须按下述方式之一执行切割操作，以得到两块更小的矩形木块：</p>

<ul>
	<li>沿垂直方向按高度 <strong>完全</strong> 切割木块，或</li>
	<li>沿水平方向按宽度 <strong>完全</strong> 切割木块</li>
</ul>

<p>在将一块木块切成若干小木块后，你可以根据 <code>prices</code>&nbsp;卖木块。你可以卖多块同样尺寸的木块。你不需要将所有小木块都卖出去。你 <strong>不能</strong>&nbsp;旋转切好后木块来交换它的高度值和宽度值。</p>

<p>请你返回切割一块大小为<em>&nbsp;</em><code>m x n</code><em> </em>的木块后，能得到的&nbsp;<strong>最多</strong>&nbsp;钱数。</p>

<p>注意你可以切割木块任意次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 239px; height: 150px;" /></p>

<pre>
<b>输入：</b>m = 3, n = 5, prices = [[1,4,2],[2,2,7],[2,1,3]]
<b>输出：</b>19
<b>解释：</b>上图展示了一个可行的方案。包括：
- 2 块 2 x 2 的小木块，售出 2 * 7 = 14 元。
- 1 块 2 x 1 的小木块，售出 1 * 3 = 3 元。
- 1 块 1 x 4 的小木块，售出 1 * 2 = 2 元。
总共售出 14 + 3 + 2 = 19 元。
19 元是最多能得到的钱数。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2new.png" style="width: 250px; height: 175px;" /></p>

<pre>
<b>输入：</b>m = 4, n = 6, prices = [[3,2,10],[1,4,2],[4,1,3]]
<b>输出：</b>32
<b>解释：</b>上图展示了一个可行的方案。包括：
- 3 块 3 x 2 的小木块，售出 3 * 10 = 30 元。
- 1 块 1 x 4 的小木块，售出 1 * 2 = 2 元。
总共售出 30 + 2 = 32 元。
32 元是最多能得到的钱数。
注意我们不能旋转 1 x 4 的木块来得到 4 x 1 的木块。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>1 &lt;= prices.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>prices[i].length == 3</code></li>
	<li><code>1 &lt;= h<sub>i</sub> &lt;= m</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= price<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li>所有&nbsp;<code>(h<sub>i</sub>, w<sub>i</sub>)</code> <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 木块可反复横切或竖切，每块也可整块出售。搜索所有切割序列会大量重复同一尺寸。 $m, n \le 200$，不同矩形只有 $O(mn)$ 种。
>
> 子问题只由高、宽决定：整卖价格与一次切开后两块最优值之和取最大。用哈希表记下给定价格，记忆化搜索 $\textit{dfs}(h,w)$，横切只枚举到一半以免对称重复。

我们先定义一个二维数组 $d$，其中 $d[i][j]$ 表示高为 $i$，宽为 $j$ 的木块的价格。初始时，我们遍历价格数组 $\textit{prices}$，将每一块木块 $(h, w, p)$ 的价格 $p$ 存入 $d[h][w]$ 中，其余价格为 $0$。

然后我们设计一个函数 $\textit{dfs}(h, w)$，表示对一块高为 $h$，宽为 $w$ 的木块切割后能得到的最多钱数。答案就是 $\textit{dfs}(m, n)$。

函数 $\textit{dfs}(h, w)$ 的执行过程如下：

- 如果 $(h, w)$ 已经被计算过了，直接返回答案。
- 否则，我们先初始化答案为 $d[h][w]$，然后枚举切割的位置，分别计算切割后的两块木块能得到的最多钱数，取最大值即可。

时间复杂度 $O(mn(m + n) + p)$，空间复杂度 $O(mn)$。其中 $p$ 表示价格数组的长度，而 $m$ 和 $n$ 分别表示木块的高和宽。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A board may be cut horizontally or vertically many times, or sold whole. Searching cut sequences repeats the same dimensions. $m, n \le 200$, so there are $O(mn)$ distinct rectangles.
>
> A subproblem depends only on height and width: the best of selling whole versus splitting once and adding the two optima. Store given prices, then memoize $\textit{dfs}(h,w)$, cutting only to half height or width to skip symmetric splits.

First, we define a 2D array $d$, where $d[i][j]$ represents the price of a wood block with height $i$ and width $j$.

Then, we design a function $\textit{dfs}(h, w)$ to denote the maximum amount of money obtained by cutting a wood block with height $h$ and width $w$. The answer will be $\textit{dfs}(m, n)$.

The process of function $\textit{dfs}(h, w)$ is as follows:

- If $(h, w)$ has been calculated before, return the answer directly.
- Otherwise, initialize the answer as $d[h][w]$, then enumerate the cutting positions, calculate the maximum amount of money obtained by cutting the wood block into two pieces, and take the maximum value.

The time complexity is $O(mn(m + n) + p)$, and the space complexity is $O(mn)$, where $p$ represents the length of the price array, while $m$ and $n$ represent the height and width of the wood blocks, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与 prices"]) --> A["将已知尺寸价格存入 d[h][w], 初始化备忘录 f"]
    A --> B["调用 dfs(h, w)"]
    B --> C{"f[h][w] 已记忆?"}
    C -->|"是"| D(["返回 f[h][w]"])
    C -->|"否"| E["初值 ans = d[h][w], 枚举横切 1..h/2 与竖切 1..w/2"]
    E --> F["取整卖与 dfs 两子块之和的最大值"]
    F --> G(["写入 f[h][w] 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2312 Selling Pieces of Wood.js](./2312%20Selling%20Pieces%20of%20Wood.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/selling-pieces-of-wood/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} prices
 * @return {number}
 */
function sellingWood(m, n, prices) {
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(-1));
    const d = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    for (const [h, w, p] of prices){
        d[h][w] = p;
    }
    const dfs = (h, w)=>{
        if (f[h][w] !== -1) {
            return f[h][w];
        }
        let ans = d[h][w];
        for(let i = 1; i <= Math.floor(h / 2); i++){
            ans = Math.max(ans, dfs(i, w) + dfs(h - i, w));
        }
        for(let i = 1; i <= Math.floor(w / 2); i++){
            ans = Math.max(ans, dfs(h, i) + dfs(h, w - i));
        }
        return f[h][w] = ans;
    };
    return dfs(m, n);
}
```

### Go

> 源码：[2312 Selling Pieces of Wood.go](./2312%20Selling%20Pieces%20of%20Wood.go)

```go
// @desc see:https://leetcode.com/problems/selling-pieces-of-wood/description/

func sellingWood(m int, n int, prices [][]int) int64 {
	f := make([][]int64, m+1)
	d := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int64, n+1)
		for j := range f[i] {
			f[i][j] = -1
		}
		d[i] = make([]int, n+1)
	}
	for _, p := range prices {
		d[p[0]][p[1]] = p[2]
	}
	var dfs func(int, int) int64
	dfs = func(h, w int) int64 {
		if f[h][w] != -1 {
			return f[h][w]
		}
		ans := int64(d[h][w])
		for i := 1; i < h/2+1; i++ {
			ans = max(ans, dfs(i, w)+dfs(h-i, w))
		}
		for i := 1; i < w/2+1; i++ {
			ans = max(ans, dfs(h, i)+dfs(h, w-i))
		}
		f[h][w] = ans
		return ans
	}
	return dfs(m, n)
}
```

### Rust

> 源码：[2312 Selling Pieces of Wood.rs](./2312%20Selling%20Pieces%20of%20Wood.rs)

```rust
// @desc see:https://leetcode.com/problems/selling-pieces-of-wood/description/

use std::iter;

impl Solution {
    pub fn selling_wood(m: i32, n: i32, prices: Vec<Vec<i32>>) -> i64 {
        let m = m.cast_unsigned() as usize;
        let n = n.cast_unsigned() as usize;
        let mut cache = vec![0_u64; n * m].into_boxed_slice();

        for price in prices {
            let [height, width, price] = price.try_into().ok().unwrap();

            cache[n * (height.cast_unsigned() as usize - 1) + width.cast_unsigned() as usize - 1] =
                u64::from(price.cast_unsigned());
        }

        let mut row_start = 0;

        for y in 0..m {
            for x in 0..n {
                let index = row_start + x;
                let mut max_price = cache[index];

                iter::zip(cache[x..].iter().step_by(n), cache[x..index].iter().step_by(n).rev())
                    .take(y.div_ceil(2))
                    .for_each(|(left, right)| max_price = max_price.max(left + right));

                iter::zip(&cache[row_start..], cache[..index].iter().rev())
                    .take(x.div_ceil(2))
                    .for_each(|(left, right)| max_price = max_price.max(left + right));

                cache[index] = max_price;
            }

            row_start += n;
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2312](https://leetcode.cn/problems/selling-pieces-of-wood/description/) · [LeetCode #2312](https://leetcode.com/problems/selling-pieces-of-wood/description/)。
