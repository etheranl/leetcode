# [2401. 最长优雅子数组 (Longest Nice Subarray)](https://leetcode.cn/problems/longest-nice-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-nice-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-nice-subarray/description/) | 源码：[JavaScript](./2401%20Longest%20Nice%20Subarray.js) · [Go](./2401%20Longest%20Nice%20Subarray.go) · [Rust](./2401%20Longest%20Nice%20Subarray.rs)

## 题目描述

<p>给你一个由 <strong>正</strong> 整数组成的数组 <code>nums</code> 。</p>

<p>如果&nbsp;<code>nums</code> 的子数组中位于 <strong>不同</strong> 位置的每对元素按位 <strong>与（AND）</strong>运算的结果等于 <code>0</code> ，则称该子数组为 <strong>优雅</strong> 子数组。</p>

<p>返回 <strong>最长</strong> 的优雅子数组的长度。</p>

<p><strong>子数组</strong> 是数组中的一个 <strong>连续</strong> 部分。</p>

<p><strong>注意：</strong>长度为 <code>1</code> 的子数组始终视作优雅子数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,8,48,10]
<strong>输出：</strong>3
<strong>解释：</strong>最长的优雅子数组是 [3,8,48] 。子数组满足题目条件：
- 3 AND 8 = 0
- 3 AND 48 = 0
- 8 AND 48 = 0
可以证明不存在更长的优雅子数组，所以返回 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [3,1,5,11,13]
<strong>输出：</strong>1
<strong>解释：</strong>最长的优雅子数组长度为 1 ，任何长度为 1 的子数组都满足题目条件。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 枚举全部子数组再检查两两按位与是否为 $0$，子数组有 $O(n^2)$ 个， $n \le 10^5$ 无法通过。对每个右端点向左扫描，最坏仍是平方级。
>
> 「任意两数按位与为 $0$」等价于各数置 $1$ 的二进制位互不重叠，因此窗口内所有数的按位或即可作为占用位集合。窗口一旦与新元素冲突，必须从左侧移出元素直至冲突消失，故左端点单调右移。
>
> 用 $\textit{mask}$ 维护窗口按位或，右指针扫描；冲突时用异或撤销左端元素。每个下标进出窗口至多一次，即可在线性时间内得到最长合法窗口。

根据题目描述，子数组的每个元素的二进制位上的 $1$ 的位置不能相同，这样才能保证任意两个元素的按位与结果为 $0$。

因此，我们可以使用双指针 $l$ 和 $r$ 维护一个滑动窗口，使得窗口内的元素满足题目条件。

我们用一个变量 $\textit{mask}$ 来表示窗口内的元素的按位或的结果，接下来，遍历数组的每个元素。对于当前元素 $x$，如果 $\textit{mask}$ 和 $x$ 的按位与结果不为 $0$，说明当前元素 $x$ 与窗口内的元素有重复的二进制位，此时需要移动左指针 $l$，直到 $\textit{mask}$ 和 $x$ 的按位与结果为 $0$。然后，我们将 $\textit{mask}$ 和 $x$ 的按位或的结果赋值给 $\textit{mask}$，并更新答案 $\textit{ans} = \max(\textit{ans}, r - l + 1)$。

遍历结束后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Checking every subarray for pairwise bitwise AND of zero is $O(n^2)$ windows; $n\le 10^5$ cannot pass. Scanning left from each right endpoint is still quadratic in the worst case.
>
> Pairwise AND being zero means the $1$-bits of the numbers never overlap, so the bitwise OR of the window is a complete occupancy mask. Once a new value conflicts, elements must leave from the left until the conflict disappears, so the left endpoint only moves right.
>
> Maintain the window OR in $\textit{mask}$. Advance the right pointer; on conflict, XOR out the left value. Each index enters and leaves at most once, giving a linear longest nice window.

According to the problem description, the position of the binary $1$ in each element of the subarray must be unique to ensure that the bitwise AND result of any two elements is $0$.

Therefore, we can use two pointers, $l$ and $r$, to maintain a sliding window such that the elements within the window satisfy the problem's conditions.

We use a variable $\textit{mask}$ to represent the bitwise OR result of the elements within the window. Next, we traverse each element of the array. For the current element $x$, if the bitwise AND result of $\textit{mask}$ and $x$ is not $0$, it means that the current element $x$ has overlapping binary bits with the elements in the window. At this point, we need to move the left pointer $l$ until the bitwise AND result of $\textit{mask}$ and $x$ is $0$. Then, we assign the bitwise OR result of $\textit{mask}$ and $x$ to $\textit{mask}$ and update the answer $\textit{ans} = \max(\textit{ans}, r - l + 1)$.

After the traversal, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化左指针 l = 0，窗口按位或 mask = 0"]
    A --> B["右指针 r 依次向右扫描元素 nums[r]"]
    B --> C{"mask 与 nums[r] 按位与不为 0（存在位冲突）?"}
    C -->|"是"| D["异或撤销左端 mask ^= nums[l]，l 右移"]
    D --> C
    C -->|"否"| E["将 nums[r] 按位或并入 mask"]
    E --> F["更新最长窗口 ans = max(ans, r - l + 1)"]
    F --> Z(["遍历结束，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2401 Longest Nice Subarray.js](./2401%20Longest%20Nice%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-nice-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestNiceSubarray(nums) {
    let [ans, mask] = [
        0,
        0
    ];
    for(let l = 0, r = 0; r < nums.length; ++r){
        while(mask & nums[r]){
            mask ^= nums[l++];
        }
        mask |= nums[r];
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
```

### Go

> 源码：[2401 Longest Nice Subarray.go](./2401%20Longest%20Nice%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/longest-nice-subarray/description/

func longestNiceSubarray(nums []int) (ans int) {
	mask, l := 0, 0
	for r, x := range nums {
		for mask&x != 0 {
			mask ^= nums[l]
			l++
		}
		mask |= x
		ans = max(ans, r-l+1)
	}
	return
}
```

### Rust

> 源码：[2401 Longest Nice Subarray.rs](./2401%20Longest%20Nice%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-nice-subarray/description/

impl Solution {
    pub fn longest_nice_subarray(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut mask = 0;
        let mut l = 0;
        for (r, &x) in nums.iter().enumerate() {
            while mask & x != 0 {
                mask ^= nums[l];
                l += 1;
            }
            mask |= x;
            ans = ans.max((r - l + 1) as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2401](https://leetcode.cn/problems/longest-nice-subarray/description/) · [LeetCode #2401](https://leetcode.com/problems/longest-nice-subarray/description/)。
