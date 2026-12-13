# [1144. 递减元素使数组呈锯齿状 (Decrease Elements To Make Array Zigzag)](https://leetcode.cn/problems/decrease-elements-to-make-array-zigzag/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/decrease-elements-to-make-array-zigzag/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/description/) | 源码：[JavaScript](./1144%20Decrease%20Elements%20To%20Make%20Array%20Zigzag.js) · [Go](./1144%20Decrease%20Elements%20To%20Make%20Array%20Zigzag.go) · [Rust](./1144%20Decrease%20Elements%20To%20Make%20Array%20Zigzag.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>，每次 <strong>操作</strong>&nbsp;会从中选择一个元素并 <strong>将该元素的值减少&nbsp;1</strong>。</p>

<p>如果符合下列情况之一，则数组&nbsp;<code>A</code>&nbsp;就是 <strong>锯齿数组</strong>：</p>

<ul>
	<li>每个偶数索引对应的元素都大于相邻的元素，即&nbsp;<code>A[0] &gt; A[1] &lt; A[2] &gt; A[3] &lt; A[4] &gt; ...</code></li>
	<li>或者，每个奇数索引对应的元素都大于相邻的元素，即&nbsp;<code>A[0] &lt; A[1] &gt; A[2] &lt; A[3] &gt; A[4] &lt; ...</code></li>
</ul>

<p>返回将数组&nbsp;<code>nums</code>&nbsp;转换为锯齿数组所需的最小操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>2
<strong>解释：</strong>我们可以把 2 递减到 0，或把 3 递减到 1。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [9,6,1,6,2]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 贪心

> **思考**
>
> 只能减小元素，锯齿有「偶数位较小」与「奇数位较小」两种形态，二者互斥，分别计算后取较小操作次数。对需要变小的位置，操作次数由它与左右邻居的差值决定，取能同时低于两侧的最小值即可，互不影响。

我们可以分别枚举偶数位和奇数位作为“比相邻元素小”的元素，然后计算需要的操作次数。取两者的最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Greedy

> **Thinking**
>
> We may only decrease values. A zigzag is either “even indices smaller” or “odd indices smaller”; compute both and keep the cheaper. For an index that must become smaller, the needed decrease is determined by its two neighbors, and those positions do not interfere.

We can separately enumerate the even and odd positions as the elements "smaller than adjacent elements", and then calculate the required number of operations. The minimum of the two is taken.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["分别枚举偶数位与奇数位作为谷值"]
    A --> B["遍历当前奇偶性对应的每个位置 j"]
    B --> C["计算降到严格小于左右邻居所需的最小差值"]
    C --> D["累加该模式总操作次数"]
    D --> E{"两种奇偶模式均已计算?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回两种模式所需次数的较小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1144 Decrease Elements To Make Array Zigzag.js](./1144%20Decrease%20Elements%20To%20Make%20Array%20Zigzag.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function movesToMakeZigzag(nums) {
    const ans = Array(2).fill(0);
    const n = nums.length;
    for(let i = 0; i < 2; ++i){
        for(let j = i; j < n; j += 2){
            let d = 0;
            if (j > 0) {
                d = Math.max(d, nums[j] - nums[j - 1] + 1);
            }
            if (j < n - 1) {
                d = Math.max(d, nums[j] - nums[j + 1] + 1);
            }
            ans[i] += d;
        }
    }
    return Math.min(...ans);
}
```

### Go

> 源码：[1144 Decrease Elements To Make Array Zigzag.go](./1144%20Decrease%20Elements%20To%20Make%20Array%20Zigzag.go)

```go
// @desc see:https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/description/

func movesToMakeZigzag(nums []int) int {
	ans := [2]int{}
	n := len(nums)
	for i := 0; i < 2; i++ {
		for j := i; j < n; j += 2 {
			d := 0
			if j > 0 {
				d = max(d, nums[j]-nums[j-1]+1)
			}
			if j < n-1 {
				d = max(d, nums[j]-nums[j+1]+1)
			}
			ans[i] += d
		}
	}
	return min(ans[0], ans[1])
}
```

### Rust

> 源码：[1144 Decrease Elements To Make Array Zigzag.rs](./1144%20Decrease%20Elements%20To%20Make%20Array%20Zigzag.rs)

```rust
// @desc see:https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/description/

impl Solution {
    fn update_candidate(upper_bound: i32, middle: i32, target: &mut i32) {
        if middle >= upper_bound {
            *target += middle - (upper_bound - 1);
        }
    }

    pub fn moves_to_make_zigzag(nums: Vec<i32>) -> i32 {
        let mut candidate_1 = 0;
        let mut candidate_2 = 0;
        let mut iter = nums.into_iter();
        let mut left = i32::MAX;
        let mut middle = iter.next().unwrap();

        loop {
            if let Some(right) = iter.next() {
                Self::update_candidate(left.min(right), middle, &mut candidate_1);

                left = middle;
                middle = right;
            } else {
                Self::update_candidate(left, middle, &mut candidate_1);

                break;
            }

            if let Some(right) = iter.next() {
                Self::update_candidate(left.min(right), middle, &mut candidate_2);

                left = middle;
                middle = right;
            } else {
                Self::update_candidate(left, middle, &mut candidate_2);

                break;
            }
        }

        candidate_1.min(candidate_2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1144](https://leetcode.cn/problems/decrease-elements-to-make-array-zigzag/description/) · [LeetCode #1144](https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/description/)。
