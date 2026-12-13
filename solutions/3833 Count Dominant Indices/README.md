# [3833. 统计主导元素下标数 (Count Dominant Indices)](https://leetcode.cn/problems/count-dominant-indices/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-dominant-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-dominant-indices/description/) | 源码：[JavaScript](./3833%20Count%20Dominant%20Indices.js) · [Go](./3833%20Count%20Dominant%20Indices.go) · [Rust](./3833%20Count%20Dominant%20Indices.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>当下标&nbsp;<code>i</code> 满足以下条件时，该下标处的元素被称为&nbsp;<strong>主导元素</strong>：<code>nums[i] &gt; average(nums[i + 1], nums[i + 2], ..., nums[n - 1])</code></p>

<p>你的任务是统计数组中<strong>&nbsp;主导元素&nbsp;</strong>的下标数。</p>

<p><strong>平均值</strong>&nbsp;是指一组数的总和除以该组数的个数得到的值。</p>

<p><strong>注意</strong>：数组的<strong>&nbsp;最右边元素&nbsp;</strong>不算作<strong>&nbsp;主导元素</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在下标&nbsp;<code>i = 0</code> 处，值 5 是主导元素，因为 <code>5 &gt; average(4, 3) = 3.5</code>。</li>
	<li>在下标&nbsp;<code>i = 1</code> 处，值 4 是主导元素，相对于子数组 <code>[3]</code>。</li>
	<li>下标&nbsp;<code>i = 2</code> 不是主导元素，因为它右侧没有元素。因此答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在下标&nbsp;<code>i = 0</code> 处，值 4 是主导元素，相对于子数组 <code>[1, 2]</code>。</li>
	<li>在下标&nbsp;<code>i = 1</code> 处，值 1 不是主导元素。</li>
	<li>下标&nbsp;<code>i = 2</code> 不是主导元素，因为它右侧没有元素。因此答案是 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code>​​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历

> **思考**
>
> 主导元须严格大于其右侧平均值，最右元素不计。 $n \le 100$，从每个 $i$ 重算右侧和可通过，但会重复累加。
>
> 右侧平均值只依赖后缀和与后缀长度。
>
> 自右向左维护后缀和 $\textit{suf}$，在下标 $i$ 用 $\textit{suf}/(n-i-1)$ 比较 $\textit{nums}[i]$，再把 $\textit{nums}[i]$ 并入后缀。
>
> 一次逆序遍历完成全部判定。

我们可以从后向前遍历数组，维护一个后缀和 $\textit{suf}$，表示当前元素右侧所有元素的和。对于每个元素，判断其是否大于右侧元素的平均值 $\frac{\textit{suf}}{n - i - 1}$，如果是，则将答案加一。最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal

> **Thinking**
>
> A dominant index is strictly larger than the average of the suffix to its right; the last index is excluded. $n \le 100$ allows recomputing each suffix, but those sums overlap.
>
> The suffix average depends only on the suffix sum and its length.
>
> Walk right to left with a running suffix sum $\textit{suf}$, compare $\textit{nums}[i]$ with $\textit{suf}/(n-i-1)$, then fold $\textit{nums}[i]$ into the suffix.
>
> One reverse pass decides every index.

We can traverse the array from back to front, maintaining a suffix sum $\textit{suf}$, which represents the sum of all elements to the right of the current element. For each element, we check if it is greater than the average value of the elements to its right $\frac{\textit{suf}}{n - i - 1}$. If so, we increment the answer by one. Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans = 0 与后缀和 suf = nums[n-1]"]
    A --> B["从下标 i = n - 2 倒序遍历至 0"]
    B --> C{"nums[i] * (n - i - 1) 严格大于 suf?"}
    C -->|"是"| D["主导元素计数 ans 加一"]
    C -->|"否"| E["累加 nums[i] 到后缀和 suf"]
    D --> E
    E --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3833 Count Dominant Indices.js](./3833%20Count%20Dominant%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-dominant-indices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function dominantIndices(nums) {
    const n = nums.length;
    let ans = 0;
    let suf = nums[n - 1];
    for(let i = n - 2; i >= 0; --i){
        if (nums[i] * (n - i - 1) > suf) {
            ans++;
        }
        suf += nums[i];
    }
    return ans;
}
```

### Go

> 源码：[3833 Count Dominant Indices.go](./3833%20Count%20Dominant%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/count-dominant-indices/description/

func dominantIndices(nums []int) int {
	n := len(nums)
	ans := 0
	suf := nums[n-1]
	for i := n - 2; i >= 0; i-- {
		if nums[i]*(n-i-1) > suf {
			ans++
		}
		suf += nums[i]
	}
	return ans
}
```

### Rust

> 源码：[3833 Count Dominant Indices.rs](./3833%20Count%20Dominant%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/count-dominant-indices/description/

impl Solution {
    pub fn dominant_indices(nums: Vec<i32>) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut sum = nums.pop().unwrap();
        let mut count = 1;
        let mut result = 0;

        while let Some(num) = nums.pop() {
            result += i32::from(num * count > sum);
            sum += num;
            count += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3833](https://leetcode.cn/problems/count-dominant-indices/description/) · [LeetCode #3833](https://leetcode.com/problems/count-dominant-indices/description/)。
