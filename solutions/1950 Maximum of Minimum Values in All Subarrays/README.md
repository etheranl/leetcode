# [1950. 所有子数组最小值中的最大值 (Maximum of Minimum Values in All Subarrays) 🔒](https://leetcode.cn/problems/maximum-of-minimum-values-in-all-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-of-minimum-values-in-all-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/description/) | 源码：[JavaScript](./1950%20Maximum%20of%20Minimum%20Values%20in%20All%20Subarrays.js) · [Go](./1950%20Maximum%20of%20Minimum%20Values%20in%20All%20Subarrays.go) · [Rust](./1950%20Maximum%20of%20Minimum%20Values%20in%20All%20Subarrays.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，你需要处理 <code>n</code> 个查询。</p>

<p>对于第 <code>i</code> （<code>0 &lt;= i &lt;&nbsp;n</code>）个查询：</p>

<ol>
	<li>你需要先找出 <code>nums</code> 的所有长度为 <code>i + 1</code> 的子数组中的<strong> 最小值</strong> 。</li>
	<li>在这些最小值中找出<strong> 最大值</strong> 作为答案。</li>
</ol>

<p>返回一个 <strong>下标从 0 开始</strong> 的长度为 <code>n</code> 的整数数组 <code>ans</code> ，<code>ans[i]</code> 代表第 <code>i</code> 个查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> nums = [0,1,2,4]
<strong>输出:</strong> [4,2,1,0]
<strong>解释:</strong>
i = 0:
- 大小为 1 的子数组为 [0], [1], [2], [4]
- 有最大的最小值的子数组是 [4], 它的最小值是 4
i = 1:
- 大小为 2 的子数组为 [0,1], [1,2], [2,4]
- 有最大的最小值的子数组是 [2,4], 它的最小值是 2
i = 2:
- 大小为 3 的子数组为 [0,1,2], [1,2,4]
- 有最大的最小值的子数组是 [1,2,4], 它的最小值是 1
i = 3:
- 大小为 4 的子数组为 [0,1,2,4]
- 有最大的最小值的子数组是 [0,1,2,4], 它的最小值是 0</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong>nums = [10,20,50,10]
<strong>输出: </strong>[50,20,10,10]
<strong>解释:</strong>
i = 0: 
- 大小为 1 的子数组为 [10], [20], [50], [10]
- 有最大的最小值的子数组是 [50], 它的最小值是 50
i = 1: 
- 大小为 2 的子数组为 [10,20], [20,50], [50,10]
- 有最大的最小值的子数组是 [20,50], 它的最小值是 20
i = 2: 
- 大小为 3 的子数组为 [10,20,50], [20,50,10]
- 有最大的最小值的子数组是 [10,20,50], 它的最小值是 10
i = 3: 
- 大小为 4 的子数组为 [10,20,50,10]
- 有最大的最小值的子数组是 [10,20,50,10], 它的最小值是 10</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 对每个长度 $k$ 求所有窗口最小值的最大值。滑动窗口最值再取 $\max$ 为 $O(n)$ 每个 $k$，总 $O(n^2)$。
>
> 以 $\textit{nums}[i]$ 为最小值的最长区间由其左右严格更小的位置决定，该区间长度 $m$ 意味着 $\textit{nums}[i]$ 可充当所有 $\le m$ 的答案候选。
>
> 单调栈求左右边界，写入 $\textit{ans}[m-1]$，再从大到小用 $\textit{ans}[i+1]$ 更新 $\textit{ans}[i]$，因为更长窗口的最优值也可用于更短窗口。

我们可以先利用单调栈，求出每个位置的左边第一个比它小的位置 $\textit{left}[i]$ 和右边第一个比它小的位置 $\textit{right}[i]$，那么以 $\textit{nums}[i]$ 为最小值的子数组的长度为 $m = \textit{right}[i] - \textit{left}[i] - 1$。

然后我们遍历数组，对于每个位置 $i$，更新 $\textit{ans}[m - 1] = \max(\textit{ans}[m - 1], \textit{nums}[i])$。

接着我们倒序遍历数组，更新 $\textit{ans}[i] = \max(\textit{ans}[i], \textit{ans}[i + 1])$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each length $k$ we want the maximum window minimum. A deque per $k$ is $O(n^2)$ overall.
>
> The longest interval where $\textit{nums}[i]$ is the minimum is bounded by the nearest strictly smaller values; that length $m$ lets $\textit{nums}[i]$ compete for every answer of length $\le m$.
>
> Monotone stacks find those bounds, we write into $\textit{ans}[m-1]$, then sweep from the right so longer answers also fill shorter lengths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["正反两遍单调栈求每项左右首个严格更小下标"]
    A --> B["计算每项作为最小值的最长区间长度 len，更新 ans[len-1]"]
    B --> C["长度 k 从 n-2 倒序向 0 传播最大值: ans[k]=max(ans[k], ans[k+1])"]
    C --> Z(["返回各长度子数组最小值中的最大值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1950 Maximum of Minimum Values in All Subarrays.js](./1950%20Maximum%20of%20Minimum%20Values%20in%20All%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findMaximums = function(nums) {
  const n = nums.length;
  const result = new Array(n);
  const leftBound = new Array(n);
  const rightBound = new Array(n);
  const stack = [];

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && nums[stack[stack.length - 1]] >= nums[i]) {
      stack.pop();
    }
    leftBound[i] = stack.length > 0 ? stack[stack.length - 1] : -1;
    stack.push(i);
  }

  stack.length = 0;

  for (let i = n - 1; i >= 0; i--) {
    while (stack.length > 0 && nums[stack[stack.length - 1]] >= nums[i]) {
      stack.pop();
    }
    rightBound[i] = stack.length > 0 ? stack[stack.length - 1] : n;
    stack.push(i);
  }

  result.fill(0);

  for (let i = 0; i < n; i++) {
    const maxSubarrayLength = rightBound[i] - leftBound[i] - 1;
    result[maxSubarrayLength - 1] = Math.max(result[maxSubarrayLength - 1], nums[i]);
  }

  for (let i = n - 2; i >= 0; i--) {
    result[i] = Math.max(result[i], result[i + 1]);
  }

  return result;
};
```

### Go

> 源码：[1950 Maximum of Minimum Values in All Subarrays.go](./1950%20Maximum%20of%20Minimum%20Values%20in%20All%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/description/

func findMaximums(nums []int) []int {
	n := len(nums)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i], right[i] = -1, n
	}
	stk := []int{}
	for i, x := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]] >= x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		x := nums[i]
		for len(stk) > 0 && nums[stk[len(stk)-1]] >= x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	ans := make([]int, n)
	for i := range ans {
		m := right[i] - left[i] - 1
		ans[m-1] = max(ans[m-1], nums[i])
	}
	for i := n - 2; i >= 0; i-- {
		ans[i] = max(ans[i], ans[i+1])
	}
	return ans
}
```

### Rust

> 源码：[1950 Maximum of Minimum Values in All Subarrays.rs](./1950%20Maximum%20of%20Minimum%20Values%20in%20All%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/description/

impl Solution {
    pub fn find_maximums(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut left = vec![-1isize; n];
        let mut right = vec![n as isize; n];
        let mut stk: Vec<usize> = Vec::with_capacity(n);

        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last()
                && nums[top] >= x
            {
                stk.pop();
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }

        stk.clear();
        for i in (0..n).rev() {
            let x = nums[i];
            while let Some(&top) = stk.last()
                && nums[top] >= x
            {
                stk.pop();
            }
            if let Some(&top) = stk.last() {
                right[i] = top as isize;
            }
            stk.push(i);
        }

        let mut ans = vec![i32::MIN; n];
        for i in 0..n {
            let m = (right[i] - left[i] - 1) as usize;
            ans[m - 1] = ans[m - 1].max(nums[i]);
        }
        for i in (0..n.saturating_sub(1)).rev() {
            ans[i] = ans[i].max(ans[i + 1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1950](https://leetcode.cn/problems/maximum-of-minimum-values-in-all-subarrays/description/) · [LeetCode #1950](https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/description/)。
