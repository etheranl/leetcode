# [2110. 股票平滑下跌阶段的数目 (Number of Smooth Descent Periods of a Stock)](https://leetcode.cn/problems/number-of-smooth-descent-periods-of-a-stock/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`双指针`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-smooth-descent-periods-of-a-stock/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/description/) | 源码：[JavaScript](./2110%20Number%20of%20Smooth%20Descent%20Periods%20of%20a%20Stock.js) · [Go](./2110%20Number%20of%20Smooth%20Descent%20Periods%20of%20a%20Stock.go) · [Rust](./2110%20Number%20of%20Smooth%20Descent%20Periods%20of%20a%20Stock.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>prices</code>&nbsp;，表示一支股票的历史每日股价，其中&nbsp;<code>prices[i]</code>&nbsp;是这支股票第&nbsp;<code>i</code>&nbsp;天的价格。</p>

<p>一个 <strong>平滑下降的阶段</strong>&nbsp;定义为：对于&nbsp;<strong>连续一天或者多天</strong>&nbsp;，每日股价都比 <strong>前一日股价恰好少 </strong><code>1</code>&nbsp;，这个阶段第一天的股价没有限制。</p>

<p>请你返回 <strong>平滑下降阶段</strong>&nbsp;的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>prices = [3,2,1,4]
<b>输出：</b>7
<b>解释：</b>总共有 7 个平滑下降阶段：
[3], [2], [1], [4], [3,2], [2,1] 和 [3,2,1]
注意，仅一天按照定义也是平滑下降阶段。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>prices = [8,6,7,7]
<b>输出：</b>4
<b>解释：</b>总共有 4 个连续平滑下降阶段：[8], [6], [7] 和 [7]
由于 8 - 6 ≠ 1 ，所以 [8,6] 不是平滑下降阶段。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>prices = [1]
<b>输出：</b>1
<b>解释：</b>总共有 1 个平滑下降阶段：[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 平滑下降阶段是一段连续下标，且相邻元素恰好相差 $1$。长度为 $L$ 的阶段包含 $L(L+1)/2$ 个非空子段。若枚举所有子数组再验证，时间为 $O(n^2)$，在 $n\le 10^5$ 时不可行。
>
> 最长平滑段互不重叠、可贪心切分：从左端尽量向右延伸，直到相邻差不再为 $1$，该段的子段数可直接用公式计算。
>
> 双指针 $i$、 $j$ 划出每一段，累加三角形数后再从 $j$ 开始下一段。

我们定义一个答案变量 $\textit{ans}$，初始值为 $0$。

接下来，我们使用双指针 $i$ 和 $j$，分别指向当前平滑下降阶段的第一天和最后一天的下一天。初始时 $i = 0$, $j = 0$。

从左到右遍历数组 $\textit{prices}$，对于每个位置 $i$，我们将 $j$ 向右移动，直到 $j$ 到达数组末尾或者 $\textit{prices}[j - 1] - \textit{prices}[j] \neq 1$ 为止。此时， $\textit{cnt} = j - i$ 即为当前平滑下降阶段的长度，我们累加 $\frac{(1 + \textit{cnt}) \times \textit{cnt}}{2}$ 到答案变量 $\textit{ans}$ 中。接下来将 $i$ 更新为 $j$，继续遍历。

遍历结束后，返回答案变量 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A smooth descent is a contiguous index range whose adjacent values differ by exactly $1$. A run of length $L$ contains $L(L+1)/2$ nonempty subarrays. Checking every subarray is $O(n^2)$ and fails for $n\le 10^5$.
>
> Maximal smooth runs are disjoint and can be cut greedily: extend right while the adjacent difference stays $1$, then add the triangular count for that run.
>
> Pointers $i$ and $j$ mark each run; after adding $\textit{cnt}(\textit{cnt}+1)/2$ we restart from $j$.

We define an answer variable $\textit{ans}$ with an initial value of $0$.

Next, we use two pointers $i$ and $j$, which point to the first day of the current smooth descent period and the day after the last day, respectively. Initially, $i = 0$ and $j = 0$.

We traverse the array $\textit{prices}$ from left to right. For each position $i$, we move $j$ to the right until $j$ reaches the end of the array or $\textit{prices}[j - 1] - \textit{prices}[j] \neq 1$. At this point, $\textit{cnt} = j - i$ is the length of the current smooth descent period, and we add $\frac{(1 + \textit{cnt}) \times \textit{cnt}}{2}$ to the answer variable $\textit{ans}$. Then we update $i$ to $j$ and continue traversing.

After the traversal ends, we return the answer variable $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入价格数组 prices, 初始化 ans = 0, i = 0"]) --> A{"起点 i 小于 n?"}
    A -->|"否"| Z(["返回平滑下跌阶段总数 ans"])
    A -->|"是"| B["置 j = i + 1, 向右扩至相邻差不等于 1"]
    B --> C["计算极长平滑段长度 cnt = j - i"]
    C --> D["累加子段数目 ans += cnt × (cnt + 1) / 2"]
    D --> E["更新下一段起点 i = j"]
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2110 Number of Smooth Descent Periods of a Stock.js](./2110%20Number%20of%20Smooth%20Descent%20Periods%20of%20a%20Stock.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
function getDescentPeriods(prices) {
    let ans = 0;
    const n = prices.length;
    for(let i = 0, j = 0; i < n; i = j){
        j = i + 1;
        while(j < n && prices[j - 1] - prices[j] === 1){
            ++j;
        }
        const cnt = j - i;
        ans += Math.floor((1 + cnt) * cnt / 2);
    }
    return ans;
}
```

### Go

> 源码：[2110 Number of Smooth Descent Periods of a Stock.go](./2110%20Number%20of%20Smooth%20Descent%20Periods%20of%20a%20Stock.go)

```go
// @desc see:https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/description/

func getDescentPeriods(prices []int) (ans int64) {
	n := len(prices)
	for i, j := 0, 0; i < n; i = j {
		j = i + 1
		for j < n && prices[j-1]-prices[j] == 1 {
			j++
		}
		cnt := j - i
		ans += int64((1 + cnt) * cnt / 2)
	}
	return
}
```

### Rust

> 源码：[2110 Number of Smooth Descent Periods of a Stock.rs](./2110%20Number%20of%20Smooth%20Descent%20Periods%20of%20a%20Stock.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/description/

impl Solution {
    pub fn get_descent_periods(prices: Vec<i32>) -> i64 {
        let mut ans: i64 = 0;
        let n: usize = prices.len();
        let mut i: usize = 0;

        while i < n {
            let mut j: usize = i + 1;
            while j < n && prices[j - 1] - prices[j] == 1 {
                j += 1;
            }
            let cnt: i64 = (j - i) as i64;
            ans += (1 + cnt) * cnt / 2;
            i = j;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2110](https://leetcode.cn/problems/number-of-smooth-descent-periods-of-a-stock/description/) · [LeetCode #2110](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/description/)。
