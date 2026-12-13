# [2216. 美化数组的最少删除数 (Minimum Deletions to Make Array Beautiful)](https://leetcode.cn/problems/minimum-deletions-to-make-array-beautiful/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-to-make-array-beautiful/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/description/) | 源码：[JavaScript](./2216%20Minimum%20Deletions%20to%20Make%20Array%20Beautiful.js) · [Go](./2216%20Minimum%20Deletions%20to%20Make%20Array%20Beautiful.go) · [Rust](./2216%20Minimum%20Deletions%20to%20Make%20Array%20Beautiful.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，如果满足下述条件，则认为数组 <code>nums</code> 是一个 <strong>美丽数组</strong> ：</p>

<ul>
	<li><code>nums.length</code> 为偶数</li>
	<li>对所有满足 <code>i % 2 == 0</code> 的下标 <code>i</code> ，<code>nums[i] != nums[i + 1]</code> 均成立</li>
</ul>

<p>注意，空数组同样认为是美丽数组。</p>

<p>你可以从 <code>nums</code> 中删除任意数量的元素。当你删除一个元素时，被删除元素右侧的所有元素将会向左移动一个单位以填补空缺，而左侧的元素将会保持 <strong>不变</strong> 。</p>

<p>返回使 <code>nums</code> 变为美丽数组所需删除的 <strong>最少</strong> 元素数目<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,2,3,5]
<strong>输出：</strong>1
<strong>解释：</strong>可以删除 <code>nums[0]</code> 或 <code>nums[1]</code> ，这样得到的 <code>nums</code> = [1,2,3,5] 是一个美丽数组。可以证明，要想使 nums 变为美丽数组，至少需要删除 1 个元素。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,2,2,3,3]
<strong>输出：</strong>2
<strong>解释：</strong>可以删除 <code>nums[0]</code> 和 <code>nums[5]</code> ，这样得到的 nums = [1,2,2,3] 是一个美丽数组。可以证明，要想使 nums 变为美丽数组，至少需要删除 2 个元素。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 美丽数组要求长度为偶数，且每个偶数下标与其后一位不相等。 $n \le 10^5$，不能搜索删哪些位置。从左到右配对时，一旦 $\textit{nums}[i]=\textit{nums}[i+1]$，这一对无法保留，必须删掉其中一个。
>
> 贪心删掉当前这个 $\textit{nums}[i]$，让后面的元素前移再试，等价于指针只前进一位并计一次删除；若二者不同则这一对合法，指针跳过两位。扫完后若剩余长度仍为奇数，再删一个尾元素即可。

根据题目描述，我们知道，一个美丽数组有偶数个元素，且如果我们把这个数组中每相邻两个元素划分为一组，那么每一组中的两个元素都不相等。这意味着，组内的元素不能重复，但组与组之间的元素可以重复。

因此，我们考虑从左到右遍历数组，只要遇到相邻两个元素相等，我们就将其中的一个元素删除，即删除数加一；否则，我们可以保留这两个元素。

最后，我们判断删除后的数组长度是否为偶数，如果不是，则说明我们需要再删除一个元素，使得最终的数组长度为偶数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。我们只需要遍历数组一次。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> A beautiful array has even length and $\textit{nums}[2k] \neq \textit{nums}[2k+1]$ for every pair. $n \le 10^5$ forbids searching deletion subsets. Pairing left to right, a pair with $\textit{nums}[i]=\textit{nums}[i+1]$ cannot be kept, so one element must go.
>
> Delete the current $\textit{nums}[i]$ (advance one step and count a deletion); if the two values differ, keep the pair and skip two indices. If the leftover length is odd, delete one more at the end.

According to the problem description, we know that a beautiful array has an even number of elements, and if we divide every two adjacent elements in this array into a group, then the two elements in each group are not equal. This means that the elements within a group cannot be repeated, but the elements between groups can be repeated.

Therefore, we consider traversing the array from left to right. As long as we encounter two adjacent elements that are equal, we delete one of them, that is, the deletion count increases by one; otherwise, we can keep these two elements.

Finally, we check whether the length of the array after deletion is even. If not, it means that we need to delete one more element to make the final array length even.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["置删除数 ans = 0，下标 i = 0"]
    A --> B{"i 小于 n - 1?"}
    B -->|"否"| C["若剩余长度 (n - ans) 为奇数则 ans 加 1"]
    C --> Z(["返回最少删除数 ans"])
    B -->|"是"| D{"nums[i] = nums[i+1]?"}
    D -->|"是"| E["ans 加 1，i 前进 1 位"]
    D -->|"否"| F["该对合法，i 前进 2 位"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2216 Minimum Deletions to Make Array Beautiful.js](./2216%20Minimum%20Deletions%20to%20Make%20Array%20Beautiful.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minDeletion(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n - 1; ++i){
        if (nums[i] === nums[i + 1]) {
            ++ans;
        } else {
            ++i;
        }
    }
    ans += (n - ans) % 2;
    return ans;
}
```

### Go

> 源码：[2216 Minimum Deletions to Make Array Beautiful.go](./2216%20Minimum%20Deletions%20to%20Make%20Array%20Beautiful.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/description/

func minDeletion(nums []int) (ans int) {
	n := len(nums)
	for i := 0; i < n-1; i++ {
		if nums[i] == nums[i+1] {
			ans++
		} else {
			i++
		}
	}
	ans += (n - ans) % 2
	return
}
```

### Rust

> 源码：[2216 Minimum Deletions to Make Array Beautiful.rs](./2216%20Minimum%20Deletions%20to%20Make%20Array%20Beautiful.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/description/

impl Solution {
    pub fn min_deletion(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0;
        let mut i = 0;
        while i < n - 1 {
            if nums[i] == nums[i + 1] {
                ans += 1;
                i += 1;
            } else {
                i += 2;
            }
        }
        ans += (n - ans) % 2;
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2216](https://leetcode.cn/problems/minimum-deletions-to-make-array-beautiful/description/) · [LeetCode #2216](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/description/)。
