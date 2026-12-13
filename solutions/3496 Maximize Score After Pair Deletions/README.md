# [3496. 最大化配对删除后的得分 (Maximize Score After Pair Deletions) 🔒](https://leetcode.cn/problems/maximize-score-after-pair-deletions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-score-after-pair-deletions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-score-after-pair-deletions/description/) | 源码：[JavaScript](./3496%20Maximize%20Score%20After%20Pair%20Deletions.js) · [Go](./3496%20Maximize%20Score%20After%20Pair%20Deletions.go) · [Rust](./3496%20Maximize%20Score%20After%20Pair%20Deletions.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>。当数组中元素超过两个时，你 <strong>必须</strong> 重复执行以下操作中的一个：</p>

<ul>
	<li>删除最前面的两个元素。</li>
	<li>删除最后面的两个元素。</li>
	<li>删除第一和最后一个元素。</li>
</ul>

<p>对于每次操作，将移除的元素之和加到你的总分上。</p>

<p>返回你可以达到的 <strong>最高</strong> 分数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,4,1]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><b>解释：</b></p>

<p>可能的操作有：</p>

<ul>
	<li>删除最前面的两个元素&nbsp;<code>(2 + 4) = 6</code>。剩余的数组是&nbsp;<code>[1]</code>。</li>
	<li>删除最后面的两个元素&nbsp;<code>(4 + 1) = 5</code>。剩余的数组是 <code>[2]</code>。</li>
	<li>删除第一个和最后一个元素&nbsp;<code>(2 + 1) = 3</code>。剩余的数组是 <code>[4]</code>。</li>
</ul>

<p>通过删除最前面的两个元素可以得到最高分，因此最终分数是 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,-1,4,2]</span></p>

<p><strong>输出：</strong><span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>可能的操作是：</p>

<ul>
	<li>删除第一个和最后一个元素&nbsp;<code>(5 + 2) = 7</code>。剩余的数组是&nbsp;<code>[-1, 4]</code>。</li>
	<li>删除最前面的两个元素 <code>(5 + -1) = 4</code>。剩余的数组是&nbsp;<code>[4, 2]</code>。</li>
	<li>删除最后面的两个元素 <code>(4 + 2) = 6</code>。剩余的数组是&nbsp;<code>[5, -1]</code>。</li>
</ul>

<p>通过删除第一个和最后一个元素可以得到最高分，因此最终分数是 7。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆向思维

> **思考**
>
> 每次删两端之一对，得分加上剩下的两端之和，直到剩一或两个。正向模拟删除顺序是指数的。
>
> 反过来看：奇数长度最后剩一个元素，偶数长度剩一对相邻元素；已删部分的得分等于总和减去留下的那些。
>
> 最大化得分即最小化留下的值。奇数减去全局最小，偶数减去最小的相邻两元之和。

根据题目描述，每次操作会移除掉端点的两个元素。因此，当元素个数为奇数时，最终会剩下 1 个元素；当元素个数为偶数时，最终会剩下数组中的连续两个元素。

为了使得删除后的得分最大化，我们应该使得剩下的元素最小。

因此，如果数组 $\textit{nums}$ 元素个数为奇数，那么答案就是数组 $\textit{nums}$ 所有元素的总和 $s$，减去数组 $\textit{nums}$ 中的最小值 $mi$；如果数组 $\textit{nums}$ 元素个数为偶数，那么答案就是数组 $\textit{nums}$ 所有元素的总和 $s$，减去数组连续两个元素之和的最小值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Reverse Thinking

> **Thinking**
>
> Each move deletes a pair of endpoints and scores the new ends, until one or two elements remain. Searching the deletion order is exponential.
>
> In reverse: an odd array ends with one element, an even array with two adjacent elements. The score equals the total sum minus what stays.
>
> Maximizing the score minimizes the remainder. Subtract the global minimum when $n$ is odd, or the minimum adjacent pair when $n$ is even.

According to the problem description, each operation removes the two elements at the endpoints. Therefore, when the number of elements is odd, one element will eventually remain; when the number of elements is even, two consecutive elements in the array will eventually remain.

To maximize the score after deletions, we should minimize the remaining elements.

Thus, if the array $\textit{nums}$ has an odd number of elements, the answer is the sum of all elements $s$ in the array $\textit{nums}$ minus the minimum value $mi$ in $\textit{nums}$; if the array $\textit{nums}$ has an even number of elements, the answer is the sum of all elements $s$ in the array $\textit{nums}$ minus the minimum sum of any two consecutive elements.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["单趟扫描求总和 s、全局最小值 mi 与最小相邻两元和 t"]
    A --> B{"数组长度 n 为奇数?"}
    B -->|"是"| C(["逆向留 1 个最小数，返回 s - mi"])
    B -->|"否"| Z(["逆向留 2 个相邻最小和，返回 s - t"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3496 Maximize Score After Pair Deletions.js](./3496%20Maximize%20Score%20After%20Pair%20Deletions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-score-after-pair-deletions/description/
 */

function maxScore(nums) {
    const inf = Infinity;
    const n = nums.length;
    let [s, mi, t] = [
        0,
        inf,
        inf
    ];
    for(let i = 0; i < n; ++i){
        s += nums[i];
        mi = Math.min(mi, nums[i]);
        if (i + 1 < n) {
            t = Math.min(t, nums[i] + nums[i + 1]);
        }
    }
    return n % 2 ? s - mi : s - t;
}
```

### Go

> 源码：[3496 Maximize Score After Pair Deletions.go](./3496%20Maximize%20Score%20After%20Pair%20Deletions.go)

```go
// @desc see:https://leetcode.com/problems/maximize-score-after-pair-deletions/description/

func maxScore(nums []int) int {
	const inf = 1 << 30
	n := len(nums)
	s, mi, t := 0, inf, inf
	for i, x := range nums {
		s += x
		mi = min(mi, x)
		if i+1 < n {
			t = min(t, x+nums[i+1])
		}
	}
	if n%2 == 1 {
		return s - mi
	}
	return s - t
}
```

### Rust

> 源码：[3496 Maximize Score After Pair Deletions.rs](./3496%20Maximize%20Score%20After%20Pair%20Deletions.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-score-after-pair-deletions/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut s = 0i64;
        let mut mi = i64::MAX;
        let mut t = i64::MAX;
        for i in 0..n {
            let x = nums[i] as i64;
            s += x;
            mi = mi.min(x);
            if i + 1 < n {
                t = t.min(x + nums[i + 1] as i64);
            }
        }
        if n % 2 == 1 {
            (s - mi) as i32
        } else {
            (s - t) as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3496](https://leetcode.cn/problems/maximize-score-after-pair-deletions/description/) · [LeetCode #3496](https://leetcode.com/problems/maximize-score-after-pair-deletions/description/)。
