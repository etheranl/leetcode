# [2777. 日期范围生成器 (Date Range Generator) 🔒](https://leetcode.cn/problems/date-range-generator/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/date-range-generator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/date-range-generator/description/) | 源码：[JavaScript](./2777%20Date%20Range%20Generator.js)

## 题目描述

<p>现给定起始日期 <code>start</code> 、结束日期 <code>end</code> 和正整数 <code>step</code> ，返回一个生成器对象，该生成器对象按照从 <code>start</code> 到 <code>end</code>（包括 start 和 end ）的范围生成日期。</p>

<p><code>step</code> 的值表示连续生成的日期之间的天数间隔。</p>

<p>所有日期都以字符串格式 <code>YYYY-MM-DD</code> 表示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>start = "2023-04-01", end = "2023-04-04", step = 1
<b>输出：</b>["2023-04-01","2023-04-02","2023-04-03","2023-04-04"]
<b>解释：</b>
const g = dateRangeGenerator(start, end, step);
g.next().value // '2023-04-01'
g.next().value // '2023-04-02'
g.next().value // '2023-04-03'
g.next().value // '2023-04-04'</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>start = "2023-04-10", end = "2023-04-20", step = 3
<b>输出：</b>["2023-04-10","2023-04-13","2023-04-16","2023-04-19"]
<b>解释：</b>
const g = dateRangeGenerator(start, end, step);
g.next().value // '2023-04-10'
g.next().value // '2023-04-13'
g.next().value // '2023-04-16'
g.next().value // '2023-04-19'</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>start = "2023-04-10", end = "2023-04-10", step = 1
<b>输出：</b>["2023-04-10"]
<b>解释：</b>
const g = dateRangeGenerator(start, end, step);
g.next().value // '2023-04-10'
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>new Date(start) &lt;= new Date(end)</code></li>
	<li><code>start</code>&nbsp;和&nbsp;<code>end</code>&nbsp;的日期格式是&nbsp;<code>YYYY-MM-DD</code></li>
	<li><code>0 &lt;= 结束日期与开始日期之间的天数差 &lt;= 1500</code></li>
	<li><code>1 &lt;= step &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按固定步长产出闭区间内的日期字符串。手写儒略日加减容易在月末出错，而 $\textit{Date}$ 的 $\textit{setDate}$ 会自动进位。
>
> 从起始日走到结束日（含），每次 $\textit{yield}$ ISO 日期，再把日份加上 $\textit{step}$。生成器按需暂停，不必预先展开整个区间。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Yield every date in a closed range with a fixed step. Manual Julian-day arithmetic is easy to get wrong at month ends; $\textit{Date}.\textit{setDate}$ carries automatically.
>
> Walk from the start through the end, $\textit{yield}$ the ISO date, then add $\textit{step}$ days. The generator pauses, so the whole range need not be materialized.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 start, end 与步长 step"]) --> A["将 start 与 end 转为 Date 对象"]
    A --> B{"currentDate ≤ endDate?"}
    B -->|"否"| Z(["生成器迭代结束"])
    B -->|"是"| C["yield currentDate 的 YYYY-MM-DD 字符串"]
    C --> D["setDate(getDate() + step) 自动进位"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2777 Date Range Generator.js](./2777%20Date%20Range%20Generator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/date-range-generator/description/
 */

function* dateRangeGenerator(start, end, step) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    let currentDate = startDate;
    while(currentDate <= endDate){
        yield currentDate.toISOString().slice(0, 10);
        currentDate.setDate(currentDate.getDate() + step);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2777](https://leetcode.cn/problems/date-range-generator/description/) · [LeetCode #2777](https://leetcode.com/problems/date-range-generator/description/)。
