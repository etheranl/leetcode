# [2090. 半径为 k 的子数组平均值 (K Radius Subarray Averages)](https://leetcode.cn/problems/k-radius-subarray-averages/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/k-radius-subarray-averages/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-radius-subarray-averages/description/) | 源码：[JavaScript](./2090%20K%20Radius%20Subarray%20Averages.js) · [Go](./2090%20K%20Radius%20Subarray%20Averages.go) · [Rust](./2090%20K%20Radius%20Subarray%20Averages.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> ，数组中有 <code>n</code> 个整数，另给你一个整数 <code>k</code> 。</p>

<p><strong>半径为 k 的子数组平均值</strong> 是指：<code>nums</code> 中一个以下标 <code>i</code> 为 <strong>中心</strong> 且 <strong>半径</strong> 为 <code>k</code> 的子数组中所有元素的平均值，即下标在&nbsp;<code>i - k</code> 和 <code>i + k</code> 范围（<strong>含</strong> <code>i - k</code> 和 <code>i + k</code>）内所有元素的平均值。如果在下标 <code>i</code> 前或后不足 <code>k</code> 个元素，那么<strong> 半径为 k 的子数组平均值 </strong>是 <code>-1</code> 。</p>

<p>构建并返回一个长度为 <code>n</code> 的数组<em> </em><code>avgs</code><em> </em>，其中<em> </em><code>avgs[i]</code><em> </em>是以下标 <code>i</code> 为中心的子数组的<strong> 半径为 k 的子数组平均值 </strong>。</p>

<p><code>x</code> 个元素的 <strong>平均值</strong> 是 <code>x</code> 个元素相加之和除以 <code>x</code> ，此时使用截断式 <strong>整数除法</strong> ，即需要去掉结果的小数部分。</p>

<ul>
	<li>例如，四个元素 <code>2</code>、<code>3</code>、<code>1</code> 和 <code>5</code> 的平均值是 <code>(2 + 3 + 1 + 5) / 4 = 11 / 4 = 2.75</code>，截断后得到 <code>2</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1.png" style="width: 343px; height: 119px;" /></p>

<pre>
<strong>输入：</strong>nums = [7,4,3,9,1,8,5,2,6], k = 3
<strong>输出：</strong>[-1,-1,-1,5,4,4,-1,-1,-1]
<strong>解释：</strong>
- avg[0]、avg[1] 和 avg[2] 是 -1 ，因为在这几个下标前的元素数量都不足 k 个。
- 中心为下标 3 且半径为 3 的子数组的元素总和是：7 + 4 + 3 + 9 + 1 + 8 + 5 = 37 。
  使用截断式 <strong>整数除法</strong>，avg[3] = 37 / 7 = 5 。
- 中心为下标 4 的子数组，avg[4] = (4 + 3 + 9 + 1 + 8 + 5 + 2) / 7 = 4 。
- 中心为下标 5 的子数组，avg[5] = (3 + 9 + 1 + 8 + 5 + 2 + 6) / 7 = 4 。
- avg[6]、avg[7] 和 avg[8] 是 -1 ，因为在这几个下标后的元素数量都不足 k 个。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [100000], k = 0
<strong>输出：</strong>[100000]
<strong>解释：</strong>
- 中心为下标 0 且半径 0 的子数组的元素总和是：100000 。
  avg[0] = 100000 / 1 = 100000 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [8], k = 100000
<strong>输出：</strong>[-1]
<strong>解释：</strong>
- avg[0] 是 -1 ，因为在下标 0 前后的元素数量均不足 k 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i], k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 窗口长度固定为 $2k+1$，两端不足则答案为 $-1$。 $n \le 10^5$，滑动维护窗口和。
>
> 右端进入、左端离开，中心下标为 $i-k$，整除得到平均值。

半径为 $k$ 的子数组的长度为 $k \times 2 + 1$，因此我们可以维护一个大小为 $k \times 2 + 1$ 的窗口，记窗口中的所有元素和为 $s$。

我们创建一个长度为 $n$ 的答案数组 $\textit{ans}$，初始时每个元素都为 $-1$。

接下来，我们遍历数组 $\textit{nums}$，将 $\textit{nums}[i]$ 的值加到窗口的和 $s$ 中，如果此时 $i \geq k \times 2$，说明此时窗口大小为 $k \times 2 + 1$，那么 $\textit{ans}[i-k] = \frac{s}{k \times 2 + 1}$，然后我们将 $\textit{nums}[i - k \times 2]$ 的值从窗口和 $s$ 中移出。继续遍历下个元素。

最后返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Windows have fixed length $2k+1$; incomplete edges stay $-1$. For $n \le 10^5$, slide a running sum.
>
> Add the right, drop the left, write the average at center $i-k$.

The length of a subarray with radius $k$ is $k \times 2 + 1$, so we can maintain a window of size $k \times 2 + 1$ and denote the sum of all elements in the window as $s$.

We create an answer array $\textit{ans}$ of length $n$, initially setting each element to $-1$.

Next, we traverse the array $\textit{nums}$, adding the value of $\textit{nums}[i]$ to the window sum $s$. If $i \geq k \times 2$, it means the window size is $k \times 2 + 1$, so we set $\textit{ans}[i-k] = \frac{s}{k \times 2 + 1}$. Then, we remove the value of $\textit{nums}[i - k \times 2]$ from the window sum $s$. Continue traversing the next element.

Finally, return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与半径 k"]) --> A["初始化全为 -1 的结果数组 ans 与窗口和 s = 0"]
    A --> B["向右移动指针 i, 累加 s += nums[i]"]
    B --> C{"i ≥ 2k (窗口满 2k + 1 个元素)?"}
    C -->|"是"| D["写入 ans[i - k] = s 整除 (2k + 1)"]
    D --> E["移除左端滑出元素 s -= nums[i - 2k]"]
    C -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回平均值数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2090 K Radius Subarray Averages.js](./2090%20K%20Radius%20Subarray%20Averages.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-radius-subarray-averages/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function getAverages(nums, k) {
    const n = nums.length;
    const ans = Array(n).fill(-1);
    let s = 0;
    for(let i = 0; i < n; ++i){
        s += nums[i];
        if (i >= k * 2) {
            ans[i - k] = Math.floor(s / (k * 2 + 1));
            s -= nums[i - k * 2];
        }
    }
    return ans;
}
```

### Go

> 源码：[2090 K Radius Subarray Averages.go](./2090%20K%20Radius%20Subarray%20Averages.go)

```go
// @desc see:https://leetcode.com/problems/k-radius-subarray-averages/description/

func getAverages(nums []int, k int) []int {
	ans := make([]int, len(nums))
	for i := range ans {
		ans[i] = -1
	}
	s := 0
	for i, x := range nums {
		s += x
		if i >= k*2 {
			ans[i-k] = s / (k*2 + 1)
			s -= nums[i-k*2]
		}
	}
	return ans
}
```

### Rust

> 源码：[2090 K Radius Subarray Averages.rs](./2090%20K%20Radius%20Subarray%20Averages.rs)

```rust
// @desc see:https://leetcode.com/problems/k-radius-subarray-averages/description/

use std::num::NonZeroU64;

impl Solution {
    pub fn get_averages(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k.cast_unsigned() as usize;
        let window_size = k * 2 + 1;
        let window_size_u64 = NonZeroU64::new(window_size as _).unwrap();

        if let Some(right) = nums.get(window_size..) {
            let mut result = vec![-1; nums.len()];

            let mut sum = nums[..window_size]
                .iter()
                .fold(0_u64, |sum, &x| sum + u64::from(x.cast_unsigned()));

            result[k] = (sum / window_size_u64) as _;

            for (target, (old, new)) in result[k + 1..].iter_mut().zip(nums.iter().zip(right)) {
                sum = sum.wrapping_add((new - old) as _);

                *target = (sum / window_size_u64) as _;
            }

            result
        } else {
            let mut nums = nums;

            nums.fill(-1);

            nums
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2090](https://leetcode.cn/problems/k-radius-subarray-averages/description/) · [LeetCode #2090](https://leetcode.com/problems/k-radius-subarray-averages/description/)。
