# [3727. 最大交替平方和 (Maximum Alternating Sum of Squares)](https://leetcode.cn/problems/maximum-alternating-sum-of-squares/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-alternating-sum-of-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-alternating-sum-of-squares/description/) | 源码：[JavaScript](./3727%20Maximum%20Alternating%20Sum%20of%20Squares.js) · [Go](./3727%20Maximum%20Alternating%20Sum%20of%20Squares.go) · [Rust](./3727%20Maximum%20Alternating%20Sum%20of%20Squares.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。你可以以任意顺序&nbsp;<strong>重新排列元素&nbsp;</strong>。</p>

<p>数组 <code>arr</code> 的&nbsp;<strong>交替得分&nbsp;</strong>定义为：</p>

<ul>
	<li><code>score = arr[0]<sup>2</sup> - arr[1]<sup>2</sup> + arr[2]<sup>2</sup> - arr[3]<sup>2</sup> + ...</code></li>
</ul>

<p>在对 <code>nums</code> 重新排列后，返回其&nbsp;<strong>最大可能的交替得分</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的一种可行重排为 <code>[2,1,3]</code>，该排列在所有可能重排中给出了最大交替得分。</p>

<p>交替得分计算如下：</p>

<p><code>score = 2<sup>2</sup> - 1<sup>2</sup> + 3<sup>2</sup> = 4 - 1 + 9 = 12</code></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1,2,-2,3,-3]</span></p>

<p><strong>输出：</strong> <span class="example-io">16</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的一种可行重排为 <code>[-3,-1,-2,1,3,2]</code>，该排列在所有可能重排中给出了最大交替得分。</p>

<p>交替得分计算如下：</p>

<p><code>score = (-3)<sup>2</sup> - (-1)<sup>2</sup> + (-2)<sup>2</sup> - (1)<sup>2</sup> + (3)<sup>2</sup> - (2)<sup>2</sup> = 9 - 1 + 4 - 1 + 9 - 4 = 16</code></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-4 * 10<sup>4</sup> &lt;= nums[i] &lt;= 4 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 交替得分只依赖平方值的奇偶下标，符号与原数正负无关。平方大的应放在正号位置、小的放在负号位置；按平方排序后，后一半之和减去前一半之和即为最优。

我们可以将数组中的元素按其平方值进行排序，然后将平方值较大的元素放在偶数下标位置，平方值较小的元素放在奇数下标位置。

最终的交替得分即为平方值较大的元素之和减去平方值较小的元素之和，即数组 $\textit{nums}$ 排序后的后半部分元素平方和减去前半部分元素平方和。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The alternating score depends only on squared magnitudes and the parity of the index, not on the original signs. Larger squares should take the plus slots and smaller ones the minus slots; after sorting by square, the second half minus the first half is optimal.

We can sort the elements of the array by their squared values, then place the elements with larger squared values at even indices and those with smaller squared values at odd indices.

The final alternating score is the sum of the squared values of the larger elements minus the sum of the squared values of the smaller elements, that is, the sum of the squares of the latter half of the sorted array $\textit{nums}$ minus the sum of the squares of the first half.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将每个元素映射为平方 x*x"]
    A --> B["对平方数组升序排序"]
    B --> C["前 n/2 个较小平方和计为负贡献"]
    C --> D["后一半较大平方和计为正贡献"]
    D --> Z(["返回正负贡献之和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3727 Maximum Alternating Sum of Squares.js](./3727%20Maximum%20Alternating%20Sum%20of%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-alternating-sum-of-squares/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAlternatingSum(nums) {
    nums = nums.map((x)=>x * x).sort((a, b)=>a - b);
    let ans = 0;
    const n = nums.length;
    const m = n >> 1;
    for(let i = 0; i < n; i++){
        ans += i < m ? -nums[i] : nums[i];
    }
    return ans;
}
```

### Go

> 源码：[3727 Maximum Alternating Sum of Squares.go](./3727%20Maximum%20Alternating%20Sum%20of%20Squares.go)

```go
// @desc see:https://leetcode.com/problems/maximum-alternating-sum-of-squares/description/

func maxAlternatingSum(nums []int) (ans int64) {
	for i, x := range nums {
		nums[i] *= x
	}
	slices.Sort(nums)
	m := len(nums) >> 1
	for i, x := range nums {
		if i < m {
			ans -= int64(x)
		} else {
			ans += int64(x)
		}
	}
	return
}
```

### Rust

> 源码：[3727 Maximum Alternating Sum of Squares.rs](./3727%20Maximum%20Alternating%20Sum%20of%20Squares.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-alternating-sum-of-squares/description/

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>) -> i64 {
        let mut nums: Vec<i64> = nums
            .into_iter()
            .map(|x| i64::from(x) * i64::from(x))
            .collect();
        nums.sort();
        let m = nums.len() >> 1;
        let mut ans = 0i64;
        for (i, &x) in nums.iter().enumerate() {
            ans += if i < m { -x } else { x };
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3727](https://leetcode.cn/problems/maximum-alternating-sum-of-squares/description/) · [LeetCode #3727](https://leetcode.com/problems/maximum-alternating-sum-of-squares/description/)。
