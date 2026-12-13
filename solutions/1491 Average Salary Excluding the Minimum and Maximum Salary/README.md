# [1491. 去掉最低工资和最高工资后的工资平均值 (Average Salary Excluding the Minimum and Maximum Salary)](https://leetcode.cn/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/) | 源码：[JavaScript](./1491%20Average%20Salary%20Excluding%20the%20Minimum%20and%20Maximum%20Salary.js) · [Go](./1491%20Average%20Salary%20Excluding%20the%20Minimum%20and%20Maximum%20Salary.go) · [Rust](./1491%20Average%20Salary%20Excluding%20the%20Minimum%20and%20Maximum%20Salary.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>salary</code>&nbsp;，数组里每个数都是 <strong>唯一</strong>&nbsp;的，其中&nbsp;<code>salary[i]</code> 是第&nbsp;<code>i</code>&nbsp;个员工的工资。</p>

<p>请你返回去掉最低工资和最高工资以后，剩下员工工资的平均值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>salary = [4000,3000,1000,2000]
<strong>输出：</strong>2500.00000
<strong>解释：</strong>最低工资和最高工资分别是 1000 和 4000 。
去掉最低工资和最高工资以后的平均工资是 (2000+3000)/2= 2500
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>salary = [1000,2000,3000]
<strong>输出：</strong>2000.00000
<strong>解释：</strong>最低工资和最高工资分别是 1000 和 3000 。
去掉最低工资和最高工资以后的平均工资是 (2000)/1= 2000
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>salary = [6000,5000,4000,3000,2000,1000]
<strong>输出：</strong>3500.00000
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>salary = [8000,9000,2000,3000,6000,1000]
<strong>输出：</strong>4750.00000
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= salary.length &lt;= 100</code></li>
	<li><code>10^3&nbsp;&lt;= salary[i] &lt;= 10^6</code></li>
	<li><code>salary[i]</code>&nbsp;是唯一的。</li>
	<li>与真实值误差在&nbsp;<code>10^-5</code> 以内的结果都将视为正确答案。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 100$ 且工资互异。总和减去最小、最大后再除以 $n-2$。

按题意模拟即可。

遍历数组，求出最大值和最小值，并且累加和，然后求出去掉最大值和最小值后的平均值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{salary}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n\le 100$ and salaries are unique. Subtract the min and max from the sum and divide by $n-2$.

Simulate according to the problem's requirements.

Traverse the array, find the maximum and minimum values, and accumulate the sum. Then calculate the average value after removing the maximum and minimum values.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{salary}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 salary 数组"]) --> A["初始化 sum = 0，min = 无穷大，max = 负无穷"]
    A --> B["遍历工资 v：累加 sum 并更新 min 与 max"]
    B --> C["扣除最低与最高工资：sum - min - max"]
    C --> Z(["除以 n - 2 返回平均值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1491 Average Salary Excluding the Minimum and Maximum Salary.js](./1491%20Average%20Salary%20Excluding%20the%20Minimum%20and%20Maximum%20Salary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/
 */

/**
 * @param {number[]} salary
 * @return {number}
 */
function average(salary) {
    let max = -Infinity;
    let min = Infinity;
    let sum = 0;
    for (const v of salary){
        sum += v;
        max = Math.max(max, v);
        min = Math.min(min, v);
    }
    return (sum - max - min) / (salary.length - 2);
}
```

### Go

> 源码：[1491 Average Salary Excluding the Minimum and Maximum Salary.go](./1491%20Average%20Salary%20Excluding%20the%20Minimum%20and%20Maximum%20Salary.go)

```go
// @desc see:https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/

func average(salary []int) float64 {
	s := 0
	mi, mx := 10000000, 0
	for _, v := range salary {
		s += v
		mi = min(mi, v)
		mx = max(mx, v)
	}
	s -= (mi + mx)
	return float64(s) / float64(len(salary)-2)
}
```

### Rust

> 源码：[1491 Average Salary Excluding the Minimum and Maximum Salary.rs](./1491%20Average%20Salary%20Excluding%20the%20Minimum%20and%20Maximum%20Salary.rs)

```rust
// @desc see:https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/

impl Solution {
    pub fn average(salary: Vec<i32>) -> f64 {
        let n = salary.len() as i32;
        let mut min = i32::MAX;
        let mut max = i32::MIN;
        let mut sum = 0;
        for &num in salary.iter() {
            min = min.min(num);
            max = max.max(num);
            sum += num;
        }
        f64::from(sum - min - max) / f64::from(n - 2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1491](https://leetcode.cn/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/) · [LeetCode #1491](https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/)。
