# [3986. 统计起止时间经过的秒数 (Number of Elapsed Seconds Between Two Times)](https://leetcode.cn/problems/number-of-elapsed-seconds-between-two-times/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-elapsed-seconds-between-two-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/description/) · [源码文件](./3986%20Number%20of%20Elapsed%20Seconds%20Between%20Two%20Times.js)

## 题目描述

<p>给你两个有效时间 <code>startTime</code> 和 <code>endTime</code>，它们均以字符串形式表示，格式为 <code>"HH:MM:SS"</code>。</p>

<p>返回从 <code>startTime</code> 到 <code>endTime</code> 经过的秒数（包含两个端点）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">startTime = "01:00:00", endTime = "01:00:25"</span></p>

<p><strong>输出：</strong> <span class="example-io">25</span></p>

<p><strong>解释：</strong></p>

<p><code>endTime</code> 比 <code>startTime</code> 晚 25 秒。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">startTime = "12:34:56", endTime = "13:00:00"</span></p>

<p><strong>输出：</strong> <span class="example-io">1504</span></p>

<p><strong>解释：</strong></p>

<p><code>endTime</code> 比 <code>startTime</code> 晚 25 分 4 秒，共计 1504 秒。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>startTime.length == 8</code></li>
	<li><code>endTime.length == 8</code></li>
	<li><code>startTime</code> 和 <code>endTime</code> 均为格式 <code>"HH:MM:SS"</code> 的有效时间</li>
	<li><code>00 &lt;= HH &lt;= 23</code></li>
	<li><code>00 &lt;= MM &lt;= 59</code></li>
	<li><code>00 &lt;= SS &lt;= 59</code></li>
	<li><code>endTime</code> 不早于 <code>startTime</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 时间已保证 $\textit{endTime}$ 不早于 $\textit{startTime}$，化为从午夜起的秒数相减即可。 $\textit{HH}\cdot 3600+\textit{MM}\cdot 60+\textit{SS}$ 对两个串各算一次。
>
> 无需处理跨日。

将时间字符串转换为从 $00$:$00$:$00$ 起经过的秒数，即 $\textit{HH} \times 3600 + \textit{MM} \times 60 + \textit{SS}$，再计算两个时间对应秒数之差即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $\textit{endTime}$ is never earlier than $\textit{startTime}$, so convert both to seconds from midnight and subtract. Each string is $\textit{HH}\cdot 3600+\textit{MM}\cdot 60+\textit{SS}$.
>
> No wrap across midnight is required.

Convert each time string into the number of seconds elapsed since $00$:$00$:$00$, i.e. $\textit{HH} \times 3600 + \textit{MM} \times 60 + \textit{SS}$, then return the difference between the two values.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起止时间串 startTime 与 endTime"]) --> A["解析时分秒计算从午夜起秒数函数 f(s)"]
    A --> B["计算 startSec = f(startTime)"]
    B --> C["计算 endSec = f(endTime)"]
    C --> Z(["返回秒数之差 endSec - startSec"])
```

## 代码实现 / Implementation

> 源码：[3986 Number of Elapsed Seconds Between Two Times.js](./3986%20Number%20of%20Elapsed%20Seconds%20Between%20Two%20Times.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/description/
 */

/**
 * @param {string} startTime
 * @param {string} endTime
 * @return {number}
 */
function secondsBetweenTimes(startTime, endTime) {
    return f(endTime) - f(startTime);
}
function f(s) {
    return parseInt(s.slice(0, 2)) * 3600 + parseInt(s.slice(3, 5)) * 60 + parseInt(s.slice(6));
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3986](https://leetcode.cn/problems/number-of-elapsed-seconds-between-two-times/description/) · [LeetCode #3986](https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/description/)。
