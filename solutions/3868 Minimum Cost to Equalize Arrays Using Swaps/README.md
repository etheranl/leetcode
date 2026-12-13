# [3868. 通过交换使数组相等的最小花费 (Minimum Cost to Equalize Arrays Using Swaps)](https://leetcode.cn/problems/minimum-cost-to-equalize-arrays-using-swaps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-equalize-arrays-using-swaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/description/) | 源码：[JavaScript](./3868%20Minimum%20Cost%20to%20Equalize%20Arrays%20Using%20Swaps.js) · [Go](./3868%20Minimum%20Cost%20to%20Equalize%20Arrays%20Using%20Swaps.go) · [Rust](./3868%20Minimum%20Cost%20to%20Equalize%20Arrays%20Using%20Swaps.rs)

## 题目描述

<p>给你两个大小为 <code>n</code> 的整数数组 <code>nums1</code> 和 <code>nums2</code>。</p>

<p>你可以对这两个数组执行以下两种操作任意次：</p>

<ul>
	<li><strong>在同一个数组内交换</strong>：选择两个下标 <code>i</code> 和 <code>j</code>。然后，选择交换 <code>nums1[i]</code> 和 <code>nums1[j]</code>，或者交换 <code>nums2[i]</code> 和 <code>nums2[j]</code>。此操作是 <strong>免费的</strong>。</li>
	<li><strong>在两个数组之间交换</strong>：选择一个下标 <code>i</code>。然后，交换 <code>nums1[i]</code> 和 <code>nums2[i]</code>。此操作 <strong>花费为 1</strong>。</li>
</ul>

<p>返回一个整数，表示使 <code>nums1</code> 和 <code>nums2</code> <strong>相同</strong> 的 <strong>最小花费</strong>。如果不可能做到，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [10,20], nums2 = [20,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>交换 <code>nums2[0] = 20</code> 和 <code>nums2[1] = 10</code>。
	<ul>
		<li><code>nums2</code> 变为 <code>[10, 20]</code>。</li>
		<li>此操作是免费的。</li>
	</ul>
	</li>
	<li><code>nums1</code> 和 <code>nums2</code> 现在相同。花费为 0。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [10,10], nums2 = [20,20]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>交换 <code>nums1[0] = 10</code> 和 <code>nums2[0] = 20</code>。
	<ul>
		<li><code>nums1</code> 变为 <code>[20, 10]</code>。</li>
		<li><code>nums2</code> 变为 <code>[10, 20]</code>。</li>
		<li>此操作花费 1。</li>
	</ul>
	</li>
	<li>交换 <code>nums2[0] = 10</code> 和 <code>nums2[1] = 20</code>。
	<ul>
		<li><code>nums2</code> 变为 <code>[20, 10]</code>。</li>
		<li>此操作是免费的。</li>
	</ul>
	</li>
	<li><code>nums1</code> 和 <code>nums2</code> 现在相同。花费为 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [10,20], nums2 = [30,40]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不可能使两个数组相同。因此，答案为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums1.length == nums2.length &lt;= 8 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 8 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 同数组内交换免费，跨数组同下标交换代价为 $1$，要使两数组作为多重集相等。 $n \le 8 \times 10^4$。
>
> 免费交换可任意重排各自内部，故只需两数组的元素多重集能对齐。跨数组交换一次等价于两边各减少一个不同元素并互换。
>
> 先抵消两边相同的值，剩余计数必须均为偶数（两次跨交换才能配对同一值），答案为剩余个数之半。
>
> 任一侧出现奇数则不可能。

我们可以使用两个哈希表 $\textit{cnt1}$ 和 $\textit{cnt2}$ 来统计两个数组中每个整数的出现次数，并且在统计过程中，我们可以直接抵消两个数组中相同整数的出现次数。最后我们检查两个哈希表中每个整数的出现次数是否都是偶数，如果存在奇数出现次数的整数，则返回 -1。否则，我们计算 $\textit{cnt1}$ 中所有整数出现次数的一半之和，即为最小花费。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> In-array swaps are free; a same-index cross swap costs $1$. We want the two arrays equal as sequences after those moves. $n \le 8 \times 10^4$.
>
> Free swaps permute each array arbitrarily, so only the multisets must match. One cross swap exchanges one leftover value on each side.
>
> Cancel equal values first. Remaining counts must all be even (two crosses to pair a value with itself); the cost is half the leftovers.
>
> An odd remainder on either side is impossible.

We can use two hash tables $\textit{cnt1}$ and $\textit{cnt2}$ to count the occurrences of each integer in the two arrays. During the counting process, we can directly cancel out the occurrences of integers that appear in both arrays. Finally, we check whether the occurrence count of every integer in both hash tables is even. If any integer has an odd count, we return -1. Otherwise, we compute the sum of half the occurrence counts of all integers in $\textit{cnt1}$, which gives the minimum cost.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["用哈希表统计并抵消两数组相同元素，保留净余计数"]
    A --> B["检查双方所有净余元素计数"]
    B --> C{"存在任意计数为奇数?"}
    C -->|"是"| D(["无法配对互换，返回 -1"])
    C -->|"否"| E["将一侧全部净余计数除以 2 求和"]
    E --> Z(["返回最小跨数组交换次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3868 Minimum Cost to Equalize Arrays Using Swaps.js](./3868%20Minimum%20Cost%20to%20Equalize%20Arrays%20Using%20Swaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minCost(nums1, nums2) {
    const cnt2 = new Map();
    for (const x of nums2){
        cnt2.set(x, (cnt2.get(x) ?? 0) + 1);
    }
    const cnt1 = new Map();
    for (const x of nums1){
        const c = cnt2.get(x) ?? 0;
        if (c > 0) {
            cnt2.set(x, c - 1);
        } else {
            cnt1.set(x, (cnt1.get(x) ?? 0) + 1);
        }
    }
    let ans = 0;
    for (const v of cnt1.values()){
        if (v % 2 === 1) {
            return -1;
        }
        ans += Math.floor(v / 2);
    }
    for (const v of cnt2.values()){
        if (v % 2 === 1) {
            return -1;
        }
    }
    return ans;
}
```

### Go

> 源码：[3868 Minimum Cost to Equalize Arrays Using Swaps.go](./3868%20Minimum%20Cost%20to%20Equalize%20Arrays%20Using%20Swaps.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/description/

func minCost(nums1 []int, nums2 []int) int {
	cnt2 := map[int]int{}
	for _, x := range nums2 {
		cnt2[x]++
	}

	cnt1 := map[int]int{}
	for _, x := range nums1 {
		if cnt2[x] > 0 {
			cnt2[x]--
		} else {
			cnt1[x]++
		}
	}

	ans := 0

	for _, v := range cnt1 {
		if v%2 == 1 {
			return -1
		}
		ans += v / 2
	}

	for _, v := range cnt2 {
		if v%2 == 1 {
			return -1
		}
	}

	return ans
}
```

### Rust

> 源码：[3868 Minimum Cost to Equalize Arrays Using Swaps.rs](./3868%20Minimum%20Cost%20to%20Equalize%20Arrays%20Using%20Swaps.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_cost(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut cnt2: HashMap<i32, i32> = HashMap::new();
        for x in nums2 {
            *cnt2.entry(x).or_insert(0) += 1;
        }
        let mut cnt1: HashMap<i32, i32> = HashMap::new();
        for x in nums1 {
            if let Some(c) = cnt2.get_mut(&x) {
                if *c > 0 {
                    *c -= 1;
                    continue;
                }
            }
            *cnt1.entry(x).or_insert(0) += 1;
        }

        let mut ans = 0;
        for &v in cnt1.values() {
            if v % 2 != 0 {
                return -1;
            }
            ans += v / 2;
        }
        for &v in cnt2.values() {
            if v % 2 != 0 {
                return -1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3868](https://leetcode.cn/problems/minimum-cost-to-equalize-arrays-using-swaps/description/) · [LeetCode #3868](https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/description/)。
