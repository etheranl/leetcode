# [2469. 温度转换 (Convert the Temperature)](https://leetcode.cn/problems/convert-the-temperature/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-the-temperature/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-the-temperature/description/) | 源码：[JavaScript](./2469%20Convert%20the%20Temperature.js) · [Go](./2469%20Convert%20the%20Temperature.go) · [Rust](./2469%20Convert%20the%20Temperature.rs)

## 题目描述

<p>给你一个四舍五入到两位小数的非负浮点数 <code>celsius</code> 来表示温度，以 <strong>摄氏度</strong>（<strong>Celsius</strong>）为单位。</p>

<p>你需要将摄氏度转换为 <strong>开氏度</strong>（<strong>Kelvin</strong>）和 <strong>华氏度</strong>（<strong>Fahrenheit</strong>），并以数组 <code>ans = [kelvin, fahrenheit]</code> 的形式返回结果。</p>

<p>返回数组<em> <code>ans</code></em> 。与实际答案误差不超过 <code>10<sup>-5</sup></code> 的会视为正确答案<strong>。</strong></p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>开氏度 = 摄氏度 + 273.15</code></li>
	<li><code>华氏度 = 摄氏度 * 1.80 + 32.00</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre><strong>输入：</strong>celsius = 36.50
<strong>输出：</strong>[309.65000,97.70000]
<strong>解释：</strong>36.50 摄氏度：转换为开氏度是 309.65 ，转换为华氏度是 97.70 。</pre>

<p><strong>示例 2 ：</strong></p>

<pre><strong>输入：</strong>celsius = 122.11
<strong>输出：</strong>[395.26000,251.79800]
<strong>解释：</strong>122.11 摄氏度：转换为开氏度是 395.26 ，转换为华氏度是 251.798 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= celsius &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 开氏与华氏都是摄氏的仿射变换，按公式各算一次即可。

直接根据题意模拟即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Kelvin and Fahrenheit are affine in Celsius; apply the two formulas once.

We can directly simulate according to the problem description.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入摄氏温度 celsius"]) --> A["计算开氏度 kelvin = celsius + 273.15"]
    A --> B["计算华氏度 fahrenheit = celsius × 1.8 + 32"]
    B --> Z(["返回 [kelvin, fahrenheit]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2469 Convert the Temperature.js](./2469%20Convert%20the%20Temperature.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-the-temperature/description/
 */

/**
 * @param {number} celsius
 * @return {number[]}
 */
function convertTemperature(celsius) {
    return [
        celsius + 273.15,
        celsius * 1.8 + 32
    ];
}
```

### Go

> 源码：[2469 Convert the Temperature.go](./2469%20Convert%20the%20Temperature.go)

```go
// @desc see:https://leetcode.com/problems/convert-the-temperature/description/

func convertTemperature(celsius float64) []float64 {
	return []float64{celsius + 273.15, celsius*1.8 + 32}
}
```

### Rust

> 源码：[2469 Convert the Temperature.rs](./2469%20Convert%20the%20Temperature.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-the-temperature/description/

impl Solution {
    pub fn convert_temperature(celsius: f64) -> Vec<f64> {
        vec![celsius + 273.15, celsius * 1.8 + 32.0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2469](https://leetcode.cn/problems/convert-the-temperature/description/) · [LeetCode #2469](https://leetcode.com/problems/convert-the-temperature/description/)。
