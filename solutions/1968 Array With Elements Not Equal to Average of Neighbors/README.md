# [1968. 构造元素不等于两相邻元素平均值的数组 (Array With Elements Not Equal to Average of Neighbors)](https://leetcode.cn/problems/array-with-elements-not-equal-to-average-of-neighbors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/array-with-elements-not-equal-to-average-of-neighbors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/description/) | 源码：[JavaScript](./1968%20Array%20With%20Elements%20Not%20Equal%20to%20Average%20of%20Neighbors.js) · [Go](./1968%20Array%20With%20Elements%20Not%20Equal%20to%20Average%20of%20Neighbors.go) · [Rust](./1968%20Array%20With%20Elements%20Not%20Equal%20to%20Average%20of%20Neighbors.rs)

## 题目描述

<p>给你一个 <strong>下标从 0 开始</strong> 的数组 <code>nums</code> ，数组由若干 <strong>互不相同的</strong> 整数组成。你打算重新排列数组中的元素以满足：重排后，数组中的每个元素都 <strong>不等于</strong> 其两侧相邻元素的 <strong>平均值</strong> 。</p>

<p>更公式化的说法是，重新排列的数组应当满足这一属性：对于范围&nbsp;<code>1 &lt;= i &lt; nums.length - 1</code> 中的每个 <code>i</code> ，<code>(nums[i-1] + nums[i+1]) / 2</code> <strong>不等于</strong> <code>nums[i]</code> 均成立 。</p>

<p>返回满足题意的任一重排结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>[1,2,4,5,3]
<strong>解释：</strong>
i=1, nums[i] = 2, 两相邻元素平均值为 (1+4) / 2 = 2.5
i=2, nums[i] = 4, 两相邻元素平均值为 (2+5) / 2 = 3.5
i=3, nums[i] = 5, 两相邻元素平均值为 (4+3) / 2 = 3.5
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [6,2,0,9,7]
<strong>输出：</strong>[9,7,6,2,0]
<strong>解释：</strong>
i=1, nums[i] = 7, 两相邻元素平均值为 (9+6) / 2 = 7.5
i=2, nums[i] = 6, 两相邻元素平均值为 (7+2) / 2 = 4.5
i=3, nums[i] = 2, 两相邻元素平均值为 (6+0) / 2 = 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 需避免 $2\cdot a[i]=a[i-1]+a[i+1]$，即三点不构成等差。元素互异，排序后把较小一半与较大一半交错放置。
>
> 偶数下标取前半、奇数下标取后半，每个中位邻居分别来自大小两端，无法再平均。

由于数组中的元素是互不相同的，我们可以先对数组进行排序，然后将数组分成两部分，将前一半的元素放到答案数组中的偶数位置，将后一半的元素放到答案数组中的奇数位置。这样，对于每个元素，它的两个相邻元素都不会等于它的平均值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> We must avoid $2\cdot a[i]=a[i-1]+a[i+1]$. Values are distinct, so sorting and interleaving the smaller half with the larger half works.
>
> Even indices take the first half and odd indices the second; each middle value then has neighbors from opposite extremes and cannot be their average.

Since the elements in the array are distinct, we can first sort the array, then divide the array into two parts. Place the first half of the elements in the even positions of the answer array, and the second half of the elements in the odd positions of the answer array. In this way, for each element, its two adjacent elements will not be equal to its average value.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异数组 nums"]) --> A["将 nums 按升序排序"]
    A --> B["以中点 m = ceil(n / 2) 划分为较小半与较大半"]
    B --> C["遍历 i = 0 到 m - 1"]
    C --> D["依次将较小元 nums[i] 放入偶数位"]
    D --> E{"i + m 小于 n?"}
    E -->|"是"| F["将较大元 nums[i + m] 放入奇数位"]
    F --> C
    E -->|"否"| C
    C -->|"遍历结束"| Z(["返回交错排列结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1968 Array With Elements Not Equal to Average of Neighbors.js](./1968%20Array%20With%20Elements%20Not%20Equal%20to%20Average%20of%20Neighbors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function rearrangeArray(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const m = n + 1 >> 1;
    const ans = [];
    for(let i = 0; i < m; i++){
        ans.push(nums[i]);
        if (i + m < n) {
            ans.push(nums[i + m]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1968 Array With Elements Not Equal to Average of Neighbors.go](./1968%20Array%20With%20Elements%20Not%20Equal%20to%20Average%20of%20Neighbors.go)

```go
// @desc see:https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/description/

func rearrangeArray(nums []int) (ans []int) {
	sort.Ints(nums)
	n := len(nums)
	m := (n + 1) >> 1
	for i := 0; i < m; i++ {
		ans = append(ans, nums[i])
		if i+m < n {
			ans = append(ans, nums[i+m])
		}
	}
	return
}
```

### Rust

> 源码：[1968 Array With Elements Not Equal to Average of Neighbors.rs](./1968%20Array%20With%20Elements%20Not%20Equal%20to%20Average%20of%20Neighbors.rs)

```rust
// @desc see:https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/description/

use std::mem;

impl Solution {
    pub fn rearrange_array(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let mut iter = nums.iter_mut();
        let prev_1 = iter.next().unwrap();
        let mut prev_2 = iter.next().unwrap();
        let mut is_decreasing = prev_2 < prev_1;

        for value in iter {
            if is_decreasing == (value < prev_2) {
                mem::swap(prev_2, value);
            }

            prev_2 = value;
            is_decreasing = !is_decreasing;
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1968](https://leetcode.cn/problems/array-with-elements-not-equal-to-average-of-neighbors/description/) · [LeetCode #1968](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/description/)。
