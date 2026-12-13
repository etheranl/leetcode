# [1503. 所有蚂蚁掉下来前的最后一刻 (Last Moment Before All Ants Fall Out of a Plank)](https://leetcode.cn/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/) | 源码：[JavaScript](./1503%20Last%20Moment%20Before%20All%20Ants%20Fall%20Out%20of%20a%20Plank.js) · [Go](./1503%20Last%20Moment%20Before%20All%20Ants%20Fall%20Out%20of%20a%20Plank.go) · [Rust](./1503%20Last%20Moment%20Before%20All%20Ants%20Fall%20Out%20of%20a%20Plank.rs)

## 题目描述

<p>有一块木板，长度为 <code>n</code> 个 <strong>单位</strong> 。一些蚂蚁在木板上移动，每只蚂蚁都以 <strong>每秒一个单位</strong> 的速度移动。其中，一部分蚂蚁向 <strong>左</strong> 移动，其他蚂蚁向 <strong>右</strong> 移动。</p>

<p>当两只向 <strong>不同</strong> 方向移动的蚂蚁在某个点相遇时，它们会同时改变移动方向并继续移动。假设更改方向不会花费任何额外时间。</p>

<p>而当蚂蚁在某一时刻 <code>t</code> 到达木板的一端时，它立即从木板上掉下来。</p>

<p>给你一个整数 <code>n</code> 和两个整数数组 <code>left</code> 以及 <code>right</code> 。两个数组分别标识向左或者向右移动的蚂蚁在 <code>t = 0</code> 时的位置。请你返回最后一只蚂蚁从木板上掉下来的时刻。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p>&nbsp;</p>

<p><img alt="" src="./images/ants.jpg" style="height: 610px; width: 450px;" /></p>

<pre>
<strong>输入：</strong>n = 4, left = [4,3], right = [0,1]
<strong>输出：</strong>4
<strong>解释：</strong>如上图所示：
-下标 0 处的蚂蚁命名为 A 并向右移动。
-下标 1 处的蚂蚁命名为 B 并向右移动。
-下标 3 处的蚂蚁命名为 C 并向左移动。
-下标 4 处的蚂蚁命名为 D 并向左移动。
请注意，蚂蚁在木板上的最后时刻是 t = 4 秒，之后蚂蚁立即从木板上掉下来。（也就是说在 t = 4.0000000001 时，木板上没有蚂蚁）。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ants2.jpg" style="height: 101px; width: 639px;" /></p>

<pre>
<strong>输入：</strong>n = 7, left = [], right = [0,1,2,3,4,5,6,7]
<strong>输出：</strong>7
<strong>解释：</strong>所有蚂蚁都向右移动，下标为 0 的蚂蚁需要 7 秒才能从木板上掉落。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/ants3.jpg" style="height: 100px; width: 639px;" /></p>

<pre>
<strong>输入：</strong>n = 7, left = [0,1,2,3,4,5,6,7], right = []
<strong>输出：</strong>7
<strong>解释：</strong>所有蚂蚁都向左移动，下标为 7 的蚂蚁需要 7 秒才能从木板上掉落。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^4</code></li>
	<li><code>0 &lt;= left.length &lt;= n + 1</code></li>
	<li><code>0 &lt;= left[i] &lt;= n</code></li>
	<li><code>0 &lt;= right.length &lt;= n + 1</code></li>
	<li><code>0 &lt;= right[i] &lt;= n</code></li>
	<li><code>1 &lt;= left.length + right.length &lt;= n + 1</code></li>
	<li><code>left</code> 和 <code>right</code> 中的所有值都是唯一的，并且每个值 <strong>只能出现在二者之一</strong> 中。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 若按秒模拟每只蚂蚁的位置，并在相遇时改向，时间可达到木板长度与蚂蚁数的乘积，在 $n\le 10^4$ 时尚可，但实现烦琐且没有必要。
>
> 两蚁相遇后各自掉头，其后续轨迹与彼此穿过、继续沿原方向前进完全相同。因此碰撞可以忽略，答案就是向左蚂蚁走到 $0$、向右蚂蚁走到 $n$ 所需时间的最大值。

题目关键点在于两只蚂蚁相遇，然后分别调转方向的情况，实际上相当于两只蚂蚁继续往原来的方向移动。因此，我们只需要求出所有蚂蚁中最远的那只蚂蚁的移动距离即可。

注意 $\textit{left}$ 和 $\textit{right}$ 数组的长度可能为 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为木板的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Simulating every second and reversing on collisions costs time proportional to the plank length times the number of ants. That can pass for $n\le 10^4$, yet it is clumsy and unnecessary.
>
> When two ants meet and turn around, their later positions coincide with the paths they would take if they passed through each other. Collisions can therefore be ignored, and the answer is the maximum time for a left-going ant to reach $0$ or a right-going ant to reach $n$.

The key point of the problem is that when two ants meet and then turn around, it is equivalent to the two ants continuing to move in their original directions. Therefore, we only need to find the maximum distance moved by any ant.

Note that the lengths of the $\textit{left}$ and $\textit{right}$ arrays may be $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the plank.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入木板长 n、left 与 right"]) --> A["碰撞掉头等效于两蚁彼此穿过继续走"]
    A --> B["遍历 left 算各蚂蚁到 0 的距离 x，取最大值"]
    B --> C["遍历 right 算各蚂蚁到 n 的距离 n - x，取最大值"]
    C --> Z(["返回两侧最大耗时"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1503 Last Moment Before All Ants Fall Out of a Plank.js](./1503%20Last%20Moment%20Before%20All%20Ants%20Fall%20Out%20of%20a%20Plank.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/
 */

/**
 * @param {number} n
 * @param {number[]} left
 * @param {number[]} right
 * @return {number}
 */
function getLastMoment(n, left, right) {
    let ans = 0;
    for (const x of left){
        ans = Math.max(ans, x);
    }
    for (const x of right){
        ans = Math.max(ans, n - x);
    }
    return ans;
}
```

### Go

> 源码：[1503 Last Moment Before All Ants Fall Out of a Plank.go](./1503%20Last%20Moment%20Before%20All%20Ants%20Fall%20Out%20of%20a%20Plank.go)

```go
// @desc see:https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/

func getLastMoment(n int, left []int, right []int) (ans int) {
	for _, x := range left {
		ans = max(ans, x)
	}
	for _, x := range right {
		ans = max(ans, n-x)
	}
	return
}
```

### Rust

> 源码：[1503 Last Moment Before All Ants Fall Out of a Plank.rs](./1503%20Last%20Moment%20Before%20All%20Ants%20Fall%20Out%20of%20a%20Plank.rs)

```rust
// @desc see:https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/

impl Solution {
    pub fn get_last_moment(n: i32, left: Vec<i32>, right: Vec<i32>) -> i32 {
        let left_fall = left.iter().copied().max().unwrap_or(0);
        let right_fall = right.iter().copied().min().map_or(0, |x| n - x);

        left_fall.max(right_fall)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1503](https://leetcode.cn/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/) · [LeetCode #1503](https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/)。
