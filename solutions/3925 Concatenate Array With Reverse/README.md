# [3925. 连接逆序数组 (Concatenate Array With Reverse)](https://leetcode.cn/problems/concatenate-array-with-reverse/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenate-array-with-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenate-array-with-reverse/description/) | 源码：[JavaScript](./3925%20Concatenate%20Array%20With%20Reverse.js) · [Go](./3925%20Concatenate%20Array%20With%20Reverse.go) · [Rust](./3925%20Concatenate%20Array%20With%20Reverse.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>构造一个新的长度为 <code>2 * n</code> 的数组 <code>ans</code>，其中前 <code>n</code> 个元素与 <code>nums</code> 相同，后 <code>n</code> 个元素为 <code>nums</code> 的逆序。</p>

<p>具体而言，对于 <code>0 &lt;= i &lt;= n - 1</code>：</p>

<ul>
	<li><code>ans[i] = nums[i]</code></li>
	<li><code>ans[i + n] = nums[n - i - 1]</code></li>
</ul>

<p>返回整数数组 <code>ans</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,3,3,2,1]</span></p>

<p><strong>解释：</strong></p>

<p><code>ans</code> 的前 <code>n</code> 个元素与 <code>nums</code> 相同。</p>

<p>接下来的 <code>n = 3</code> 个元素按照 <code>nums</code> 的逆序填入：</p>

<ul>
	<li><code>ans[3] = nums[2] = 3</code></li>
	<li><code>ans[4] = nums[1] = 2</code></li>
	<li><code>ans[5] = nums[0] = 1</code></li>
</ul>

<p>因此，<code>ans = [1, 2, 3, 3, 2, 1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,1]</span></p>

<p><strong>解释：</strong></p>

<p>数组逆序后保持不变。因此，<code>ans = [1, 1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 100$，直接构造长度为 $2n$ 的数组即可。前半复制原数组，后半按对称下标写入逆序元素。
>
> 对每个 $i$，同时赋值 $\textit{ans}[i]=\textit{nums}[i]$ 与 $\textit{ans}[i+n]=\textit{nums}[n-i-1]$，一次遍历完成拼接。

我们创建一个长度为 $2 \times n$ 的数组 $\textit{ans}$，前 $n$ 个元素与 $\textit{nums}$ 相同，后 $n$ 个元素为 $\textit{nums}$ 的逆序。

具体而言，对于 $0 \leq i \leq n - 1$，我们将 $\textit{ans}[i]$ 赋值为 $\textit{nums}[i]$，将 $\textit{ans}[i + n]$ 赋值为 $\textit{nums}[n - i - 1]$。

最后返回数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n\le 100$, so we simply allocate an array of length $2n$. The first half copies $\textit{nums}$; the second half writes it reversed.
>
> For each $i$ we set $\textit{ans}[i]=\textit{nums}[i]$ and $\textit{ans}[i+n]=\textit{nums}[n-i-1]$ in one pass.

We create an array $\textit{ans}$ of length $2 \times n$. The first $n$ elements are the same as $\textit{nums}$, and the next $n$ elements are $\textit{nums}$ in reverse order.

Specifically, for $0 \leq i \leq n - 1$, we set $\textit{ans}[i] = \textit{nums}[i]$ and $\textit{ans}[i + n] = \textit{nums}[n - i - 1]$.

Finally, return the array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 的数组 nums"]) --> A["创建长度 2n 的结果数组 ans"]
    A --> B["遍历下标 i 从 0 到 n-1"]
    B --> C["写入前半 ans[i] = nums[i]"]
    C --> D["对称写入后半 ans[i+n] = nums[n-1-i]"]
    D --> B
    B -->|"遍历完成"| Z(["返回拼接数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3925 Concatenate Array With Reverse.js](./3925%20Concatenate%20Array%20With%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenate-array-with-reverse/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function concatWithReverse(nums) {
    const n = nums.length;
    const ans = new Array(2 * n);
    for(let i = 0; i < n; ++i){
        ans[i] = nums[i];
        ans[i + n] = nums[n - i - 1];
    }
    return ans;
}
```

### Go

> 源码：[3925 Concatenate Array With Reverse.go](./3925%20Concatenate%20Array%20With%20Reverse.go)

```go
// @desc see:https://leetcode.com/problems/concatenate-array-with-reverse/description/

func concatWithReverse(nums []int) []int {
	n := len(nums)
	ans := make([]int, 2*n)
	for i, x := range nums {
		ans[i] = x
		ans[i+n] = nums[n-i-1]
	}
	return ans
}
```

### Rust

> 源码：[3925 Concatenate Array With Reverse.rs](./3925%20Concatenate%20Array%20With%20Reverse.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenate-array-with-reverse/description/

impl Solution {
    pub fn concat_with_reverse(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let n = nums.len();

        nums.resize(n * 2, 0);

        let (left, right) = nums.split_at_mut(n);

        right
            .iter_mut()
            .zip(left.iter().rev())
            .for_each(|(target, &value)| *target = value);

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3925](https://leetcode.cn/problems/concatenate-array-with-reverse/description/) · [LeetCode #3925](https://leetcode.com/problems/concatenate-array-with-reverse/description/)。
