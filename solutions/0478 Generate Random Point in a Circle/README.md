# [478. 在圆内随机生成点 (Generate Random Point in a Circle)](https://leetcode.cn/problems/generate-random-point-in-a-circle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`、`拒绝采样`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-random-point-in-a-circle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-random-point-in-a-circle/description/) · [源码文件](./478%20Generate%20Random%20Point%20in%20a%20Circle.js)

## 题目描述

<p>给定圆的半径和圆心的位置，实现函数 <code>randPoint</code> ，在圆中产生均匀随机点。</p>

<p>实现&nbsp;<code>Solution</code>&nbsp;类:</p>

<ul>
	<li><code>Solution(double radius, double x_center, double y_center)</code>&nbsp;用圆的半径&nbsp;<code>radius</code>&nbsp;和圆心的位置<code> (x_center, y_center)</code> 初始化对象</li>
	<li><code>randPoint()</code>&nbsp;返回圆内的一个随机点。圆周上的一点被认为在圆内。答案作为数组返回 <code>[x, y]</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: 
</strong>["Solution","randPoint","randPoint","randPoint"]
[[1.0, 0.0, 0.0], [], [], []]
<strong>输出: </strong>[null, [-0.02493, -0.38077], [0.82314, 0.38945], [0.36572, 0.17248]]
<strong>解释:</strong>
Solution solution = new Solution(1.0, 0.0, 0.0);
solution.randPoint ();//返回[-0.02493，-0.38077]
solution.randPoint ();//返回[0.82314,0.38945]
solution.randPoint ();//返回[0.36572,0.17248]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;&nbsp;radius &lt;= 10<sup>8</sup></code></li>
	<li><code>-10<sup>7</sup>&nbsp;&lt;= x_center, y_center &lt;= 10<sup>7</sup></code></li>
	<li><code>randPoint</code> 最多被调用&nbsp;<code>3 * 10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 圆盘上均匀采样。若半径均匀、角度均匀，点会往圆心挤。面积元是 $r\,dr\,d\theta$，应对 $r^2$ 均匀。
>
> 取 $\textit{length}=\sqrt{U(0,R^2)}$，角度 $U(0,2\pi)$，再化为直角坐标并加上圆心。
>
> 对半径平方开方，使环形面积与概率成正比，采样才均匀。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a uniform point in a disk. A uniform radius plus a uniform angle piles points near the center. The area element is $r\,dr\,d\theta$, so $r^2$ should be uniform.
>
> Draw $\textit{length}=\sqrt{U(0,R^2)}$ and an angle $U(0,2\pi)$, convert to Cartesian, and add the center.
>
> The square root of a uniform square-radius makes ring area proportional to probability.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入圆半径 radius 与圆心坐标 (x, y)"]) --> A["按面积均匀分布生成随机半径 r = radius * sqrt(U(0, 1))"]
    A --> B["生成均匀随机极角 theta = U(0, 2 * pi)"]
    B --> C["转换为直角坐标 [x + r * cos(theta), y + r * sin(theta)]"]
    C --> Z(["返回圆内随机点坐标"])
```

## 代码实现 / Implementation

> 源码：[478 Generate Random Point in a Circle.js](./478%20Generate%20Random%20Point%20in%20a%20Circle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-random-point-in-a-circle/description/
 */

/**
 * @param {number} radius
 * @param {number} x_center
 * @param {number} y_center
 */
var Solution = function (radius, x_center, y_center) {
  this.radius = radius;
  this.x = x_center;
  this.y = y_center;
};

/**
 * @return {number[]}
 */
Solution.prototype.randPoint = function () {
  const r = this.radius * Math.sqrt(Math.random()), theta = 2 * Math.PI * Math.random();
  return [this.x + r * Math.cos(theta), this.y + r * Math.sin(theta)];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #478](https://leetcode.cn/problems/generate-random-point-in-a-circle/description/) · [LeetCode #478](https://leetcode.com/problems/generate-random-point-in-a-circle/description/)。
