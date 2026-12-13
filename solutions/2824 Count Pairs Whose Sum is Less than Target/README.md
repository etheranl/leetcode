# [2824. 统计和小于目标的下标对数目 (Count Pairs Whose Sum is Less than Target)](https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/description/) | 源码：[JavaScript](./2824%20Count%20Pairs%20Whose%20Sum%20is%20Less%20than%20Target.js) · [Go](./2824%20Count%20Pairs%20Whose%20Sum%20is%20Less%20than%20Target.go) · [Rust](./2824%20Count%20Pairs%20Whose%20Sum%20is%20Less%20than%20Target.rs)

## 题目描述

给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>target</code>&nbsp;，请你返回满足&nbsp;<code>0 &lt;= i &lt; j &lt; n</code> 且 <code>nums[i] + nums[j] &lt; target</code>&nbsp;的下标对&nbsp;<code>(i, j)</code>&nbsp;的数目。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [-1,1,2,3,1], target = 2
<b>输出：</b>3
<b>解释：</b>总共有 3 个下标对满足题目描述：
- (0, 1) ，0 &lt; 1 且 nums[0] + nums[1] = 0 &lt; target
- (0, 2) ，0 &lt; 2 且 nums[0] + nums[2] = 1 &lt; target 
- (0, 4) ，0 &lt; 4 且 nums[0] + nums[4] = 0 &lt; target
注意 (0, 3) 不计入答案因为 nums[0] + nums[3] 不是严格小于 target 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [-6,2,5,-2,-7,-1,3], target = -2
<b>输出：</b>10
<b>解释：</b>总共有 10 个下标对满足题目描述：
- (0, 1) ，0 &lt; 1 且 nums[0] + nums[1] = -4 &lt; target
- (0, 3) ，0 &lt; 3 且 nums[0] + nums[3] = -8 &lt; target
- (0, 4) ，0 &lt; 4 且 nums[0] + nums[4] = -13 &lt; target
- (0, 5) ，0 &lt; 5 且 nums[0] + nums[5] = -7 &lt; target
- (0, 6) ，0 &lt; 6 且 nums[0] + nums[6] = -3 &lt; target
- (1, 4) ，1 &lt; 4 且 nums[1] + nums[4] = -5 &lt; target
- (3, 4) ，3 &lt; 4 且 nums[3] + nums[4] = -9 &lt; target
- (3, 5) ，3 &lt; 5 且 nums[3] + nums[5] = -3 &lt; target
- (4, 5) ，4 &lt; 5 且 nums[4] + nums[5] = -8 &lt; target
- (4, 6) ，4 &lt; 6 且 nums[4] + nums[6] = -4 &lt; target
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length == n &lt;= 50</code></li>
	<li><code>-50 &lt;= nums[i], target &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> $n$ 不大时两重循环亦可，但排序后对每个右端点 $j$ 二分查找满足 $\textit{nums}[i]+\textit{nums}[j]<\textit{target}$ 的 $i$ 的个数，可将比较化为有序前缀上的下界查询。

我们先对数组 $\textit{nums}$ 进行排序，然后枚举 $j$，在 $[0, j)$ 的范围内使用二分查找第一个大于等于 $\textit{target} - \textit{nums}[j]$ 的下标 $i$，那么 $[0, i)$ 的范围内的所有下标 $k$ 都满足条件，因此答案增加 $i$。

遍历结束后，我们返回答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> A double loop is acceptable for small $n$, yet after sorting we can, for each right index $j$, binary-search how many $i<j$ satisfy $\textit{nums}[i]+\textit{nums}[j]<\textit{target}$.

First, we sort the array $\textit{nums}$. Then, for each $j$, we use binary search in the range $[0, j)$ to find the first index $i$ that is greater than or equal to $\textit{target} - \textit{nums}[j]$. All indices $k$ in the range $[0, i)$ meet the condition, so the answer increases by $i$.

After the traversal, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["对 nums 升序排序，ans = 0"]
    A --> B["枚举右端点下标 j"]
    B --> C["在 [0, j) 二分第一个 ≥ target - nums[j] 的下标 i"]
    C --> D["合法左端点个数 i 累加到 ans"]
    D --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2824 Count Pairs Whose Sum is Less than Target.js](./2824%20Count%20Pairs%20Whose%20Sum%20is%20Less%20than%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function countPairs(nums, target) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    const search = (x, r)=>{
        let l = 0;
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
    for(let j = 0; j < nums.length; ++j){
        const i = search(target - nums[j], j);
        ans += i;
    }
    return ans;
}
```

### Go

> 源码：[2824 Count Pairs Whose Sum is Less than Target.go](./2824%20Count%20Pairs%20Whose%20Sum%20is%20Less%20than%20Target.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/description/

func countPairs(nums []int, target int) (ans int) {
	sort.Ints(nums)
	for j, x := range nums {
		i := sort.SearchInts(nums[:j], target-x)
		ans += i
	}
	return
}
```

### Rust

> 源码：[2824 Count Pairs Whose Sum is Less than Target.rs](./2824%20Count%20Pairs%20Whose%20Sum%20is%20Less%20than%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/description/

impl Solution {
    pub fn count_pairs(nums: Vec<i32>, target: i32) -> i32 {
        let mut nums = nums;

        nums.sort_unstable();

        let mut result = 0_u32;
        let mut start = 0;
        let mut iter = nums.iter().copied();
        let mut left = iter.next().unwrap();

        'outer: while let Some(right) = iter.next_back() {
            while left + right < target {
                start += 1;

                if let Some(next_left) = iter.next() {
                    left = next_left;
                } else {
                    break 'outer;
                }
            }

            result += start;
        }

        result += start * (start + 1) / 2;

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2824](https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/description/) · [LeetCode #2824](https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/description/)。
