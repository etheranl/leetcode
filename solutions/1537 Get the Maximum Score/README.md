# [1537. 最大得分 (Get the Maximum Score)](https://leetcode.cn/problems/get-the-maximum-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/get-the-maximum-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-the-maximum-score/description/) | 源码：[JavaScript](./1537%20Get%20the%20Maximum%20Score.js) · [Go](./1537%20Get%20the%20Maximum%20Score.go) · [Rust](./1537%20Get%20the%20Maximum%20Score.rs)

## 题目描述

<p>你有两个 <strong>有序</strong>&nbsp;且数组内元素互不相同的数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;。</p>

<p>一条&nbsp;<strong>合法路径</strong>&nbsp;定义如下：</p>

<ul>
	<li>选择数组 <code>nums1</code> 或者 <code>nums2</code> 开始遍历（从下标 0 处开始）。</li>
	<li>从左到右遍历当前数组。</li>
	<li>如果你遇到了 <code>nums1</code>&nbsp;和 <code>nums2</code>&nbsp;中都存在的值，那么你可以切换路径到另一个数组对应数字处继续遍历（但在合法路径中重复数字只会被统计一次）。</li>
</ul>

<p><strong>得分</strong> 定义为合法路径中不同数字的和。</p>

<p>请你返回 <em>所有可能 <strong>合法路径</strong> 中的最大得分。</em>由于答案可能很大，请你将它对 10^9 + 7 取余后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1893.png" style="height: 163px; width: 538px;" /></strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,4,5,8,10], nums2 = [4,6,8,9]
<strong>输出：</strong>30
<strong>解释：</strong>合法路径包括：
[2,4,5,8,10], [2,4,5,8,9], [2,4,6,8,9], [2,4,6,8,10],（从 nums1 开始遍历）
[4,6,8,9], [4,5,8,10], [4,5,8,9], [4,6,8,10]  （从 nums2 开始遍历）
最大得分为上图中的绿色路径 <strong>[2,4,6,8,10]</strong>&nbsp;。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,3,5,7,9], nums2 = [3,5,100]
<strong>输出：</strong>109
<strong>解释：</strong>最大得分由路径 <strong>[1,3,5,100]</strong> 得到。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,3,4,5], nums2 = [6,7,8,9,10]
<strong>输出：</strong>40
<strong>解释：</strong>nums1 和 nums2 之间无相同数字。
最大得分由路径[6,7,8,9,10]得到。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>7</sup></code></li>
	<li><code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;都是严格递增的数组。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两条递增数组可在相同数值处切换，得分是路径上数值之和（公共值只计一次）。 $n\le 10^5$，枚举所有切换方案不可行。
>
> 公共值把路径切成若干段，两段之间只能走完其中一条。用双指针同步推进：较小的一侧累加到自己的路径和；相等时两边都加上该值并取至此较大的路径和作为新的共同起点。扫完后取两条路径和的较大者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two increasing arrays may switch at equal values; the score is the sum of visited numbers, counting a shared value once. $n\le 10^5$, so we cannot enumerate switch sequences.
>
> Shared values split the routes into segments, and between two shares we must follow exactly one array. Two pointers advance together: the side with the smaller head adds it to its own sum; on a tie both add that value and restart from the better sum so far. The answer is the larger of the two final sums.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums1, nums2"]) --> A["置双指针 i = 0, j = 0 与路径和 f = 0, g = 0"]
    A --> B{"两指针未均到达末尾?"}
    B -->|"nums1[i] 较小"| C["累加 f += nums1[i++]"]
    B -->|"nums2[j] 较小"| D["累加 g += nums2[j++]"]
    B -->|"两值相等"| E["令 f = g = max(f, g) + 公共值，双指针右移"]
    C --> B
    D --> B
    E --> B
    B -->|"否"| Z(["返回 max(f, g) % (10^9 + 7)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1537 Get the Maximum Score.js](./1537%20Get%20the%20Maximum%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/get-the-maximum-score/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function maxSum(nums1, nums2) {
    const mod = 1e9 + 7;
    const m = nums1.length;
    const n = nums2.length;
    let [f, g] = [
        0,
        0
    ];
    let [i, j] = [
        0,
        0
    ];
    while(i < m || j < n){
        if (i === m) {
            g += nums2[j++];
        } else if (j === n) {
            f += nums1[i++];
        } else if (nums1[i] < nums2[j]) {
            f += nums1[i++];
        } else if (nums1[i] > nums2[j]) {
            g += nums2[j++];
        } else {
            f = g = Math.max(f, g) + nums1[i];
            i++;
            j++;
        }
    }
    return Math.max(f, g) % mod;
}
```

### Go

> 源码：[1537 Get the Maximum Score.go](./1537%20Get%20the%20Maximum%20Score.go)

```go
// @desc see:https://leetcode.com/problems/get-the-maximum-score/description/

func maxSum(nums1 []int, nums2 []int) int {
	const mod int = 1e9 + 7
	m, n := len(nums1), len(nums2)
	i, j := 0, 0
	f, g := 0, 0
	for i < m || j < n {
		if i == m {
			g += nums2[j]
			j++
		} else if j == n {
			f += nums1[i]
			i++
		} else if nums1[i] < nums2[j] {
			f += nums1[i]
			i++
		} else if nums1[i] > nums2[j] {
			g += nums2[j]
			j++
		} else {
			f = max(f, g) + nums1[i]
			g = f
			i++
			j++
		}
	}
	return max(f, g) % mod
}
```

### Rust

> 源码：[1537 Get the Maximum Score.rs](./1537%20Get%20the%20Maximum%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/get-the-maximum-score/description/

use std::cmp::Ordering;
use std::mem;

impl Solution {
    fn make_iter(nums: &[i32]) -> impl Iterator<Item = u32> + '_ {
        nums.iter().copied().map(i32::cast_unsigned)
    }

    pub fn max_sum(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut left_iter = Self::make_iter(&nums1);
        let mut right_iter = Self::make_iter(&nums2);
        let mut left_sum: u64;
        let mut right_sum: u64;
        let mut result = 0_u64;

        // Both unknown.

        'outer: loop {
            left_sum = 0;
            right_sum = 0;

            if let Some(mut left) = left_iter.next() {
                left_sum += u64::from(left);

                // Has left.

                for right in right_iter.by_ref() {
                    right_sum += u64::from(right);

                    // Has left and right.

                    loop {
                        match left.cmp(&right) {
                            Ordering::Less => {
                                // Has right.

                                if let Some(new_left) = left_iter.next() {
                                    left = new_left;
                                    left_sum += u64::from(new_left);
                                } else {
                                    break 'outer;
                                }
                            }
                            Ordering::Equal => {
                                result += left_sum.max(right_sum);

                                continue 'outer;
                            }
                            Ordering::Greater => break,
                        }
                    }
                }

                mem::swap(&mut left_sum, &mut right_sum);
                right_iter = left_iter;
            }

            break;
        }

        for num in right_iter {
            right_sum += u64::from(num);
        }

        ((result + left_sum.max(right_sum)) % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1537](https://leetcode.cn/problems/get-the-maximum-score/description/) · [LeetCode #1537](https://leetcode.com/problems/get-the-maximum-score/description/)。
