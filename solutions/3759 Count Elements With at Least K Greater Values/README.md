# [3759. 统计合格元素的数目 (Count Elements With at Least K Greater Values)](https://leetcode.cn/problems/count-elements-with-at-least-k-greater-values/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`分治`、`快速选择`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-elements-with-at-least-k-greater-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/) | 源码：[JavaScript](./3759%20Count%20Elements%20With%20at%20Least%20K%20Greater%20Values.js) · [Go](./3759%20Count%20Elements%20With%20at%20Least%20K%20Greater%20Values.go) · [Rust](./3759%20Count%20Elements%20With%20at%20Least%20K%20Greater%20Values.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果数组 <code>nums</code> 中的某个元素满足以下条件，则称其为 <strong>合格元素</strong>：存在&nbsp;<strong>至少</strong> <code>k</code> 个元素&nbsp;<strong>严格大于&nbsp;</strong>它。</p>

<p>返回一个整数，表示数组 <code>nums</code> 中合格元素的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>元素 1 和 2 均有至少 <code>k = 1</code> 个元素大于它们。<br />
没有元素比 3 更大。因此答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,5], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>由于所有元素都等于 5，没有任何元素比其他元素大。因此答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 合格与否只取决于有多少个严格更大的值。 $k=0$ 时全部合格；否则排序后，下标 $n-k$ 处的值是「第 $k$ 大」的门槛，它左边且严格更小的元素才合格。

如果 $k = 0$，那么数组中所有元素均为合格元素，直接返回数组长度即可。

否则，我们对数组进行排序，记排序后数组长度为 $n$。对于每个下标 $i$ 满足 $0 \\\textit{leq} i < n - k$ 的元素，如果它严格小于下标为 $n - k$ 的元素，则它是一个合格元素。我们只需统计这样的元素个数并返回即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> An element qualifies iff at least $k$ values are strictly larger. If $k=0$ every element qualifies; otherwise, after sorting, the value at index $n-k$ is the threshold, and only strictly smaller entries to its left count.

If $k = 0$, then all elements in the array are qualified elements, and we can directly return the length of the array.

Otherwise, we sort the array, and let $n$ be the length of the sorted array. For each index $i$ satisfying $0 \leq i < n - k$, if the element at index $i$ is strictly less than the element at index $n - k$, then it is a qualified element. We just need to count the number of such elements and return it.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A{"k == 0?"}
    A -->|"是"| B(["全部元素合格，返回 n"])
    A -->|"否"| C["对 nums 升序排序"]
    C --> D["锁定第 k 大门槛值 threshold = nums[n - k]"]
    D --> E["统计前 n - k 个元素中严格小于 threshold 的个数"]
    E --> Z(["返回合格元素数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3759 Count Elements With at Least K Greater Values.js](./3759%20Count%20Elements%20With%20at%20Least%20K%20Greater%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countElements(nums, k) {
    const n = nums.length;
    if (k === 0) {
        return n;
    }
    nums.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < n - k; ++i){
        if (nums[n - k] > nums[i]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3759 Count Elements With at Least K Greater Values.go](./3759%20Count%20Elements%20With%20at%20Least%20K%20Greater%20Values.go)

```go
// @desc see:https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/

func countElements(nums []int, k int) int {
	n := len(nums)
	if k == 0 {
		return n
	}
	sort.Ints(nums)
	ans := 0
	for i := 0; i < n-k; i++ {
		if nums[n-k] > nums[i] {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3759 Count Elements With at Least K Greater Values.rs](./3759%20Count%20Elements%20With%20at%20Least%20K%20Greater%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/

impl Solution {
    pub fn count_elements(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned() as usize;
        let n = nums.len();

        (if k == 0 {
            n
        } else {
            let (left, &mut middle, _) = nums.select_nth_unstable(n - k);

            left.iter().rposition(|&x| x != middle).map_or(0, |i| i + 1)
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3759](https://leetcode.cn/problems/count-elements-with-at-least-k-greater-values/description/) · [LeetCode #3759](https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/)。
