# [2892. 将相邻元素相乘后得到最小化数组 (Minimizing Array After Replacing Pairs With Their Product) 🔒](https://leetcode.cn/problems/minimizing-array-after-replacing-pairs-with-their-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimizing-array-after-replacing-pairs-with-their-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/) | 源码：[JavaScript](./2892%20Minimizing%20Array%20After%20Replacing%20Pairs%20With%20Their%20Product.js) · [Go](./2892%20Minimizing%20Array%20After%20Replacing%20Pairs%20With%20Their%20Product.go) · [Rust](./2892%20Minimizing%20Array%20After%20Replacing%20Pairs%20With%20Their%20Product.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>，你可以对数组执行以下操作任意次数：</p>

<ul>
	<li>选择数组中的两个 <b>相邻</b>&nbsp;元素，例如&nbsp;<code>x</code>&nbsp;和&nbsp;<code>y</code>，使得&nbsp;<code>x * y &lt;= k</code>&nbsp;，并用一个值为&nbsp;<code>x * y</code>&nbsp;的 <b>单个元素</b>&nbsp;替换它们（例如，在一次操作中，数组&nbsp;<code>[1, 2, 2, 3]</code>，其中&nbsp;<code>k = 5</code> 可以变为&nbsp;<code>[1, 4, 3]</code>&nbsp;或&nbsp;<code>[2, 2, 3]</code>，但不能变为&nbsp;<code>[1, 2, 6]</code>）。</li>
</ul>

<p>返回 <em>经过任意次数的操作后，&nbsp;</em><code>nums</code><em>&nbsp;的 <strong>最小</strong> 可能长度。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,3,7,3,5], k = 20
<strong>输出：</strong>3
<strong>解释：</strong>我们执行以下操作：
1. [<u>2,3</u>,3,7,3,5] -&gt; [<u>6</u>,3,7,3,5]
2. [<u>6,3</u>,7,3,5] -&gt; [<u>18</u>,7,3,5]
3. [18,7,<u>3,5</u>] -&gt; [18,7,<u>15</u>]
可以证明，在执行给定操作后，最小可能长度为3.</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,3,3,3], k = 6
<strong>输出：</strong>4
<strong>解释：</strong>由于每两个相邻元素的乘积都大于 6，所以无法执行任何操作。因此，答案为 4。</pre>

<p>&nbsp;</p>

<p><strong>约束条件：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 相邻且乘积不超过 $k$ 的数可以合并。出现 $0$ 时整段乘积为 $0$，长度可缩至 $1$。否则从左到右能乘就乘进当前段，否则新开一段，这样得到的段数最少。

我们用一个变量 $\textit{ans}$ 记录当前数组的长度，用一个变量 $y$ 记录当前数组的乘积，初始时 $\textit{ans} = 1$, $y = \textit{nums}[0]$。

我们从数组的第二个元素开始遍历，设当前元素为 $x$：

- 如果 $x = 0$，那么整个数组的乘积为 $0 \le k$，因此答案数组的最小长度为 $1$，直接返回即可。
- 如果 $x \times y \le k$，那么我们可以将 $x$ 与 $y$ 合并，即 $y = x \times y$。
- 如果 $x \times y \gt k$，那么我们无法将 $x$ 与 $y$ 合并，因此我们需要将 $x$ 单独作为一个元素，即 $\textit{ans} = \textit{ans} + 1$，并且 $y = x$。

最终答案即为 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Adjacent values whose product is at most $k$ may merge. A zero makes the whole product $0$, so the array can shrink to length $1$. Otherwise we extend the current product while it stays $\le k$ and start a new piece when it does not, which minimizes the number of pieces.

We use a variable $\textit{ans}$ to record the current length of the array, and a variable $y$ to record the current product of the array. Initially, $\textit{ans} = 1$ and $y = \textit{nums}[0]$.

We start traversing from the second element of the array. Let the current element be $x$:

- If $x = 0$, then the product of the entire array is $0 \le k$, so the minimum length of the answer array is $1$, and we can return directly.
- If $x \times y \le k$, then we can merge $x$ and $y$, that is, $y = x \times y$.
- If $x \times y \gt k$, then we cannot merge $x$ and $y$, so we need to treat $x$ as a separate element, that is, $\textit{ans} = \textit{ans} + 1$, and $y = x$.

The final answer is $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where n is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与上限 k"]) --> A["初始化 ans=1, 当前段乘积 y=nums[0]"]
    A --> B["从第二个元素起遍历 x"]
    B --> C{"x == 0?"}
    C -->|"是"| Z1(["乘积必为 0 直接返回 1"])
    C -->|"否"| D{"x * y ≤ k?"}
    D -->|"是"| E["合并进当前段 y *= x"]
    D -->|"否"| F["新开一段 y = x 且 ans 加 1"]
    E --> B
    F --> B
    B -->|"遍历结束"| Z2(["返回最少段数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2892 Minimizing Array After Replacing Pairs With Their Product.js](./2892%20Minimizing%20Array%20After%20Replacing%20Pairs%20With%20Their%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/
 */

function minArrayLength(nums, k) {
    let [ans, y] = [
        1,
        nums[0]
    ];
    for (const x of nums.slice(1)){
        if (x === 0) {
            return 1;
        }
        if (x * y <= k) {
            y *= x;
        } else {
            y = x;
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2892 Minimizing Array After Replacing Pairs With Their Product.go](./2892%20Minimizing%20Array%20After%20Replacing%20Pairs%20With%20Their%20Product.go)

```go
// @desc see:https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/

func minArrayLength(nums []int, k int) int {
	ans, y := 1, nums[0]
	for _, x := range nums[1:] {
		if x == 0 {
			return 1
		}
		if x*y <= k {
			y *= x
		} else {
			y = x
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[2892 Minimizing Array After Replacing Pairs With Their Product.rs](./2892%20Minimizing%20Array%20After%20Replacing%20Pairs%20With%20Their%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/

impl Solution {
    pub fn min_array_length(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 1;
        let mut y = nums[0] as i128;
        let k = k as i128;
        for &x in &nums[1..] {
            if x == 0 {
                return 1;
            }
            let x = x as i128;
            if x * y <= k {
                y *= x;
            } else {
                y = x;
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2892](https://leetcode.cn/problems/minimizing-array-after-replacing-pairs-with-their-product/description/) · [LeetCode #2892](https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/)。
