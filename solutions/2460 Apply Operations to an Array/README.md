# [2460. 对数组执行操作 (Apply Operations to an Array)](https://leetcode.cn/problems/apply-operations-to-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-an-array/description/) | 源码：[JavaScript](./2460%20Apply%20Operations%20to%20an%20Array.js) · [Go](./2460%20Apply%20Operations%20to%20an%20Array.go) · [Rust](./2460%20Apply%20Operations%20to%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> ，数组大小为 <code>n</code> ，且由 <strong>非负</strong> 整数组成。</p>

<p>你需要对数组执行 <code>n - 1</code> 步操作，其中第 <code>i</code> 步操作（从 <strong>0</strong> 开始计数）要求对 <code>nums</code> 中第 <code>i</code> 个元素执行下述指令：</p>

<ul>
	<li>如果 <code>nums[i] == nums[i + 1]</code> ，则 <code>nums[i]</code> 的值变成原来的 <code>2</code> 倍，<code>nums[i + 1]</code> 的值变成 <code>0</code> 。否则，跳过这步操作。</li>
</ul>

<p>在执行完 <strong>全部</strong> 操作后，将所有 <code>0</code> <strong>移动</strong> 到数组的 <strong>末尾</strong> 。</p>

<ul>
	<li>例如，数组 <code>[1,0,2,0,0,1]</code> 将所有 <code>0</code> 移动到末尾后变为 <code>[1,2,1,0,0,0]</code> 。</li>
</ul>

<p>返回结果数组。</p>

<p><strong>注意</strong> 操作应当 <strong>依次有序</strong> 执行，而不是一次性全部执行。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,1,1,0]
<strong>输出：</strong>[1,4,2,0,0,0]
<strong>解释：</strong>执行以下操作：
- i = 0: nums[0] 和 nums[1] 不相等，跳过这步操作。
- i = 1: nums[1] 和 nums[2] 相等，nums[1] 的值变成原来的 2 倍，nums[2] 的值变成 0 。数组变成 [1,<em><strong>4</strong></em>,<em><strong>0</strong></em>,1,1,0] 。
- i = 2: nums[2] 和 nums[3] 不相等，所以跳过这步操作。
- i = 3: nums[3] 和 nums[4] 相等，nums[3] 的值变成原来的 2 倍，nums[4] 的值变成 0 。数组变成 [1,4,0,<em><strong>2</strong></em>,<em><strong>0</strong></em>,0] 。
- i = 4: nums[4] 和 nums[5] 相等，nums[4] 的值变成原来的 2 倍，nums[5] 的值变成 0 。数组变成 [1,4,0,2,<em><strong>0</strong></em>,<em><strong>0</strong></em>] 。
执行完所有操作后，将 0 全部移动到数组末尾，得到结果数组 [1,4,2,0,0,0] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1]
<strong>输出：</strong>[1,0]
<strong>解释：</strong>无法执行任何操作，只需要将 0 移动到末尾。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n \le 2000$，按题意从左到右合并相等相邻项（左倍增、右置零），再把非零稳定排序到左侧。两遍线性扫描即可。

我们直接根据题意模拟即可。

首先，我们遍历数组 $\textit{nums}$，对于任意相邻的两个元素 $\textit{nums}[i]$ 和 $\textit{nums}[i+1]$，如果 $\textit{nums}[i]=\textit{nums}[i+1]$，那么我们将 $\textit{nums}[i]$ 的值变为原来的 $2$ 倍，同时将 $\textit{nums}[i+1]$ 的值变为 $0$。

然后，我们创建一个长度为 $n$ 的答案数组 $\textit{ans}$，并将 $\textit{nums}$ 中所有非零元素按顺序放入 $\textit{ans}$ 中。

最后，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> With $n\le 2000$, walk left to right: equal neighbors double the left and zero the right. Then stable-pack nonzero values to the front. Two linear passes.

We can directly simulate according to the problem description.

First, we traverse the array $\textit{nums}$. For any two adjacent elements $\textit{nums}[i]$ and $\textit{nums}[i+1]$, if $\textit{nums}[i] = \textit{nums}[i+1]$, then we double the value of $\textit{nums}[i]$ and change the value of $\textit{nums}[i+1]$ to $0$.

Then, we create an answer array $\textit{ans}$ of length $n$, and put all non-zero elements of $\textit{nums}$ into $\textit{ans}$ in order.

Finally, we return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从左到右遍历相邻元素 nums[i] 与 nums[i+1]"]
    A --> B{"nums[i] 等于 nums[i+1]?"}
    B -->|"是"| C["nums[i] 乘以 2 且 nums[i+1] 置 0"]
    B -->|"否"| A
    C --> A
    A -->|"合并结束"| D["创建全 0 新数组 ans 并顺序写入非 0 元素"]
    D --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2460 Apply Operations to an Array.js](./2460%20Apply%20Operations%20to%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function applyOperations(nums) {
    const n = nums.length;
    for(let i = 0; i < n - 1; ++i){
        if (nums[i] === nums[i + 1]) {
            nums[i] <<= 1;
            nums[i + 1] = 0;
        }
    }
    const ans = Array(n).fill(0);
    let i = 0;
    for (const x of nums){
        if (x !== 0) {
            ans[i++] = x;
        }
    }
    return ans;
}
```

### Go

> 源码：[2460 Apply Operations to an Array.go](./2460%20Apply%20Operations%20to%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-an-array/description/

func applyOperations(nums []int) []int {
	n := len(nums)
	for i := 0; i < n-1; i++ {
		if nums[i] == nums[i+1] {
			nums[i] <<= 1
			nums[i+1] = 0
		}
	}
	ans := make([]int, n)
	i := 0
	for _, x := range nums {
		if x > 0 {
			ans[i] = x
			i++
		}
	}
	return ans
}
```

### Rust

> 源码：[2460 Apply Operations to an Array.rs](./2460%20Apply%20Operations%20to%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-an-array/description/

impl Solution {
    pub fn apply_operations(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;

        for i in 0..nums.len() - 1 {
            if nums[i] == nums[i + 1] {
                nums[i] <<= 1;
                nums[i + 1] = 0;
            }
        }

        let mut cur = 0;
        for i in 0..nums.len() {
            if nums[i] != 0 {
                nums.swap(i, cur);
                cur += 1;
            }
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2460](https://leetcode.cn/problems/apply-operations-to-an-array/description/) · [LeetCode #2460](https://leetcode.com/problems/apply-operations-to-an-array/description/)。
