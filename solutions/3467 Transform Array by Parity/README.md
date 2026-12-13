# [3467. 将数组按照奇偶性转化 (Transform Array by Parity)](https://leetcode.cn/problems/transform-array-by-parity/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/transform-array-by-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transform-array-by-parity/description/) | 源码：[JavaScript](./3467%20Transform%20Array%20by%20Parity.js) · [Go](./3467%20Transform%20Array%20by%20Parity.go) · [Rust](./3467%20Transform%20Array%20by%20Parity.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。请你按照以下顺序 <strong>依次</strong>&nbsp;执行操作，转换 <code>nums</code>：</p>

<ol>
	<li>将每个偶数替换为 0。</li>
	<li>将每个奇数替换为 1。</li>
	<li>按&nbsp;<strong>非递减&nbsp;</strong>顺序排序修改后的数组。</li>
</ol>

<p>执行完这些操作后，返回结果数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,3,2,1]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0,1,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将偶数（4 和 2）替换为 0，将奇数（3 和 1）替换为 1。现在，<code>nums = [0, 1, 0, 1]</code>。</li>
	<li>按非递减顺序排序 <code>nums</code>，得到 <code>nums = [0, 0, 1, 1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,5,1,4,2]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0,1,1,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将偶数（4 和 2）替换为 0，将奇数（1, 5 和 1）替换为 1。现在，<code>nums = [1, 1, 1, 0, 0]</code>。</li>
	<li>按非递减顺序排序&nbsp;<code>nums</code>，得到 <code>nums = [0, 0, 1, 1, 1]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 偶数改成 $0$、奇数改成 $1$，再非递减排序。等价于把所有 $0$ 放前面。 $n\le 100$，计数即可。
>
> 不必真正排序：偶数个数 $\textit{even}$ 决定前缀全 $0$、后缀全 $1$。
>
> 一遍数偶数，再按段赋值写回。

我们可以遍历数组 $\textit{nums}$，统计其中偶数的个数 $\textit{even}$。然后我们将数组的前 $\textit{even}$ 个元素置为 $0$，剩余的元素置为 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Evens become $0$, odds become $1$, then the array is sorted non-decreasing. That is just all zeros in front. $n\le 100$, so a count suffices.
>
> No sort is required: the even count $\textit{even}$ is the length of the zero prefix.
>
> Count evens in one pass and write the two segments back.

We can traverse the array $\textit{nums}$ and count the number of even elements $\textit{even}$. Then, we set the first $\textit{even}$ elements of the array to $0$ and the remaining elements to $1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["遍历数组统计偶数总个数 even"]
    A --> B["将前 even 个位置全部赋值为 0"]
    B --> C["将剩余位置全部赋值为 1"]
    C --> Z(["返回非递减结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3467 Transform Array by Parity.js](./3467%20Transform%20Array%20by%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transform-array-by-parity/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function transformArray(nums) {
    const even = nums.filter((x)=>x % 2 === 0).length;
    for(let i = 0; i < even; ++i){
        nums[i] = 0;
    }
    for(let i = even; i < nums.length; ++i){
        nums[i] = 1;
    }
    return nums;
}
```

### Go

> 源码：[3467 Transform Array by Parity.go](./3467%20Transform%20Array%20by%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/transform-array-by-parity/description/

func transformArray(nums []int) []int {
	even := 0
	for _, x := range nums {
		even += x&1 ^ 1
	}
	for i := 0; i < even; i++ {
		nums[i] = 0
	}
	for i := even; i < len(nums); i++ {
		nums[i] = 1
	}
	return nums
}
```

### Rust

> 源码：[3467 Transform Array by Parity.rs](./3467%20Transform%20Array%20by%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/transform-array-by-parity/description/

impl Solution {
    pub fn transform_array(nums: Vec<i32>) -> Vec<i32> {
        let mut odd = 0;

        for &num in &nums {
            odd += num & 1;
        }

        let even = nums.len() - odd.cast_unsigned() as usize;
        let mut result = nums;
        let (left, right) = result.split_at_mut(even);

        left.fill(0);
        right.fill(1);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3467](https://leetcode.cn/problems/transform-array-by-parity/description/) · [LeetCode #3467](https://leetcode.com/problems/transform-array-by-parity/description/)。
