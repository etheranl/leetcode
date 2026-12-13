# [3379. 转换数组 (Transformed Array)](https://leetcode.cn/problems/transformed-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/transformed-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transformed-array/description/) | 源码：[JavaScript](./3379%20Transformed%20Array.js) · [Go](./3379%20Transformed%20Array.go) · [Rust](./3379%20Transformed%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，它表示一个循环数组。请你遵循以下规则创建一个大小&nbsp;<strong>相同&nbsp;</strong>的新数组 <code>result</code>&nbsp;：</p>
对于每个下标&nbsp;<code>i</code>（其中 <code>0 &lt;= i &lt; nums.length</code>），独立执行以下操作：

<ul>
	<li>如果 <code>nums[i] &gt; 0</code>：从下标&nbsp;<code>i</code> 开始，向&nbsp;<strong>右&nbsp;</strong>移动 <code>nums[i]</code> 步，在循环数组中落脚的下标对应的值赋给 <code>result[i]</code>。</li>
	<li>如果 <code>nums[i] &lt; 0</code>：从下标&nbsp;<code>i</code> 开始，向&nbsp;<strong>左&nbsp;</strong>移动 <code>abs(nums[i])</code> 步，在循环数组中落脚的下标对应的值赋给 <code>result[i]</code>。</li>
	<li>如果 <code>nums[i] == 0</code>：将 <code>nums[i]</code> 的值赋给 <code>result[i]</code>。</li>
</ul>

<p>返回新数组 <code>result</code>。</p>

<p><strong>注意：</strong>由于 <code>nums</code> 是循环数组，向右移动超过最后一个元素时将回到开头，向左移动超过第一个元素时将回到末尾。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,-2,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,1,1,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>nums[0]</code> 等于 3，向右移动 3 步到 <code>nums[3]</code>，因此 <code>result[0]</code> 为 1。</li>
	<li>对于 <code>nums[1]</code> 等于 -2，向左移动 2 步到 <code>nums[3]</code>，因此 <code>result[1]</code> 为 1。</li>
	<li>对于 <code>nums[2]</code> 等于 1，向右移动 1 步到 <code>nums[3]</code>，因此 <code>result[2]</code> 为 1。</li>
	<li>对于 <code>nums[3]</code> 等于 1，向右移动 1 步到 <code>nums[0]</code>，因此 <code>result[3]</code> 为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,4,-1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>nums[0]</code> 等于 -1，向左移动 1 步到 <code>nums[2]</code>，因此 <code>result[0]</code> 为 -1。</li>
	<li>对于 <code>nums[1]</code> 等于 4，向右移动 4 步到 <code>nums[2]</code>，因此 <code>result[1]</code> 为 -1。</li>
	<li>对于 <code>nums[2]</code> 等于 -1，向左移动 1 步到 <code>nums[1]</code>，因此 <code>result[2]</code> 为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 从 $i$ 出发按 $\textit{nums}[i]$ 的符号移动 $|\textit{nums}[i]|$ 步（环形），写入落点的值。 $n \le 100$，直接算下标。
>
> 步数对 $n$ 取模时注意负数： $(i + x \bmod n + n) \bmod n$ 即可。
>
> 结果数组与原数组分离，避免覆盖尚未使用的 $\textit{nums}[i]$。

我们创建一个结果数组 $\textit{ans}$，对于每个下标，根据 $\textit{nums}[i]$ 的正负向右或向左移动 $|\textit{nums}[i]|$ 步，计算出落脚的下标，并将该下标对应的值赋给 $\textit{ans}[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> From $i$ we walk $|\textit{nums}[i]|$ steps in the sign of $\textit{nums}[i]$ on a circle and write the landing value. With $n \le 100$ we just compute the index.
>
> Negative steps need a careful modulo: $(i + x \bmod n + n) \bmod n$.
>
> The answer is built in a new array so unused $\textit{nums}[i]$ are not overwritten.

We create a result array $\textit{ans}$. For each index, we move right or left $|\textit{nums}[i]|$ steps based on whether $\textit{nums}[i]$ is positive or negative, calculate the landing index, and assign the value at that index to $\textit{ans}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 nums"]) --> A["初始化空结果数组 ans，设长度 n"]
    A --> B["遍历下标 i ∈ [0, n-1]"]
    B --> C["取模算目标位 idx = (i + nums[i] % n + n) % n"]
    C --> D["将 nums[idx] 写入 ans[i]"]
    D --> B
    B --> Z(["返回转换后的数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3379 Transformed Array.js](./3379%20Transformed%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transformed-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function constructTransformedArray(nums) {
    const n = nums.length;
    const ans = [];
    for(let i = 0; i < n; ++i){
        ans.push(nums[(i + nums[i] % n + n) % n]);
    }
    return ans;
}
```

### Go

> 源码：[3379 Transformed Array.go](./3379%20Transformed%20Array.go)

```go
// @desc see:https://leetcode.com/problems/transformed-array/description/

func constructTransformedArray(nums []int) []int {
	n := len(nums)
	ans := make([]int, n)
	for i, x := range nums {
		ans[i] = nums[(i+x%n+n)%n]
	}
	return ans
}
```

### Rust

> 源码：[3379 Transformed Array.rs](./3379%20Transformed%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/transformed-array/description/

impl Solution {
    pub fn construct_transformed_array(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len() as i32;
        let mut ans = vec![0; nums.len()];
        for (i, &x) in nums.iter().enumerate() {
            ans[i] = nums[(((i as i32 + x % n + n) % n) as usize)];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3379](https://leetcode.cn/problems/transformed-array/description/) · [LeetCode #3379](https://leetcode.com/problems/transformed-array/description/)。
