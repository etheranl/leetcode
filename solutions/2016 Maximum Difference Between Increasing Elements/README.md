# [2016. 增量元素之间的最大差值 (Maximum Difference Between Increasing Elements)](https://leetcode.cn/problems/maximum-difference-between-increasing-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-between-increasing-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-between-increasing-elements/description/) | 源码：[JavaScript](./2016%20Maximum%20Difference%20Between%20Increasing%20Elements.js) · [Go](./2016%20Maximum%20Difference%20Between%20Increasing%20Elements.go) · [Rust](./2016%20Maximum%20Difference%20Between%20Increasing%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，该数组的大小为 <code>n</code> ，请你计算 <code>nums[j] - nums[i]</code> 能求得的 <strong>最大差值 </strong>，其中 <code>0 &lt;= i &lt; j &lt; n</code> 且 <code>nums[i] &lt; nums[j]</code> 。</p>

<p>返回 <strong>最大差值</strong> 。如果不存在满足要求的 <code>i</code> 和 <code>j</code> ，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [7,<em><strong>1</strong></em>,<em><strong>5</strong></em>,4]
<strong>输出：</strong>4
<strong>解释：</strong>
最大差值出现在 i = 1 且 j = 2 时，nums[j] - nums[i] = 5 - 1 = 4 。
注意，尽管 i = 1 且 j = 0 时 ，nums[j] - nums[i] = 7 - 1 = 6 &gt; 4 ，但 i &gt; j 不满足题面要求，所以 6 不是有效的答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [9,4,3,2]
<strong>输出：</strong>-1
<strong>解释：</strong>
不存在同时满足 i &lt; j 和 nums[i] &lt; nums[j] 这两个条件的 i, j 组合。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [<em><strong>1</strong></em>,5,2,<em><strong>10</strong></em>]
<strong>输出：</strong>9
<strong>解释：</strong>
最大差值出现在 i = 0 且 j = 3 时，nums[j] - nums[i] = 10 - 1 = 9 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：维护前缀最小值

> **思考**
>
> $n \le 1000$，双重循环可行，但只需最大的 $\textit{nums}[j]-\textit{nums}[i]$（ $i<j$ 且递增）。对固定右端，最优左端就是此前的最小值。
>
> 维护前缀最小 $mi$：若当前 $x>mi$ 则更新差值，否则把 $mi$ 换成更小的 $x$。无递增对时保持 $-1$。

我们用一个变量 $mi$ 表示当前遍历到的元素中的最小值，用一个变量 $\textit{ans}$ 表示最大差值，初始时 $mi$ 为 $+\infty$，而 $\textit{ans}$ 为 $-1$。

遍历数组，对于当前遍历到的元素 $x$，如果 $x \gt mi$，则更新 $\textit{ans}$ 为 $\max(\textit{ans}, x - mi)$，否则更新 $mi = x$。

遍历结束后，返回 $\textit{ans}$。

遍历结束后，返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Maintaining Prefix Minimum

> **Thinking**
>
> $n \le 1000$ allows a double loop, but we only need the maximum $\textit{nums}[j]-\textit{nums}[i]$ with $i<j$. For a fixed right end, the best left is the prefix minimum.
>
> Track $mi$: if $x>mi$ update the difference, otherwise replace $mi$ with $x$. Keep $-1$ when no increasing pair exists.

We use a variable $mi$ to represent the minimum value among the elements currently being traversed, and a variable $\textit{ans}$ to represent the maximum difference. Initially, $mi$ is set to $+\infty$, and $\textit{ans}$ is set to $-1$.

Traverse the array. For the current element $x$, if $x \gt mi$, update $\textit{ans}$ to $\max(\textit{ans}, x - mi)$. Otherwise, update $mi$ to $x$.

After the traversal, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化最小前缀 mi = 无穷大，最大差 ans = -1"]
    A --> B["顺序遍历元素 x"]
    B --> C{"x 大于 mi?"}
    C -->|"是"| D["更新最大差值 ans = max(ans, x - mi)"]
    C -->|"否"| E["更新前缀最小值 mi = x"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回最大差值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2016 Maximum Difference Between Increasing Elements.js](./2016%20Maximum%20Difference%20Between%20Increasing%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-between-increasing-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumDifference = function (nums) {
    let [ans, mi] = [-1, Infinity];
    for (const x of nums) {
        if (x > mi) {
            ans = Math.max(ans, x - mi);
        } else {
            mi = x;
        }
    }
    return ans;
};
```

### Go

> 源码：[2016 Maximum Difference Between Increasing Elements.go](./2016%20Maximum%20Difference%20Between%20Increasing%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/maximum-difference-between-increasing-elements/description/

func maximumDifference(nums []int) int {
	mi := 1 << 30
	ans := -1
	for _, x := range nums {
		if mi < x {
			ans = max(ans, x-mi)
		} else {
			mi = x
		}
	}
	return ans
}
```

### Rust

> 源码：[2016 Maximum Difference Between Increasing Elements.rs](./2016%20Maximum%20Difference%20Between%20Increasing%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-difference-between-increasing-elements/description/

impl Solution {
    pub fn maximum_difference(nums: Vec<i32>) -> i32 {
        let mut mi = i32::MAX;
        let mut ans = -1;

        for &x in &nums {
            if x > mi {
                ans = ans.max(x - mi);
            } else {
                mi = x;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2016](https://leetcode.cn/problems/maximum-difference-between-increasing-elements/description/) · [LeetCode #2016](https://leetcode.com/problems/maximum-difference-between-increasing-elements/description/)。
