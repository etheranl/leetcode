# [2280. 表示一个折线图的最少线段数 (Minimum Lines to Represent a Line Chart)](https://leetcode.cn/problems/minimum-lines-to-represent-a-line-chart/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`数论`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-lines-to-represent-a-line-chart/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/description/) | 源码：[JavaScript](./2280%20Minimum%20Lines%20to%20Represent%20a%20Line%20Chart.js) · [Go](./2280%20Minimum%20Lines%20to%20Represent%20a%20Line%20Chart.go) · [Rust](./2280%20Minimum%20Lines%20to%20Represent%20a%20Line%20Chart.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>stockPrices</code> ，其中&nbsp;<code>stockPrices[i] = [day<sub>i</sub>, price<sub>i</sub>]</code>&nbsp;表示股票在&nbsp;<code>day<sub>i</sub></code>&nbsp;的价格为&nbsp;<code>price<sub>i</sub></code>&nbsp;。<strong>折线图</strong>&nbsp;是一个二维平面上的若干个点组成的图，横坐标表示日期，纵坐标表示价格，折线图由相邻的点连接而成。比方说下图是一个例子：</p>
<img alt="" src="./images/1920px-pushkin_population_historysvg.png" style="width: 500px; height: 313px;">
<p>请你返回要表示一个折线图所需要的 <strong>最少线段数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex0.png" style="width: 400px; height: 400px;"></p>

<pre><b>输入：</b>stockPrices = [[1,7],[2,6],[3,5],[4,4],[5,4],[6,3],[7,2],[8,1]]
<b>输出：</b>3
<strong>解释：</strong>
上图为输入对应的图，横坐标表示日期，纵坐标表示价格。
以下 3 个线段可以表示折线图：
- 线段 1 （红色）从 (1,7) 到 (4,4) ，经过 (1,7) ，(2,6) ，(3,5) 和 (4,4) 。
- 线段 2 （蓝色）从 (4,4) 到 (5,4) 。
- 线段 3 （绿色）从 (5,4) 到 (8,1) ，经过 (5,4) ，(6,3) ，(7,2) 和 (8,1) 。
可以证明，无法用少于 3 条线段表示这个折线图。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 325px; height: 325px;"></p>

<pre><b>输入：</b>stockPrices = [[3,4],[1,2],[7,8],[2,3]]
<b>输出：</b>1
<strong>解释：</strong>
如上图所示，折线图可以用一条线段表示。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= stockPrices.length &lt;= 10<sup>5</sup></code></li>
	<li><code>stockPrices[i].length == 2</code></li>
	<li><code>1 &lt;= day<sub>i</sub>, price<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li>所有&nbsp;<code>day<sub>i</sub></code>&nbsp;<strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：斜率比较

> **思考**
>
> 按日期连折线，共线的连续段只需一条直线。点数 $10^5$，日期互异。先按日期排序，再判断相邻两段斜率是否相同。用除法比斜率会有浮点误差，应改成交叉相乘。
>
> 维护上一段 $(\Delta x,\Delta y)$，若 $\Delta y\cdot\Delta x_1 \ne \Delta x\cdot\Delta y_1$ 则需要新的一条线。单个点贡献 $0$ 条。

需要注意：

1. 只有一个点时，需要的线段数为 0；
1. 利用除法计算斜率时，会有浮点误差，可以改成乘法比较。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We connect prices by day; collinear consecutive segments share one line. There are $10^5$ points with distinct days. Sort by day and test whether adjacent slopes match. Division is noisy, so compare with cross multiplication.
>
> Keep the previous $(\Delta x,\Delta y)$; a new line is needed when $\Delta y\cdot\Delta x_1 \ne \Delta x\cdot\Delta y_1$. A single point uses zero lines.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 stockPrices"]) --> A["按横坐标时间升序排序"]
    A --> B{"点数 ≤ 1?"}
    B -->|"是"| Z1(["返回 0"])
    B -->|"否"| C["遍历相邻点对算增量 (dx, dy)"]
    C --> D{"交叉相乘 dy×pre_dx ≠ dx×pre_dy?"}
    D -->|"是"| E["线段计数加一并更新上段斜率"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z2(["返回最少折线段数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2280 Minimum Lines to Represent a Line Chart.js](./2280%20Minimum%20Lines%20to%20Represent%20a%20Line%20Chart.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/description/
 */

/**
 * @param {number[][]} stockPrices
 * @return {number}
 */
function minimumLines(stockPrices) {
    const n = stockPrices.length;
    stockPrices.sort((a, b)=>a[0] - b[0]);
    let ans = 0;
    let pre = [
        BigInt(0),
        BigInt(0)
    ];
    for(let i = 1; i < n; i++){
        const [x1, y1] = stockPrices[i - 1];
        const [x2, y2] = stockPrices[i];
        const dx = BigInt(x2 - x1), dy = BigInt(y2 - y1);
        if (i == 1 || dx * pre[1] !== dy * pre[0]) ans++;
        pre = [
            dx,
            dy
        ];
    }
    return ans;
}
```

### Go

> 源码：[2280 Minimum Lines to Represent a Line Chart.go](./2280%20Minimum%20Lines%20to%20Represent%20a%20Line%20Chart.go)

```go
// @desc see:https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/description/

func minimumLines(stockPrices [][]int) int {
	ans := 0
	sort.Slice(stockPrices, func(i, j int) bool { return stockPrices[i][0] < stockPrices[j][0] })
	for i, dx, dy := 1, 0, 1; i < len(stockPrices); i++ {
		x, y := stockPrices[i-1][0], stockPrices[i-1][1]
		x1, y1 := stockPrices[i][0], stockPrices[i][1]
		dx1, dy1 := x1-x, y1-y
		if dy*dx1 != dx*dy1 {
			ans++
		}
		dx, dy = dx1, dy1
	}
	return ans
}
```

### Rust

> 源码：[2280 Minimum Lines to Represent a Line Chart.rs](./2280%20Minimum%20Lines%20to%20Represent%20a%20Line%20Chart.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/description/

impl Solution {
    pub fn minimum_lines(stock_prices: Vec<Vec<i32>>) -> i32 {
        let mut stock_prices = stock_prices
            .into_iter()
            .map(|prices| <[_; 2]>::map(prices.try_into().ok().unwrap(), i32::cast_unsigned))
            .collect::<Vec<_>>();

        stock_prices.sort_unstable_by_key(|&[day, _]| day);

        let mut prev_day = 0;
        let mut prev_price = i32::MAX;
        let mut prev_ratio = (1, 0);
        let mut result = -1;

        for [day, price] in stock_prices {
            let ratio = (price.cast_signed() - prev_price, (day - prev_day).cast_signed());

            result +=
                i32::from(i64::from(prev_ratio.0) * i64::from(ratio.1) != i64::from(prev_ratio.1) * i64::from(ratio.0));

            prev_day = day;
            prev_price = price.cast_signed();
            prev_ratio = ratio;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2280](https://leetcode.cn/problems/minimum-lines-to-represent-a-line-chart/description/) · [LeetCode #2280](https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/description/)。
