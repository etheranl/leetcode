# [2958. 最多 K 个重复元素的最长子数组 (Length of Longest Subarray With at Most K Frequency)](https://leetcode.cn/problems/length-of-longest-subarray-with-at-most-k-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-longest-subarray-with-at-most-k-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/description/) | 源码：[JavaScript](./2958%20Length%20of%20Longest%20Subarray%20With%20at%20Most%20K%20Frequency.js) · [Go](./2958%20Length%20of%20Longest%20Subarray%20With%20at%20Most%20K%20Frequency.go) · [Rust](./2958%20Length%20of%20Longest%20Subarray%20With%20at%20Most%20K%20Frequency.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一个元素 <code>x</code>&nbsp;在数组中的 <strong>频率</strong>&nbsp;指的是它在数组中的出现次数。</p>

<p>如果一个数组中所有元素的频率都 <strong>小于等于&nbsp;</strong><code>k</code>&nbsp;，那么我们称这个数组是 <strong>好</strong>&nbsp;数组。</p>

<p>请你返回 <code>nums</code>&nbsp;中 <strong>最长好</strong>&nbsp;子数组的长度。</p>

<p><strong>子数组</strong> 指的是一个数组中一段连续非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,1,2,3,1,2], k = 2
<b>输出：</b>6
<strong>解释：</strong>最长好子数组是 [1,2,3,1,2,3] ，值 1 ，2 和 3 在子数组中的频率都没有超过 k = 2 。[2,3,1,2,3,1] 和 [3,1,2,3,1,2] 也是好子数组。
最长好子数组的长度为 6 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,1,2,1,2], k = 1
<b>输出：</b>2
<b>解释：</b>最长好子数组是 [1,2] ，值 1 和 2 在子数组中的频率都没有超过 k = 1 。[2,1] 也是好子数组。
最长好子数组的长度为 2 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [5,5,5,5,5,5,5], k = 4
<b>输出：</b>4
<b>解释：</b>最长好子数组是 [5,5,5,5] ，值 5 在子数组中的频率没有超过 k = 4 。
最长好子数组的长度为 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 求每个值出现次数均 $\le k$ 的最长子数组。 $n \le 10^5$，不能枚举端点。频率约束对右端单调：右端右移只可能违约，左端右移只可能修复。
>
> 哈希表计数，右指针纳入 $x$ 后若 $\textit{cnt}[x]>k$ 则收缩左端。窗口合法时更新长度。

我们可以用两个指针 $l$ 和 $r$ 分别表示子数组的左右端点，初始时两个指针都指向数组的第一个元素。

接下来，我们遍历数组 $\textit{nums}$ 中的每个元素 $x$，对于每个元素 $x$，我们将 $x$ 的出现次数加一，然后判断当前子数组是否满足要求。如果当前子数组不满足要求，我们就将指针 $l$ 右移一位，并将 $\textit{nums}[l]$ 的出现次数减一，直到当前子数组满足要求为止。然后我们更新答案 $\textit{ans} = \max(\textit{ans}, r - l + 1)$。继续遍历，直到 $r$ 到达数组的末尾。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> We want the longest subarray in which no value occurs more than $k$ times. $n \le 10^5$ forbids enumerating ends. The constraint is monotone: moving $r$ can only break it, moving $l$ can only restore it.
>
> A hash map counts frequencies; after inserting $x$, shrink $l$ while $\textit{cnt}[x]>k$. Update the length on a valid window.

We can use two pointers $l$ and $r$ to represent the left and right endpoints of the subarray, initially both pointers point to the first element of the array.

Next, we iterate over each element $x$ in the array $\textit{nums}$. For each element $x$, we increment the occurrence count of $x$, then check if the current subarray meets the requirements. If the current subarray does not meet the requirements, we move the pointer $l$ one step to the right, and decrement the occurrence count of $\textit{nums}[l]$, until the current subarray meets the requirements. Then we update the answer $\textit{ans} = \max(\textit{ans}, r - l + 1)$. Continue the iteration until $r$ reaches the end of the array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化左指针 l=0、哈希表 cnt、ans=0"]
    A --> B["右指针 r 纳入 nums[r]，cnt[nums[r]]++"]
    B --> C{"cnt[nums[r]] 大于 k?"}
    C -->|"是"| D["cnt[nums[l]]--，左指针 l 右移"]
    D --> C
    C -->|"否"| E["更新 ans = max(ans, r-l+1)"]
    E --> F{"r 遍历结束?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2958 Length of Longest Subarray With at Most K Frequency.js](./2958%20Length%20of%20Longest%20Subarray%20With%20at%20Most%20K%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxSubarrayLength(nums, k) {
    let ans = 0;
    const cnt = new Map();
    for(let l = 0, r = 0; r < nums.length; ++r){
        cnt.set(nums[r], (cnt.get(nums[r]) ?? 0) + 1);
        while(cnt.get(nums[r]) > k){
            cnt.set(nums[l], cnt.get(nums[l]) - 1);
            ++l;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
```

### Go

> 源码：[2958 Length of Longest Subarray With at Most K Frequency.go](./2958%20Length%20of%20Longest%20Subarray%20With%20at%20Most%20K%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/description/

func maxSubarrayLength(nums []int, k int) (ans int) {
	cnt := make(map[int]int)
	for l, r := 0, 0; r < len(nums); r++ {
		cnt[nums[r]]++
		for cnt[nums[r]] > k {
			cnt[nums[l]]--
			l++
		}
		ans = max(ans, r-l+1)
	}
	return
}
```

### Rust

> 源码：[2958 Length of Longest Subarray With at Most K Frequency.rs](./2958%20Length%20of%20Longest%20Subarray%20With%20at%20Most%20K%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/description/

impl Solution {
    pub fn max_subarray_length(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 0;
        let mut cnt = std::collections::HashMap::new();

        let mut l = 0;
        for r in 0..nums.len() {
            *cnt.entry(nums[r]).or_insert(0) += 1;

            while cnt[&nums[r]] > k {
                *cnt.get_mut(&nums[l]).unwrap() -= 1;
                l += 1;
            }

            ans = ans.max((r - l + 1) as i32);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2958](https://leetcode.cn/problems/length-of-longest-subarray-with-at-most-k-frequency/description/) · [LeetCode #2958](https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/description/)。
