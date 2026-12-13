# [2563. 统计公平数对的数目 (Count the Number of Fair Pairs)](https://leetcode.cn/problems/count-the-number-of-fair-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-fair-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-fair-pairs/description/) | 源码：[JavaScript](./2563%20Count%20the%20Number%20of%20Fair%20Pairs.js) · [Go](./2563%20Count%20the%20Number%20of%20Fair%20Pairs.go) · [Rust](./2563%20Count%20the%20Number%20of%20Fair%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组&nbsp;<code>nums</code>&nbsp;，和两个整数&nbsp;<code>lower</code> 和&nbsp;<code>upper</code> ，返回 <strong>公平数对的数目</strong> 。</p>

<p>如果&nbsp;<code>(i, j)</code>&nbsp;数对满足以下情况，则认为它是一个 <strong>公平数对</strong>&nbsp;：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; n</code>，且</li>
	<li><code>lower &lt;= nums[i] + nums[j] &lt;= upper</code></li>
</ul>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>nums = [0,1,7,4,4,5], lower = 3, upper = 6
<b>输出：</b>6
<b>解释：</b>共计 6 个公平数对：(0,3)、(0,4)、(0,5)、(1,3)、(1,4) 和 (1,5) 。
</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>nums = [1,7,9,2,5], lower = 11, upper = 11
<b>输出：</b>1
<b>解释：</b>只有单个公平数对：(2,3) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums.length == n</code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= lower &lt;= upper &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 统计满足 $\textit{lower}\le \textit{nums}[i]+\textit{nums}[j]\le \textit{upper}$ 的无序对。双重循环在 $n\le 10^5$ 时不可行。
>
> 和只与取值有关，排序不改变答案。固定 $x=\textit{nums}[i]$ 后，另一侧落在 $[\textit{lower}-x,\textit{upper}-x]$，两次下界之差即个数，下标从 $i+1$ 起以免重复。

我们先对数组 $\textit{nums}$ 按照升序排序，然后枚举 `nums[i]`，对于每个 `nums[i]`，我们通过二分查找找到 `nums[j]` 的下界 `j`，即第一个满足 `nums[j] >= lower - nums[i]` 的下标，然后再通过二分查找找到 `nums[k]` 的下界 `k`，即第一个满足 `nums[k] >= upper - nums[i] + 1` 的下标，那么 `[j, k)` 即为 `nums[j]` 满足 `lower <= nums[i] + nums[j] <= upper` 的下标范围，这些下标对应的 `nums[j]` 的个数即为 `k - j`，将其累加到答案中即可。注意 $j \gt i$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Count unordered pairs whose sum lies in $[\textit{lower},\textit{upper}]$. A double loop fails at $n\le 10^5$.
>
> Only values matter, so sorting is safe. For a fixed $x=\textit{nums}[i]$ the partner must lie in $[\textit{lower}-x,\textit{upper}-x]$; the gap between two lower bounds is the count, starting at $i+1$ to avoid double-counting.

First, we sort the array $\textit{nums}$ in ascending order. Then, for each `nums[i]`, we use binary search to find the lower bound `j` of `nums[j]`, i.e., the first index that satisfies `nums[j] >= lower - nums[i]`. Then, we use binary search again to find the lower bound `k` of `nums[k]`, i.e., the first index that satisfies `nums[k] >= upper - nums[i] + 1`. Therefore, `[j, k)` is the index range for `nums[j]` that satisfies `lower <= nums[i] + nums[j] <= upper`. The count of these indices corresponding to `nums[j]` is `k - j`, and we can add this to the answer. Note that $j > i$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与上下界 lower、upper"]) --> A["对数组 nums 执行升序排序"]
    A --> B["遍历每个左端元素 nums[i]"]
    B --> C["在 [i+1, n) 二分找首个 ≥ lower - nums[i] 下标 l"]
    C --> D["在 [i+1, n) 二分找首个 ≥ upper - nums[i] + 1 下标 r"]
    D --> E["累加区间内有效数对数 r - l 至 ans"]
    E --> Z(["遍历结束返回公平数对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2563 Count the Number of Fair Pairs.js](./2563%20Count%20the%20Number%20of%20Fair%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-fair-pairs/description/
 */

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
function countFairPairs(nums, lower, upper) {
    const search = (x, l)=>{
        let r = nums.length;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    nums.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        const j = search(lower - nums[i], i + 1);
        const k = search(upper - nums[i] + 1, i + 1);
        ans += k - j;
    }
    return ans;
}
```

### Go

> 源码：[2563 Count the Number of Fair Pairs.go](./2563%20Count%20the%20Number%20of%20Fair%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-fair-pairs/description/

func countFairPairs(nums []int, lower int, upper int) (ans int64) {
	sort.Ints(nums)
	for i, x := range nums {
		j := sort.Search(len(nums), func(h int) bool { return h > i && nums[h] >= lower-x })
		k := sort.Search(len(nums), func(h int) bool { return h > i && nums[h] >= upper-x+1 })
		ans += int64(k - j)
	}
	return
}
```

### Rust

> 源码：[2563 Count the Number of Fair Pairs.rs](./2563%20Count%20the%20Number%20of%20Fair%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-fair-pairs/description/

impl Solution {
    pub fn count_fair_pairs(nums: Vec<i32>, lower: i32, upper: i32) -> i64 {
        let mut nums = nums;

        nums.sort_unstable();

        let mut start = nums.len();
        let mut end = nums.len();
        let mut result = 0;

        (0..).zip(&nums).for_each(|(i, &num)| {
            let lower_target = lower - num;
            let upper_target = upper - num;

            loop {
                let start_m1 = start.wrapping_sub(1);

                if nums.get(start_m1).is_some_and(|&x| x >= lower_target) {
                    start = start_m1;
                } else {
                    break;
                }
            }

            loop {
                let end_m1 = end.wrapping_sub(1);

                if nums.get(end_m1).is_some_and(|&x| x > upper_target) {
                    end = end_m1;
                } else {
                    break;
                }
            }

            result += end.min(i) - start.min(i);
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2563](https://leetcode.cn/problems/count-the-number-of-fair-pairs/description/) · [LeetCode #2563](https://leetcode.com/problems/count-the-number-of-fair-pairs/description/)。
