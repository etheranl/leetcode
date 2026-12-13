# [1186. 删除一次得到子数组最大和 (Maximum Subarray Sum with One Deletion)](https://leetcode.cn/problems/maximum-subarray-sum-with-one-deletion/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-sum-with-one-deletion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/) | 源码：[JavaScript](./1186%20Maximum%20Subarray%20Sum%20with%20One%20Deletion.js) · [Go](./1186%20Maximum%20Subarray%20Sum%20with%20One%20Deletion.go) · [Rust](./1186%20Maximum%20Subarray%20Sum%20with%20One%20Deletion.rs)

## 题目描述

<p>给你一个整数数组，返回它的某个&nbsp;<strong>非空</strong> 子数组（连续元素）在执行一次可选的删除操作后，所能得到的最大元素总和。换句话说，你可以从原数组中选出一个子数组，并可以决定要不要从中删除一个元素（只能删一次哦），（删除后）子数组中至少应当有一个元素，然后该子数组（剩下）的元素总和是所有子数组之中最大的。</p>

<p>注意，删除一个元素后，子数组 <strong>不能为空</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,-2,0,3]
<strong>输出：</strong>4
<strong>解释：</strong>我们可以选出 [1, -2, 0, 3]，然后删掉 -2，这样得到 [1, 0, 3]，和最大。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,-2,-2,3]
<strong>输出：</strong>3
<strong>解释：</strong>我们直接选出 [3]，这就是最大和。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [-1,-1,-1,-1]
<strong>输出：</strong>-1
<strong>解释：</strong>最后得到的子数组不能为空，所以我们不能选择 [-1] 并从中删去 -1 来得到 0。
     我们应该直接选择 [-1]，或者选择 [-1, -1] 再从中删去一个 -1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 子数组至多删一个元素。Kadane 给出以某端为界的最大子段和；不删时答案即这些值的最大。删 $\textit{arr}[i]$ 时，左侧以 $i-1$ 结尾的最大段与右侧以 $i+1$ 开头的最大段相加。两端预处理 $\textit{left}$、 $\textit{right}$ 后枚举删除点即可，两端元素无法作为「中间删除」。

我们可以先预处理出数组 $\textit{arr}$ 以每个元素结尾和开头的最大子数组和，分别存入数组 $\textit{left}$ 和 $\textit{right}$ 中。

如果我们不删除任何元素，那么最大子数组和就是 $\textit{left}[i]$ 或 $\textit{right}[i]$ 中的最大值；如果我们删除一个元素，我们可以枚举 $[1..n-2]$ 中的每个位置 $i$，计算 $\textit{left}[i-1] + \textit{right}[i+1]$ 的值，取最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> A subarray may drop at most one element. Kadane from each end yields the best segment ending or starting at an index; with no deletion the answer is their maximum. Deleting $\textit{arr}[i]$ adds the best left ending at $i-1$ to the best right starting at $i+1$. After filling $\textit{left}$ and $\textit{right}$, enumerate interior deletion points.

We can preprocess the array $\textit{arr}$ to find the maximum subarray sum ending and starting with each element, storing them in arrays $\textit{left}$ and $\textit{right}$, respectively.

If we do not delete any element, then the maximum subarray sum is the maximum value in $\textit{left}[i]$ or $\textit{right}[i]$; if we delete an element, we can enumerate each position $i$ in $[1..n-2]$, calculate the value of $\textit{left}[i-1] + \textit{right}[i+1]$, and take the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["正序 Kadane 求以 i 结尾最大子数组和 left[i]"]
    A --> B["倒序 Kadane 求以 i 开头最大子数组和 right[i]"]
    B --> C["不删元素答案初始为 max(left)"]
    C --> D["枚举删除中间位置 i, 计算 left[i-1] + right[i+1]"]
    D --> E["持续更新全局最大和 ans"]
    E --> Z(["返回最大子数组和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1186 Maximum Subarray Sum with One Deletion.js](./1186%20Maximum%20Subarray%20Sum%20with%20One%20Deletion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function maximumSum(arr) {
    const n = arr.length;
    const left = Array(n).fill(0);
    const right = Array(n).fill(0);
    for(let i = 0, s = 0; i < n; ++i){
        s = Math.max(s, 0) + arr[i];
        left[i] = s;
    }
    for(let i = n - 1, s = 0; i >= 0; --i){
        s = Math.max(s, 0) + arr[i];
        right[i] = s;
    }
    let ans = Math.max(...left);
    for(let i = 1; i < n - 1; ++i){
        ans = Math.max(ans, left[i - 1] + right[i + 1]);
    }
    return ans;
}
```

### Go

> 源码：[1186 Maximum Subarray Sum with One Deletion.go](./1186%20Maximum%20Subarray%20Sum%20with%20One%20Deletion.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/

func maximumSum(arr []int) int {
	n := len(arr)
	left := make([]int, n)
	right := make([]int, n)
	for i, s := 0, 0; i < n; i++ {
		s = max(s, 0) + arr[i]
		left[i] = s
	}
	for i, s := n-1, 0; i >= 0; i-- {
		s = max(s, 0) + arr[i]
		right[i] = s
	}
	ans := slices.Max(left)
	for i := 1; i < n-1; i++ {
		ans = max(ans, left[i-1]+right[i+1])
	}
	return ans
}
```

### Rust

> 源码：[1186 Maximum Subarray Sum with One Deletion.rs](./1186%20Maximum%20Subarray%20Sum%20with%20One%20Deletion.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/

impl Solution {
    pub fn maximum_sum(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut left = vec![0; n];
        let mut right = vec![0; n];
        let mut s = 0;
        for i in 0..n {
            s = (s.max(0)) + arr[i];
            left[i] = s;
        }
        s = 0;
        for i in (0..n).rev() {
            s = (s.max(0)) + arr[i];
            right[i] = s;
        }
        let mut ans = *left.iter().max().unwrap();
        for i in 1..n - 1 {
            ans = ans.max(left[i - 1] + right[i + 1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1186](https://leetcode.cn/problems/maximum-subarray-sum-with-one-deletion/description/) · [LeetCode #1186](https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/)。
