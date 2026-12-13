# [1760. 袋子里最少数目的球 (Minimum Limit of Balls in a Bag)](https://leetcode.cn/problems/minimum-limit-of-balls-in-a-bag/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-limit-of-balls-in-a-bag/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/description/) | 源码：[JavaScript](./1760%20Minimum%20Limit%20of%20Balls%20in%20a%20Bag.js) · [Go](./1760%20Minimum%20Limit%20of%20Balls%20in%20a%20Bag.go) · [Rust](./1760%20Minimum%20Limit%20of%20Balls%20in%20a%20Bag.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，其中 <code>nums[i]</code> 表示第 <code>i</code> 个袋子里球的数目。同时给你一个整数 <code>maxOperations</code> 。</p>

<p>你可以进行如下操作至多 <code>maxOperations</code> 次：</p>

<ul>
	<li>选择任意一个袋子，并将袋子里的球分到 2 个新的袋子中，每个袋子里都有 <strong>正整数</strong> 个球。
    <ul>
    	<li>比方说，一个袋子里有 <code>5</code> 个球，你可以把它们分到两个新袋子里，分别有 <code>1</code> 个和 <code>4</code> 个球，或者分别有 <code>2</code> 个和 <code>3</code> 个球。</li>
    </ul>
    </li>
</ul>

<p>你的开销是单个袋子里球数目的 <strong>最大值</strong> ，你想要 <strong>最小化</strong> 开销。</p>

<p>请你返回进行上述操作后的最小开销。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [9], maxOperations = 2
<b>输出：</b>3
<b>解释：</b>
- 将装有 9 个球的袋子分成装有 6 个和 3 个球的袋子。[<strong>9</strong>] -> [6,3] 。
- 将装有 6 个球的袋子分成装有 3 个和 3 个球的袋子。[<strong>6</strong>,3] -> [3,3,3] 。
装有最多球的袋子里装有 3 个球，所以开销为 3 并返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,4,8,2], maxOperations = 4
<b>输出：</b>2
<strong>解释：</strong>
- 将装有 8 个球的袋子分成装有 4 个和 4 个球的袋子。[2,4,<strong>8</strong>,2] -> [2,4,4,4,2] 。
- 将装有 4 个球的袋子分成装有 2 个和 2 个球的袋子。[2,<strong>4</strong>,4,4,2] -> [2,2,2,4,4,2] 。
- 将装有 4 个球的袋子分成装有 2 个和 2 个球的袋子。[2,2,2,<strong>4</strong>,4,2] -> [2,2,2,2,2,4,2] 。
- 将装有 4 个球的袋子分成装有 2 个和 2 个球的袋子。[2,2,2,2,2,<strong>4</strong>,2] -> [2,2,2,2,2,2,2,2] 。
装有最多球的袋子里装有 2 个球，所以开销为 2 并返回 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [7,17], maxOperations = 2
<b>输出：</b>7
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= maxOperations, nums[i] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 一次操作把一袋拆成两袋正整数，目标是最小化最终各袋的最大值，操作次数不超过 $\textit{maxOperations}$。最大值越大越容易满足，具有单调性。
>
> 二分上限 $mx$：一袋 $x$ 需拆 $(x-1)//mx$ 次。若总次数不超过限制则尝试更小的 $mx$。答案为最小可行上限。

本题需要我们最小化开销，即最小化单个袋子里球数目的最大值。随着最大值的增大，操作次数会减少，越容易满足条件。

因此，我们可以二分枚举单个袋子里球数目的最大值，判断是否能在 $\textit{maxOperations}$ 次操作内得到。

具体地，我们定义二分查找的左边界 $l = 1$，右边界 $r = \max(\textit{nums})$。然后我们不断二分枚举中间值 $\textit{mid} = \frac{l + r}{2}$，对于每个 $\textit{mid}$，我们计算在这个 $\textit{mid}$ 下，需要的操作次数。如果操作次数小于等于 $\textit{maxOperations}$，说明 $\textit{mid}$ 满足条件，我们将右边界 $r$ 更新为 $\textit{mid}$，否则将左边界 $l$ 更新为 $\textit{mid} + 1$。

最后，我们返回左边界 $l$ 即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> One operation splits a bag into two positive piles. We minimize the final maximum under a budget of $\textit{maxOperations}$. Larger maxima are easier, so the feasibility is monotone.
>
> Binary-search the cap $mx$: a bag of $x$ needs $(x-1)//mx$ splits. If the total is within budget, try a smaller $mx$. The answer is the least feasible cap.

This problem requires us to minimize the cost, which is the maximum number of balls in a single bag. As the maximum value increases, the number of operations decreases, making it easier to meet the condition.

Therefore, we can use binary search to enumerate the maximum number of balls in a single bag and determine if it can be achieved within $\textit{maxOperations}$ operations.

Specifically, we define the left boundary of the binary search as $l = 1$ and the right boundary as $r = \max(\textit{nums})$. Then we continuously perform binary search on the middle value $\textit{mid} = \frac{l + r}{2}$. For each $\textit{mid}$, we calculate the number of operations needed. If the number of operations is less than or equal to $\textit{maxOperations}$, it means $\textit{mid}$ meets the condition, and we update the right boundary $r$ to $\textit{mid}$. Otherwise, we update the left boundary $l$ to $\textit{mid} + 1$.

Finally, we return the left boundary $l$.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length and the maximum value of the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 maxOperations"]) --> A["设置二分上下界 l = 1, r = max(nums)"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["取中点 mid，计算拆分总次数 s = sum((x-1)//mid)"]
    C --> D{"s ≤ maxOperations?"}
    D -->|"是"| E["可行，收缩上界 r = mid"]
    D -->|"否"| F["不可行，抬高下界 l = mid + 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回最小可行上限 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1760 Minimum Limit of Balls in a Bag.js](./1760%20Minimum%20Limit%20of%20Balls%20in%20a%20Bag.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/description/
 */

/**
 * @param {number[]} nums
 * @param {number} maxOperations
 * @return {number}
 */
var minimumSize = function (nums, maxOperations) {
    let [l, r] = [1, Math.max(...nums)];
    while (l < r) {
        const mid = (l + r) >> 1;
        const s = nums.map(x => ((x - 1) / mid) | 0).reduce((a, b) => a + b);
        if (s <= maxOperations) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
};
```

### Go

> 源码：[1760 Minimum Limit of Balls in a Bag.go](./1760%20Minimum%20Limit%20of%20Balls%20in%20a%20Bag.go)

```go
// @desc see:https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/description/

func minimumSize(nums []int, maxOperations int) int {
	r := slices.Max(nums)
	return 1 + sort.Search(r, func(mx int) bool {
		mx++
		s := 0
		for _, x := range nums {
			s += (x - 1) / mx
		}
		return s <= maxOperations
	})
}
```

### Rust

> 源码：[1760 Minimum Limit of Balls in a Bag.rs](./1760%20Minimum%20Limit%20of%20Balls%20in%20a%20Bag.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/description/

impl Solution {
    pub fn minimum_size(nums: Vec<i32>, max_operations: i32) -> i32 {
        let mut l = 1;
        let mut r = *nums.iter().max().unwrap();

        while l < r {
            let mid = (l + r) / 2;
            let mut s: i64 = 0;

            for &x in &nums {
                s += ((x - 1) / mid) as i64;
            }

            if s <= max_operations as i64 {
                r = mid;
            } else {
                l = mid + 1;
            }
        }

        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1760](https://leetcode.cn/problems/minimum-limit-of-balls-in-a-bag/description/) · [LeetCode #1760](https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/description/)。
