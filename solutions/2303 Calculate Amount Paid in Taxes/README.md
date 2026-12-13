# [2303. 计算应缴税款总额 (Calculate Amount Paid in Taxes)](https://leetcode.cn/problems/calculate-amount-paid-in-taxes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-amount-paid-in-taxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-amount-paid-in-taxes/description/) | 源码：[JavaScript](./2303%20Calculate%20Amount%20Paid%20in%20Taxes.js) · [Go](./2303%20Calculate%20Amount%20Paid%20in%20Taxes.go) · [Rust](./2303%20Calculate%20Amount%20Paid%20in%20Taxes.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>brackets</code> ，其中 <code>brackets[i] = [upper<sub>i</sub>, percent<sub>i</sub>]</code> ，表示第 <code>i</code> 个税级的上限是 <code>upper<sub>i</sub></code> ，征收的税率为 <code>percent<sub>i</sub></code> 。税级按上限 <strong>从低到高排序</strong>（在满足 <code>0 &lt; i &lt; brackets.length</code> 的前提下，<code>upper<sub>i-1</sub> &lt; upper<sub>i</sub></code>）。</p>

<p>税款计算方式如下：</p>

<ul>
	<li>不超过 <code>upper<sub>0</sub></code> 的收入按税率 <code>percent<sub>0</sub></code> 缴纳</li>
	<li>接着 <code>upper<sub>1</sub> - upper<sub>0</sub></code> 的部分按税率 <code>percent<sub>1</sub></code> 缴纳</li>
	<li>然后 <code>upper<sub>2</sub> - upper<sub>1</sub></code> 的部分按税率 <code>percent<sub>2</sub></code> 缴纳</li>
	<li>以此类推</li>
</ul>

<p>给你一个整数 <code>income</code> 表示你的总收入。返回你需要缴纳的税款总额。与标准答案误差不超 <code>10<sup>-5</sup></code> 的结果将被视作正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>brackets = [[3,50],[7,10],[12,25]], income = 10
<strong>输出：</strong>2.65000
<strong>解释：</strong>
前 $3 的税率为 50% 。需要支付税款 $3 * 50% = $1.50 。
接下来 $7 - $3 = $4 的税率为 10% 。需要支付税款 $4 * 10% = $0.40 。
最后 $10 - $7 = $3 的税率为 25% 。需要支付税款 $3 * 25% = $0.75 。
需要支付的税款总计 $1.50 + $0.40 + $0.75 = $2.65 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>brackets = [[1,0],[4,25],[5,50]], income = 2
<strong>输出：</strong>0.25000
<strong>解释：</strong>
前 $1 的税率为 0% 。需要支付税款 $1 * 0% = $0 。
剩下 $1 的税率为 25% 。需要支付税款 $1 * 25% = $0.25 。
需要支付的税款总计 $0 + $0.25 = $0.25 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>brackets = [[2,50]], income = 0
<strong>输出：</strong>0.00000
<strong>解释：</strong>
没有收入，无需纳税，需要支付的税款总计 $0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= brackets.length &lt;= 100</code></li>
	<li><code>1 &lt;= upper<sub>i</sub> &lt;= 1000</code></li>
	<li><code>0 &lt;= percent<sub>i</sub> &lt;= 100</code></li>
	<li><code>0 &lt;= income &lt;= 1000</code></li>
	<li><code>upper<sub>i</sub></code> 按递增顺序排列</li>
	<li><code>upper<sub>i</sub></code> 中的所有值 <strong>互不相同</strong></li>
	<li>最后一个税级的上限大于等于 <code>income</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 税级按上限递增且最后一级覆盖全部收入，因此税额由各档实际落入的金额唯一确定。 $\textit{brackets}$ 至多 $100$ 档，按序扫描即可。
>
> 第 $i$ 档的应纳税基数是 $\min(\textit{income}, \textit{upper}_i)$ 与上一档上限之差（若为负则该档未触及）。乘以税率并累加，最后除以 $100$ 得到实缴税款。无需回溯或预计算。

我们遍历 $\textit{brackets}$，对于每个税级，计算该税级的税额，然后累加即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{brackets}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Brackets increase by upper bound and the last one covers all income, so the tax is determined by how much of $\textit{income}$ falls in each band. There are at most $100$ brackets, so a single scan suffices.
>
> The taxable base of bracket $i$ is $\min(\textit{income}, \textit{upper}_i)$ minus the previous upper bound (or zero if the band is not reached). Multiply by the rate, accumulate, and divide by $100$. No backtracking or precomputation is required.

We traverse `brackets`, and for each tax bracket, we calculate the tax amount for that bracket, then accumulate it.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{brackets}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入税级 brackets 与收入 income"]) --> A["初始化总税额 ans = 0 与上档上限 prev = 0"]
    A --> B["顺序遍历每档 [upper, percent]"]
    B --> C["计算落入该档金额 max(0, min(income, upper) - prev)"]
    C --> D["乘以税率 percent 累加至 ans 并更新 prev"]
    D --> B
    B -->|"遍历完所有档"| Z(["返回 ans / 100"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2303 Calculate Amount Paid in Taxes.js](./2303%20Calculate%20Amount%20Paid%20in%20Taxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/calculate-amount-paid-in-taxes/description/
 */

/**
 * @param {number[][]} brackets
 * @param {number} income
 * @return {number}
 */
function calculateTax(brackets, income) {
    let ans = 0;
    let prev = 0;
    for (const [upper, percent] of brackets){
        ans += Math.max(0, Math.min(income, upper) - prev) * percent;
        prev = upper;
    }
    return ans / 100;
}
```

### Go

> 源码：[2303 Calculate Amount Paid in Taxes.go](./2303%20Calculate%20Amount%20Paid%20in%20Taxes.go)

```go
// @desc see:https://leetcode.com/problems/calculate-amount-paid-in-taxes/description/

func calculateTax(brackets [][]int, income int) float64 {
	var ans, prev int
	for _, e := range brackets {
		upper, percent := e[0], e[1]
		ans += max(0, min(income, upper)-prev) * percent
		prev = upper
	}
	return float64(ans) / 100.0
}
```

### Rust

> 源码：[2303 Calculate Amount Paid in Taxes.rs](./2303%20Calculate%20Amount%20Paid%20in%20Taxes.rs)

```rust
// @desc see:https://leetcode.com/problems/calculate-amount-paid-in-taxes/description/

impl Solution {
    pub fn calculate_tax(brackets: Vec<Vec<i32>>, income: i32) -> f64 {
        let mut res = 0f64;
        let mut pre = 0i32;
        for bracket in brackets.iter() {
            res += f64::from(income.min(bracket[0]) - pre) * f64::from(bracket[1]) * 0.01;
            if income <= bracket[0] {
                break;
            }
            pre = bracket[0];
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2303](https://leetcode.cn/problems/calculate-amount-paid-in-taxes/description/) · [LeetCode #2303](https://leetcode.com/problems/calculate-amount-paid-in-taxes/description/)。
