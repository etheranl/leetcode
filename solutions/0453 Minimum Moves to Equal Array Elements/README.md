# [453. 最小操作次数使数组元素相等 (Minimum Moves to Equal Array Elements)](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/description/) | 源码：[JavaScript](./453%20Minimum%20Moves%20to%20Equal%20Array%20Elements.js) · [Go](./453%20Minimum%20Moves%20to%20Equal%20Array%20Elements.go) · [Rust](./453%20Minimum%20Moves%20to%20Equal%20Array%20Elements.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>返回让数组所有元素相等的最小操作次数。</p>

<p>每次操作中，你必须将数组中的&nbsp;<code>n - 1</code> 个元素增加 <code>1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>3
<strong>解释：</strong>
只需要3次操作（注意每次操作会增加两个元素的值）：
[1,2,3]  =&gt;  [2,3,3]  =&gt;  [3,4,3]  =&gt;  [4,4,4]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>答案保证符合 <strong>32-bit</strong> 整数</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 每次把 $n-1$ 个数加一，等价于把剩下那个数减一，直到全部等于最小值。模拟加一会改动整个数组。
>
> 因此答案是每个数减到最小值的次数之和，即 $\sum \textit{nums} - n\cdot\min(\textit{nums})$。
>
> 一次求最小与总和即可，不必真的执行操作。

我们不妨记数组 $\textit{nums}$ 的最小值为 $mi$，数组的和为 $s$，数组的长度为 $n$。

假设最小操作次数为 $k$，最终数组的所有元素都为 $x$，则有：

$$
\begin{aligned}
s + (n - 1) \times k &= n \times x \\
x &= mi + k \\
\end{aligned}
$$

将第二个式子代入第一个式子，得到：

$$
\begin{aligned}
s + (n - 1) \times k &= n \times (mi + k) \\
s + (n - 1) \times k &= n \times mi + n \times k \\
k &= s - n \times mi \\
\end{aligned}
$$

因此，最小操作次数为 $s - n \times mi$。

$|\textit{nums}[i]|$ 可达 $10^9$，且 $n$ 可达 $10^5$，所以 $s$ 与 $n \times mi$ 都可能超出 32 位整数范围，题目则保证二者之差仍在 32 位整数内。求和时使用 64 位整数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Incrementing $n-1$ elements is the same as decrementing the one left out, until everything equals the minimum. Simulating the increments rewrites the whole array.
>
> The number of decrements is $\sum \textit{nums} - n\cdot\min(\textit{nums})$.
>
> One pass for the min and the sum is enough; the operations need not be applied.

Let the minimum value of the array $\textit{nums}$ be $mi$, the sum of the array be $s$, and the length of the array be $n$.

Assume the minimum number of operations is $k$, and the final value of all elements in the array is $x$. Then we have:

$$
\begin{aligned}
s + (n - 1) \times k &= n \times x \\
x &= mi + k \\
\end{aligned}
$$

Substituting the second equation into the first equation, we get:

$$
\begin{aligned}
s + (n - 1) \times k &= n \times (mi + k) \\
s + (n - 1) \times k &= n \times mi + n \times k \\
k &= s - n \times mi \\
\end{aligned}
$$

Therefore, the minimum number of operations is $s - n \times mi$.

$|\textit{nums}[i]|$ reaches $10^9$ and $n$ reaches $10^5$, so both $s$ and $n \times mi$ may fall outside a 32-bit integer. The problem guarantees that their difference still fits, so the sum is computed with a 64-bit integer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["等价转换为每次使单个元素减 1 直到全等于最小值"]
    A --> B["一次遍历统计数组总和 sum 与最小值 min"]
    B --> C["计算差值总数 sum - min * nums.length"]
    C --> Z(["返回最小操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[453 Minimum Moves to Equal Array Elements.js](./453%20Minimum%20Moves%20to%20Equal%20Array%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function (nums) {
  let min = Infinity, sum = 0;
  for (const num of nums) {
    sum += num;
    if (num < min) min = num;
  }
  return sum - min * nums.length;
};
```

### Go

> 源码：[453 Minimum Moves to Equal Array Elements.go](./453%20Minimum%20Moves%20to%20Equal%20Array%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements/description/

func minMoves(nums []int) int {
	mi := 1 << 30
	s := 0
	for _, x := range nums {
		s += x
		if x < mi {
			mi = x
		}
	}
	return s - mi*len(nums)
}
```

### Rust

> 源码：[453 Minimum Moves to Equal Array Elements.rs](./453%20Minimum%20Moves%20to%20Equal%20Array%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements/description/

impl Solution {
    pub fn min_moves(nums: Vec<i32>) -> i32 {
        let (s, mi) = nums
            .iter()
            .fold((0i64, i32::MAX), |(s, mi), &x| (s + x as i64, mi.min(x)));
        (s - mi as i64 * nums.len() as i64) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #453](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements/description/) · [LeetCode #453](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/description/)。
