# [3912. 数组中的有效元素 (Valid Elements in an Array)](https://leetcode.cn/problems/valid-elements-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-elements-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-elements-in-an-array/description/) | 源码：[JavaScript](./3912%20Valid%20Elements%20in%20an%20Array.js) · [Go](./3912%20Valid%20Elements%20in%20an%20Array.go) · [Rust](./3912%20Valid%20Elements%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果元素 <code>nums[i]</code> 满足以下&nbsp;<strong>至少一个&nbsp;</strong>条件，则认为它是&nbsp;<strong>有效&nbsp;</strong>元素：</p>

<ul>
	<li>它<strong>&nbsp;严格大于&nbsp;</strong>其左侧的所有元素。</li>
	<li>它<strong>&nbsp;严格大于</strong>&nbsp;其右侧的所有元素。</li>
</ul>

<p>第一个元素和最后一个元素始终有效。</p>

<p>返回所有有效元素组成的数组，顺序与它们在 <code>nums</code> 中出现的顺序相同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4,2,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,4,3,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums[0]</code> 和 <code>nums[5]</code> 始终有效。</li>
	<li><code>nums[1]</code> 和 <code>nums[2]</code> 都严格大于其左侧的所有元素。</li>
	<li><code>nums[4]</code> 严格大于其右侧的所有元素。</li>
	<li>因此，答案为 <code>[1, 2, 4, 3, 2]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[5,5]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个元素和最后一个元素始终有效。</li>
	<li>其他元素既不严格大于其左侧的所有元素，也不严格大于其右侧的所有元素。</li>
	<li>因此，答案为 <code>[5, 5]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1]</span></p>

<p><strong>解释：</strong></p>

<p>由于数组中只有一个元素，它始终有效。因此，答案为 <code>[1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理数组

> **思考**
>
> 对每个位置再扫一遍左侧最大与右侧最大，时间为 $O(n^2)$。 $n\le 100$ 可以接受，但判定条件只依赖左右两侧的最大值。
>
> 从右向左预处理后缀最大值 $\textit{right}$，从左向右维护前缀最大值 $\textit{left}$。元素合法当且仅当它严格大于 $\textit{left}$、位于末位、或严格大于右侧后缀最大。
>
> 一次预处理加一次扫描即可收集全部合法元素。

我们可以预处理数组，计算出每个元素右侧的最大值，记录在数组 $\textit{right}$ 中。

然后，我们从左到右遍历数组，使用一个变量 $\textit{left}$ 来记录当前元素左侧的最大值。对于每个元素，如果它满足以下任一条件，则将其加入答案中：

- 它严格大于 $\textit{left}$。
- 它是数组的最后一个元素。
- 它严格大于 $\textit{right}[i + 1]$。

在遍历过程中，我们不断更新 $\textit{left}$ 的值。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing the Array

> **Thinking**
>
> Rescanning the left and right maxima at every index is $O(n^2)$. That fits $n\le 100$, but legality depends only on those two extrema.
>
> Precompute suffix maxima $\textit{right}$ from the right, and maintain a prefix maximum $\textit{left}$ while walking left-to-right. An element is valid iff it is strictly larger than $\textit{left}$, is the last entry, or is strictly larger than the suffix maximum to its right.
>
> One preprocessing pass plus one scan collects every valid value.

We can preprocess the array to compute the maximum value to the right of each element and store it in an array $\textit{right}$.

Then, we traverse the array from left to right, using a variable $\textit{left}$ to keep track of the maximum value to the left of the current element. For each element, if it satisfies any of the following conditions, we add it to the answer:

- It is strictly greater than $\textit{left}$.
- It is the last element of the array.
- It is strictly greater than $\textit{right}[i + 1]$.

During the traversal, we continuously update the value of $\textit{left}$.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["逆序预处理后缀最大值数组 right"]
    A --> B["顺序遍历下标 i 并维护前缀最大值 left"]
    B --> C{"x 大于 left 或 i = n-1 或 x 大于 right[i+1]?"}
    C -->|"是"| D["将 nums[i] 加入答案列表 ans"]
    C -->|"否"| E["跳过当前元素"]
    D --> F["更新 left = max(left, nums[i])"]
    E --> F
    F --> B
    B -->|"遍历完成"| Z(["返回有效元素列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3912 Valid Elements in an Array.js](./3912%20Valid%20Elements%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-elements-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findValidElements(nums) {
    const n = nums.length;
    const right = new Array(n);
    right[n - 1] = nums[n - 1];
    for(let i = n - 2; i >= 0; i--){
        right[i] = Math.max(right[i + 1], nums[i]);
    }
    let left = 0;
    const ans = [];
    for(let i = 0; i < n; i++){
        const x = nums[i];
        if (x > left || i === n - 1 || x > right[i + 1]) {
            ans.push(x);
        }
        left = Math.max(left, x);
    }
    return ans;
}
```

### Go

> 源码：[3912 Valid Elements in an Array.go](./3912%20Valid%20Elements%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/valid-elements-in-an-array/description/

func findValidElements(nums []int) []int {
	n := len(nums)
	right := make([]int, n)
	right[n-1] = nums[n-1]
	for i := n - 2; i >= 0; i-- {
		right[i] = max(right[i+1], nums[i])
	}
	left := 0
	ans := []int{}
	for i, x := range nums {
		if x > left || i == n-1 || x > right[i+1] {
			ans = append(ans, x)
		}
		left = max(left, x)
	}
	return ans
}
```

### Rust

> 源码：[3912 Valid Elements in an Array.rs](./3912%20Valid%20Elements%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-elements-in-an-array/description/

impl Solution {
    pub fn find_valid_elements(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut right_maxes = [0; 100];
        let mut max = 0;

        right_maxes.iter_mut().zip(&nums).rev().for_each(|(target, &num)| {
            *target = max;
            max = max.max(num);
        });

        max = 0;

        let mut i = 0;

        nums.retain(|&num| {
            let retain = num > max || num > right_maxes[i];

            max = max.max(num);
            i += 1;

            retain
        });

        nums.into_iter().map(u32::cast_signed).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3912](https://leetcode.cn/problems/valid-elements-in-an-array/description/) · [LeetCode #3912](https://leetcode.com/problems/valid-elements-in-an-array/description/)。
