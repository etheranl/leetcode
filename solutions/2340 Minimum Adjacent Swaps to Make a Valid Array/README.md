# [2340. 生成有效数组的最少交换次数 (Minimum Adjacent Swaps to Make a Valid Array) 🔒](https://leetcode.cn/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/) | 源码：[JavaScript](./2340%20Minimum%20Adjacent%20Swaps%20to%20Make%20a%20Valid%20Array.js) · [Go](./2340%20Minimum%20Adjacent%20Swaps%20to%20Make%20a%20Valid%20Array.go) · [Rust](./2340%20Minimum%20Adjacent%20Swaps%20to%20Make%20a%20Valid%20Array.rs)

## 题目描述

<p>给定一个<strong>&nbsp;下标从 0 开始</strong>&nbsp;的整数数组 <code>nums</code>。</p>

<p><code>nums</code>&nbsp;上的&nbsp;<strong>相邻&nbsp;</strong>元素可以进行&nbsp;<strong>交换</strong>。</p>

<p data-group="1-1">一个&nbsp;<strong>有效&nbsp;</strong>的数组必须满足以下条件:</p>

<ul>
	<li>最大的元素 (如果有多个，则为最大元素中的任何一个) 位于数组中最右边的位置。</li>
	<li>最小的元素 (如果有多个，则为最小的任何一个元素) 位于数组的最左侧。</li>
</ul>

<p>返回<em>使 </em><code>nums</code><em> </em><em>成为有效数组所需的最少交换次数。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [3,4,5,5,3,1]
<strong>输出:</strong> 6
<strong>解释:</strong> 进行以下交换:
- 交换 1:交换第 3 和第 4 个元素，然后 nums 是 [3,4,5,<u><strong>3</strong></u>,<u><strong>5</strong></u>,1].
- 交换 2:交换第 4 和第 5 个元素，然后 nums 是 [3,4,5,3,<u><strong>1</strong></u>,<u><strong>5</strong></u>].
- 交换 3:交换第 3 和第 4 个元素，然后 nums 是  [3,4,5,<u><strong>1</strong></u>,<u><strong>3</strong></u>,5].
- 交换 4:交换第 2 和第 3 个元素，然后 nums 是  [3,4,<u><strong>1</strong></u>,<u><strong>5</strong></u>,3,5].
- 交换 5:交换第 1 和第 2 个元素，然后 nums 是  [3,<u><strong>1</strong></u>,<u><strong>4</strong></u>,5,3,5].
- 交换 6:交换第 0 和第 1 个元素，然后 nums 是  [<u><strong>1</strong></u>,<u><strong>3</strong></u>,4,5,3,5].
可以证明，6 次交换是组成一个有效数组所需的最少交换次数。
</pre>

<strong class="example">示例 2:</strong>

<pre>
<strong>输入:</strong> nums = [9]
<strong>输出:</strong> 0
<strong>解释:</strong> 该数组已经有效，因此返回 0。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：维护最值下标 + 分类讨论

> **思考**
>
> 只需把全局最小换到最左、全局最大换到最右，且最小取最左出现、最大取最右出现。一次遍历记下这两个下标。
>
> 两下标不相交时次数相加；最小值在最大值右侧时，两次移动共用一次交换，答案减一。

我们可以用下标 $i$ 和 $j$ 分别记录数组 $\textit{nums}$ 第一个最小值和最后一个最大值的下标，遍历数组 $\textit{nums}$，更新 $i$ 和 $j$ 的值。

接下来，我们需要考虑交换的次数。

- 如果 $i = j$，说明数组 $\textit{nums}$ 已经是有效数组，不需要交换，返回 $0$；
- 如果 $i < j$，说明数组 $\textit{nums}$ 中最小值在最大值的左边，需要交换 $i + n - 1 - j$ 次，其中 $n$ 为数组 $\textit{nums}$ 的长度；
- 如果 $i > j$，说明数组 $\textit{nums}$ 中最小值在最大值的右边，需要交换 $i + n - 1 - j - 1$ 次。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Maintain Index of Extremes + Case Analysis

> **Thinking**
>
> We only need the leftmost global minimum at the front and the rightmost global maximum at the back. One scan records those two indices.
>
> If they do not cross, add the two distances; if the minimum sits to the right of the maximum, the paths share one swap, so subtract one.

We can use indices $i$ and $j$ to record the index of the first minimum value and the last maximum value in the array $\textit{nums}$, respectively. Traverse the array $\textit{nums}$ to update the values of $i$ and $j$.

Next, we need to consider the number of swaps.

- If $i = j$, it means the array $\textit{nums}$ is already a valid array, and no swaps are needed. Return $0$.
- If $i < j$, it means the minimum value in the array $\textit{nums}$ is to the left of the maximum value. The number of swaps needed is $i + n - 1 - j$, where $n$ is the length of the array $\textit{nums}$.
- If $i > j$, it means the minimum value in the array $\textit{nums}$ is to the right of the maximum value. The number of swaps needed is $i + n - 1 - j - 1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历找首个最小值下标 i 与末个最大值下标 j"]
    A --> B{"i 等于 j?"}
    B -->|"是"| C(["无需交换, 返回 0"])
    B -->|"否"| D["总步数初值为 i + (n - 1 - j)"]
    D --> E{"i 大于 j (两路径交叉)?"}
    E -->|"是"| F(["共用一次交换, 返回总步数减 1"])
    E -->|"否"| Z(["直接返回总步数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2340 Minimum Adjacent Swaps to Make a Valid Array.js](./2340%20Minimum%20Adjacent%20Swaps%20to%20Make%20a%20Valid%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/
 */

function minimumSwaps(nums) {
    let i = 0;
    let j = 0;
    const n = nums.length;
    for(let k = 0; k < n; ++k){
        if (nums[k] < nums[i] || nums[k] == nums[i] && k < i) {
            i = k;
        }
        if (nums[k] > nums[j] || nums[k] == nums[j] && k > j) {
            j = k;
        }
    }
    return i == j ? 0 : i + n - 1 - j - (i > j ? 1 : 0);
}
```

### Go

> 源码：[2340 Minimum Adjacent Swaps to Make a Valid Array.go](./2340%20Minimum%20Adjacent%20Swaps%20to%20Make%20a%20Valid%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/

func minimumSwaps(nums []int) int {
	var i, j int
	for k, v := range nums {
		if v < nums[i] || (v == nums[i] && k < i) {
			i = k
		}
		if v > nums[j] || (v == nums[j] && k > j) {
			j = k
		}
	}
	if i == j {
		return 0
	}
	if i < j {
		return i + len(nums) - 1 - j
	}
	return i + len(nums) - 2 - j
}
```

### Rust

> 源码：[2340 Minimum Adjacent Swaps to Make a Valid Array.rs](./2340%20Minimum%20Adjacent%20Swaps%20to%20Make%20a%20Valid%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/

impl Solution {
    pub fn minimum_swaps(nums: Vec<i32>) -> i32 {
        let mut i = 0usize;
        let mut j = 0usize;
        for (k, &v) in nums.iter().enumerate() {
            if v < nums[i] || (v == nums[i] && k < i) {
                i = k;
            }
            if v > nums[j] || (v == nums[j] && k > j) {
                j = k;
            }
        }
        if i == j {
            return 0;
        }
        if i < j {
            (i + nums.len() - 1 - j) as i32
        } else {
            (i + nums.len() - 2 - j) as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2340](https://leetcode.cn/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/) · [LeetCode #2340](https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/)。
