# [2808. 使循环数组所有元素相等的最少秒数 (Minimum Seconds to Equalize a Circular Array)](https://leetcode.cn/problems/minimum-seconds-to-equalize-a-circular-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-seconds-to-equalize-a-circular-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/description/) | 源码：[JavaScript](./2808%20Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array.js) · [Go](./2808%20Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array.go) · [Rust](./2808%20Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>每一秒，你可以对数组执行以下操作：</p>

<ul>
	<li>对于范围在&nbsp;<code>[0, n - 1]</code>&nbsp;内的每一个下标&nbsp;<code>i</code>&nbsp;，将&nbsp;<code>nums[i]</code> 替换成&nbsp;<code>nums[i]</code>&nbsp;，<code>nums[(i - 1 + n) % n]</code>&nbsp;或者&nbsp;<code>nums[(i + 1) % n]</code>&nbsp;三者之一。</li>
</ul>

<p><strong>注意</strong>，所有元素会被同时替换。</p>

<p>请你返回将数组 <code>nums</code>&nbsp;中所有元素变成相等元素所需要的 <strong>最少</strong>&nbsp;秒数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,1,2]
<b>输出：</b>1
<b>解释：</b>我们可以在 1 秒内将数组变成相等元素：
- 第 1 秒，将每个位置的元素分别变为 [nums[3],nums[1],nums[3],nums[3]] 。变化后，nums = [2,2,2,2] 。
1 秒是将数组变成相等元素所需要的最少秒数。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,1,3,3,2]
<b>输出：</b>2
<b>解释：</b>我们可以在 2 秒内将数组变成相等元素：
- 第 1 秒，将每个位置的元素分别变为 [nums[0],nums[2],nums[2],nums[2],nums[3]] 。变化后，nums = [2,3,3,3,3] 。
- 第 2 秒，将每个位置的元素分别变为 [nums[1],nums[1],nums[2],nums[3],nums[4]] 。变化后，nums = [3,3,3,3,3] 。
2 秒是将数组变成相等元素所需要的最少秒数。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [5,5,5,5]
<b>输出：</b>0
<b>解释：</b>不需要执行任何操作，因为一开始数组中的元素已经全部相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 最终相等的值必为数组中已出现的某个 $x$。每个 $x$ 每秒向两侧扩散一格，环上耗时由相邻两个 $x$ 的最大间距（含首尾相接）的一半决定。按值收集下标后枚举每种 $x$，取最小的 $\lfloor t/2\rfloor$。

我们假设最终所有元素都变成了 $x$，那么 $x$ 一定是数组中的某个元素。

数字 $x$ 每一秒都可以向左右两边扩展一位，如果有多个相同的 $x$，那么扩展完整个数组所需要的时间，就取决于相邻两个 $x$ 之间的最大间距。

因此，我们枚举每个元素作为最终的 $x$，计算出每个 $x$ 中相邻两个元素之间的最大间距，记为 $t$，那么最终答案就是 $\min\limits_{x \in \textit{nums}} \left\lfloor \frac{t}{2} \right\rfloor$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The final common value must already occur in the array. Each copy of $x$ spreads one step left and right per second, so the time on the circle is half the largest gap between consecutive occurrences, including the wrap-around. Group indices by value and take the minimum $\lfloor t/2\rfloor$.

We assume that all elements eventually become $x$, and $x$ must be an element in the array.

The number $x$ can expand one bit to the left and right every second. If there are multiple identical $x$, then the time required to expand the entire array depends on the maximum distance between two adjacent $x$.

Therefore, we enumerate each element as the final $x$, calculate the maximum distance $t$ between two adjacent elements in each $x$, then the final answer is $\min\limits_{x \in \textit{nums}} \left\lfloor \frac{t}{2} \right\rfloor$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 nums"]) --> A["用哈希表 d 收集每个值的所有下标列表"]
    A --> B["枚举每种去重值 x 及其下标列表 idx"]
    B --> C["计算首尾跨界间距 idx[0] + n - idx[m-1]"]
    C --> D["遍历相邻下标求最大间距 t"]
    D --> E["用 floor(t / 2) 更新全局最小秒数 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2808 Minimum Seconds to Equalize a Circular Array.js](./2808%20Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumSeconds(nums) {
    const d = new Map();
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        if (!d.has(nums[i])) {
            d.set(nums[i], []);
        }
        d.get(nums[i]).push(i);
    }
    let ans = 1 << 30;
    for (const [_, idx] of d){
        const m = idx.length;
        let t = idx[0] + n - idx[m - 1];
        for(let i = 1; i < m; ++i){
            t = Math.max(t, idx[i] - idx[i - 1]);
        }
        ans = Math.min(ans, t >> 1);
    }
    return ans;
}
```

### Go

> 源码：[2808 Minimum Seconds to Equalize a Circular Array.go](./2808%20Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/description/

func minimumSeconds(nums []int) int {
	d := map[int][]int{}
	for i, x := range nums {
		d[x] = append(d[x], i)
	}
	ans := 1 << 30
	n := len(nums)
	for _, idx := range d {
		m := len(idx)
		t := idx[0] + n - idx[m-1]
		for i := 1; i < m; i++ {
			t = max(t, idx[i]-idx[i-1])
		}
		ans = min(ans, t/2)
	}
	return ans
}
```

### Rust

> 源码：[2808 Minimum Seconds to Equalize a Circular Array.rs](./2808%20Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_seconds(nums: Vec<i32>) -> i32 {
        let mut d: HashMap<i32, Vec<usize>> = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            d.entry(x).or_default().push(i);
        }
        let n = nums.len();
        let mut ans = n;
        for idx in d.values() {
            let mut t = idx[0] + n - idx[idx.len() - 1];
            for w in idx.windows(2) {
                t = t.max(w[1] - w[0]);
            }
            ans = ans.min(t / 2);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2808](https://leetcode.cn/problems/minimum-seconds-to-equalize-a-circular-array/description/) · [LeetCode #2808](https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/description/)。
