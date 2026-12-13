# [3231. 要删除的递增子序列的最小数量 (Minimum Number of Increasing Subsequence to Be Removed) 🔒](https://leetcode.cn/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/) | 源码：[JavaScript](./3231%20Minimum%20Number%20of%20Increasing%20Subsequence%20to%20Be%20Removed.js) · [Go](./3231%20Minimum%20Number%20of%20Increasing%20Subsequence%20to%20Be%20Removed.go) · [Rust](./3231%20Minimum%20Number%20of%20Increasing%20Subsequence%20to%20Be%20Removed.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>，你可以执行任意次下面的操作：</p>

<ul>
	<li>从数组删除一个 <strong>严格递增</strong> 的 <span data-keyword="subsequence-array">子序列</span>。</li>
</ul>

<p>您的任务是找到使数组为 <strong>空</strong> 所需的 <strong>最小</strong> 操作数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,3,1,4,2]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>我们删除子序列&nbsp;<code>[1, 2]</code>，<code>[3, 4]</code>，<code>[5]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">1</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [5,4,3,2,1]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">5</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 二分查找

> **思考**
>
> 每次删一个严格递增子序列，求最少次数。 $n\le 10^5$，枚举划分不可行。最少删次等于数组按「可接在某个递增尾巴后」贪心后所形成的链数，而这与最长不升子序列长度相同。
>
> 维护各链的末元（单调不升），对每个 $x$ 二分接到第一个末元小于 $x$ 的链上，否则新开一链。最终链数即答案。

我们从左到右遍历数组 $\textit{nums}$，对于每个元素 $x$，我们需要贪心地将其追加到前面序列中最后一个元素小于 $x$ 的最大值后面。如果找不到这样的元素，则说明当前元素 $x$ 比前面序列中的所有元素都小，我们需要新开辟一个序列，将 $x$ 放入其中。

这样分析下来，我们可以发现，前面序列中的最后一个元素呈单调递减的状态。因此，我们可以使用二分查找来找到前面序列中最后一个元素小于 $x$ 的第一个元素位置，然后将 $x$ 放入该位置。

最终，我们返回序列的个数即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Binary Search

> **Thinking**
>
> Each operation deletes a strictly increasing subsequence; we want the fewest operations. $n\le 10^5$ rules out enumerating partitions. The minimum equals the number of chains formed by always appending to the increasing tail that still fits, which is the length of a longest non-increasing subsequence.
>
> Keep chain tails (non-increasing). For each $x$, binary-search the first tail $< x$, or open a new chain. The number of tails is the answer.

We traverse the array $\textit{nums}$ from left to right. For each element $x$, we need to greedily append it after the last element of the preceding sequence that is smaller than $x$. If no such element is found, it means the current element $x$ is smaller than all elements in the preceding sequences, and we need to start a new sequence with $x$.

From this analysis, we can observe that the last elements of the preceding sequences are in a monotonically decreasing order. Therefore, we can use binary search to find the position of the first element in the preceding sequences that is smaller than $x$, and then place $x$ in that position.

Finally, we return the number of sequences.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["维护单调不升的链尾数组 g"]
    A --> B["遍历元素 x"]
    B --> C["二分查找 g 中首个严格小于 x 的下标 l"]
    C --> D{"l == g.length?"}
    D -->|"是"| E["无可用链尾，g 末尾新增 x"]
    D -->|"否"| F["将 x 接到该链并更新 g[l] = x"]
    E --> B
    F --> B
    B -->|"遍历结束"| Z(["返回链数 g.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3231 Minimum Number of Increasing Subsequence to Be Removed.js](./3231%20Minimum%20Number%20of%20Increasing%20Subsequence%20to%20Be%20Removed.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/
 */

function minOperations(nums) {
    const g = [];
    for (const x of nums){
        let [l, r] = [
            0,
            g.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (g[mid] < x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if (l === g.length) {
            g.push(x);
        } else {
            g[l] = x;
        }
    }
    return g.length;
}
```

### Go

> 源码：[3231 Minimum Number of Increasing Subsequence to Be Removed.go](./3231%20Minimum%20Number%20of%20Increasing%20Subsequence%20to%20Be%20Removed.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/

func minOperations(nums []int) int {
	g := []int{}
	for _, x := range nums {
		l, r := 0, len(g)
		for l < r {
			mid := (l + r) >> 1
			if g[mid] < x {
				r = mid
			} else {
				l = mid + 1
			}
		}
		if l == len(g) {
			g = append(g, x)
		} else {
			g[l] = x
		}
	}
	return len(g)
}
```

### Rust

> 源码：[3231 Minimum Number of Increasing Subsequence to Be Removed.rs](./3231%20Minimum%20Number%20of%20Increasing%20Subsequence%20to%20Be%20Removed.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut g = Vec::new();
        for &x in nums.iter() {
            let mut l = 0;
            let mut r = g.len();
            while l < r {
                let mid = (l + r) / 2;
                if g[mid] < x {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            if l == g.len() {
                g.push(x);
            } else {
                g[l] = x;
            }
        }
        g.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3231](https://leetcode.cn/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/) · [LeetCode #3231](https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/)。
