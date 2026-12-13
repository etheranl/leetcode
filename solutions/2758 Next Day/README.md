# [2758. 下一天 (Next Day) 🔒](https://leetcode.cn/problems/next-day/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/next-day/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-day/description/) | 源码：[JavaScript](./2758%20Next%20Day.js)

## 题目描述

<p>请你编写一个有关日期对象的方法，使得任何日期对象都可以调用 <code>date.nextDay()</code> 方法，然后返回调用日期对象的下一天，格式为 YYYY-MM-DD 。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>date = "2014-06-20"
<b>输出：</b>"2014-06-21"
<b>解释：</b>
const date = new Date("2014-06-20");
date.nextDay(); // "2014-06-21"
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>date = "2017-10-31"
<strong>输出：</strong>"2017-11-01"
<b>解释：</b>日期 2017-10-31 的下一天是 2017-11-01.
</pre>

<p>&nbsp;</p>

<p><strong>Constraints:</strong></p>

<ul>
	<li><code>new Date(date)</code> 是一个有效的日期对象</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 给 $\textit{Date}$ 增加返回次日 $\textit{YYYY}\text{-}\textit{MM}\text{-}\textit{DD}$ 的方法。手写闰年与月份天数容易出错，标准库已处理进位。
>
> 复制当前时间戳后 $\textit{setDate}(\textit{getDate}()+1)$，再取 ISO 字符串的日期部分，避免改动原对象。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Extend $\textit{Date}$ with a method that returns the next calendar day as $\textit{YYYY}\text{-}\textit{MM}\text{-}\textit{DD}$. Hand-rolled month lengths and leap years are easy to get wrong.
>
> Copy the timestamp, $\textit{setDate}(\textit{getDate}()+1)$, and slice the ISO date so the original instance is left unchanged.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 Date 实例的 nextDay()"]) --> A["使用 this.valueOf() 复制新 Date 对象"]
    A --> B["调用 setDate(getDate() + 1) 自动处理进位"]
    B --> C["调用 toISOString() 转为标准时间串"]
    C --> Z(["截取前 10 位 YYYY-MM-DD 返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2758 Next Day.js](./2758%20Next%20Day.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-day/description/
 */

Date.prototype.nextDay = function() {
    const date = new Date(this.valueOf());
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2758](https://leetcode.cn/problems/next-day/description/) · [LeetCode #2758](https://leetcode.com/problems/next-day/description/)。
