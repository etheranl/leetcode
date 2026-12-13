# [1509. 三次操作后最大值与最小值的最小差 (Minimum Difference Between Largest and Smallest Value in Three Moves)](https://leetcode.cn/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/) | 源码：[JavaScript](./1509%20Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.js) · [Go](./1509%20Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.go) · [Rust](./1509%20Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>每次操作你可以选择&nbsp;<code>nums</code>&nbsp;中的任意一个元素并将它改成 <strong>任意值</strong> 。</p>

<p>在&nbsp;<strong>执行最多三次操作后&nbsp;</strong>，返回&nbsp;<code>nums</code>&nbsp;中最大值与最小值的最小差值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,3,2,4]
<strong>输出：</strong>0
<strong>解释：</strong>我们最多可以走 3 步。
第一步，将 2 变为 3 。 nums 变成 [5,3,3,4] 。
第二步，将 4 改为 3 。 nums 变成 [5,3,3,3] 。
第三步，将 5 改为 3 。 nums 变成 [3,3,3,3] 。
执行 3 次移动后，最小值和最大值之间的差值为 3 - 3 = 0 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,0,10,14]
<strong>输出：</strong>1
<strong>解释：</strong>我们最多可以走 3 步。
第一步，将 5 改为 0 。 nums变成 [1,0,0,10,14] 。
第二步，将 10 改为 0 。 nums变成 [1,0,0,0,14] 。
第三步，将 14 改为 1 。 nums变成 [1,0,0,0,1] 。
执行 3 步后，最小值和最大值之间的差值为 1 - 0 = 1 。
可以看出，没有办法可以在 3 步内使差值变为0。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,100,20]
<strong>输出：</strong>0
<strong>解释：</strong>我们最多可以走 3 步。
第一步，将 100 改为 7 。 nums 变成 [3,7,20] 。
第二步，将 20 改为 7 。 nums 变成 [3,7,7] 。
第三步，将 3 改为 7 。 nums 变成 [7,7,7] 。
执行 3 步后，最小值和最大值之间的差值是 7 - 7 = 0。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 最多改三个数，使最大值与最小值之差尽量小。 $n\le 10^5$，不能枚举被改的三元组。长度不足 $5$ 时改三个数后只剩至多一个有效值，差为 $0$。
>
> 排序之后，未改动的值构成一段连续区间，三次修改等价于从两端一共丢掉三个极端值。枚举左边丢掉 $l\in\{0,1,2,3\}$ 个、右边丢掉 $3-l$ 个，取 $\textit{nums}[n-1-r]-\textit{nums}[l]$ 的最小值即可。

我们可以先判断数组长度是否小于 $5$，如果小于 $5$，那么直接返回 $0$。

否则，我们将数组排序，然后贪心地选择数组左边最小的 $l=[0,..3]$ 个数和右边最小的 $r = 3 - l$ 个数，取其中最小的差值 $\textit{nums}[n - 1 - r] - \textit{nums}[l]$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [2567. 修改两个元素的最小分数](https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2567.Minimum%20Score%20by%20Changing%20Two%20Elements/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may change at most three numbers to minimize the gap between the remaining maximum and minimum. $n\le 10^5$, so we cannot enumerate triples. If the length is below $5$, three changes leave at most one meaningful value and the answer is $0$.
>
> After sorting, the untouched values form a contiguous window: three changes drop three extrema from the two ends. Try dropping $l\in\{0,1,2,3\}$ from the left and $3-l$ from the right, and take the minimum of $\textit{nums}[n-1-r]-\textit{nums}[l]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 数组"]) --> A{"nums.length ≤ 4?"}
    A -->|"是"| B(["修改至多 3 个后差必为 0，直接返回 0"])
    A -->|"否"| C["升序排序 nums"]
    C --> D["枚举左侧舍弃 i 个(0..3)、右侧舍弃 3 - i 个"]
    D --> Z(["取 nums[n - 4 + i] - nums[i] 的最小值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1509 Minimum Difference Between Largest and Smallest Value in Three Moves.js](./1509%20Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function (nums) {
    if (nums.length < 5) {
        return 0;
    }
    nums.sort((a, b) => a - b);
    let ans = Number.POSITIVE_INFINITY;
    for (let i = 0; i < 4; i++) {
        ans = Math.min(ans, nums.at(i - 4) - nums[i]);
    }
    return ans;
};
```

### Go

> 源码：[1509 Minimum Difference Between Largest and Smallest Value in Three Moves.go](./1509%20Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.go)

```go
// @desc see:https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/

func minDifference(nums []int) int {
	n := len(nums)
	if n < 5 {
		return 0
	}
	sort.Ints(nums)
	ans := 1 << 60
	for l := 0; l <= 3; l++ {
		r := 3 - l
		ans = min(ans, nums[n-1-r]-nums[l])
	}
	return ans
}
```

### Rust

> 源码：[1509 Minimum Difference Between Largest and Smallest Value in Three Moves.rs](./1509%20Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/

use std::cmp;

impl Solution {
    fn insert(buffer: &mut [i32; 8], value: i32) {
        // The first 4 elements are the smallest 4 elements.
        // The last 4 elements are the largest 4 elements.

        if value < buffer[3] {
            if value < buffer[2] {
                buffer[3] = buffer[2];

                if value < buffer[1] {
                    buffer[2] = buffer[1];

                    if value < buffer[0] {
                        buffer[1] = buffer[0];
                        buffer[0] = value;
                    } else {
                        buffer[1] = value;
                    }
                } else {
                    buffer[2] = value;
                }
            } else {
                buffer[3] = value;
            }
        } else if value > buffer[4] {
            if value > buffer[5] {
                buffer[4] = buffer[5];

                if value > buffer[6] {
                    buffer[5] = buffer[6];

                    if value > buffer[7] {
                        buffer[6] = buffer[7];
                        buffer[7] = value;
                    } else {
                        buffer[6] = value;
                    }
                } else {
                    buffer[5] = value;
                }
            } else {
                buffer[4] = value;
            }
        }
    }

    pub fn min_difference(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        let nums = nums.as_mut_slice();
        let n = nums.len();

        if n < 5 {
            0
        } else {
            let (left, right) = nums.split_at_mut(n.min(8));

            left.sort_unstable();

            let selected = if left.len() == 8 {
                let elements: &mut [_; 8] = left.try_into().unwrap();

                for &num in &*right {
                    Self::insert(elements, num);
                }

                elements
            } else {
                left
            };

            let selected_length = selected.len();

            cmp::min(
                cmp::min(
                    selected[selected_length - 4] - selected[0],
                    selected[selected_length - 3] - selected[1],
                ),
                cmp::min(
                    selected[selected_length - 2] - selected[2],
                    selected[selected_length - 1] - selected[3],
                ),
            )
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1509](https://leetcode.cn/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/) · [LeetCode #1509](https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/description/)。
