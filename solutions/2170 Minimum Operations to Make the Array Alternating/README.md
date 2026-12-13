# [2170. 使数组变成交替数组的最少操作数 (Minimum Operations to Make the Array Alternating)](https://leetcode.cn/problems/minimum-operations-to-make-the-array-alternating/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-the-array-alternating/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/description/) | 源码：[JavaScript](./2170%20Minimum%20Operations%20to%20Make%20the%20Array%20Alternating.js) · [Go](./2170%20Minimum%20Operations%20to%20Make%20the%20Array%20Alternating.go) · [Rust](./2170%20Minimum%20Operations%20to%20Make%20the%20Array%20Alternating.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> ，该数组由 <code>n</code> 个正整数组成。</p>

<p>如果满足下述条件，则数组 <code>nums</code> 是一个 <strong>交替数组</strong> ：</p>

<ul>
	<li><code>nums[i - 2] == nums[i]</code> ，其中 <code>2 &lt;= i &lt;= n - 1</code> 。</li>
	<li><code>nums[i - 1] != nums[i]</code> ，其中 <code>1 &lt;= i &lt;= n - 1</code> 。</li>
</ul>

<p>在一步 <strong>操作</strong> 中，你可以选择下标 <code>i</code> 并将 <code>nums[i]</code> <strong>更改</strong> 为 <strong>任一</strong> 正整数。</p>

<p>返回使数组变成交替数组的 <strong>最少操作数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,3,2,4,3]
<strong>输出：</strong>3
<strong>解释：</strong>
使数组变成交替数组的方法之一是将该数组转换为 [3,1,3,<em><strong>1</strong></em>,<em><strong>3</strong></em>,<em><strong>1</strong></em>] 。
在这种情况下，操作数为 3 。
可以证明，操作数少于 3 的情况下，无法使数组变成交替数组。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,2,2]
<strong>输出：</strong>2
<strong>解释：</strong>
使数组变成交替数组的方法之一是将该数组转换为 [1,2,<em><strong>1</strong></em>,2,<em><strong>1</strong></em>].
在这种情况下，操作数为 2 。
注意，数组不能转换成 [<em><strong>2</strong></em>,2,2,2,2] 。因为在这种情况下，nums[0] == nums[1]，不满足交替数组的条件。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：维护奇偶位置的计数

> **思考**
>
> 交替数组要求奇偶下标各自恒等且两值不同。一次操作改一个位置，最少修改等于「该奇偶位上不选目标值的个数」。需为偶数位、奇数位各选一个出现最多的值，且二者不能相同。
>
> 分别统计偶、奇下标的最高频与次高频。若二者众数不同，保留它们；若相同，则在「偶位众数 + 奇位次众数」与相反组合中取保留更多的那种。
>
> 函数 $f$ 扫一遍计数并维护前两名，答案为 $n$ 减去所选频次之和。

根据题目描述，我们可以知道，如果数组 $\textit{nums}$ 是一个交替数组，那么数组中的奇数位置和偶数位置的元素一定是不同的，且奇数位置的元素相同，偶数位置的元素也相同。

要使得数组 $\textit{nums}$ 变成交替数组的操作数最少，我们可以通过统计奇数位置和偶数位置的元素的出现次数，找到偶数位置出现次数最多的两个元素 $a_0$ 和 $a_2$，以及对应的出现次数 $a_1$ 和 $a_3$；再找到奇数位置出现次数最多的两个元素 $b_0$ 和 $b_2$，以及对应的出现次数 $b_1$ 和 $b_3$。

如果 $a_0 \neq b_0$，那么我们可以将数组 $\textit{nums}$ 中偶数位置的元素全部变成 $a_0$，奇数位置的元素全部变成 $b_0$，这样操作数为 $n - (a_1 + b_1)$；如果 $a_0 = b_0$，那么我们可以将数组 $\textit{nums}$ 中偶数位置的元素全部变成 $a_0$，奇数位置的元素全部变成 $b_2$，或者将数组 $\textit{nums}$ 中偶数位置的元素全部变成 $a_2$，奇数位置的元素全部变成 $b_0$，这样操作数为 $n - \max(a_1 + b_3, a_3 + b_1)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Maintain Count of Odd and Even Positions

> **Thinking**
>
> An alternating array is constant on even indices, constant on odd indices, and the two values differ. An operation rewrites one cell, so the minimum edits equal the positions not equal to the chosen targets. We must pick a frequent even-value and a frequent odd-value that are not the same.
>
> Count the top two frequencies on even and odd indices. If the modes differ, keep both; if they coincide, keep the better of “even mode + odd runner-up” and the swapped pair.
>
> $f$ finds those two keys; the answer is $n$ minus the kept frequencies.

According to the problem description, if an array $\textit{nums}$ is an alternating array, then the elements at odd positions and even positions must be different, and the elements at odd positions are the same, as well as the elements at even positions.

To minimize the number of operations required to transform the array $\textit{nums}$ into an alternating array, we can count the occurrence of elements at odd and even positions. We find the two elements with the highest occurrence at even positions, $a_0$ and $a_2$, and their corresponding counts $a_1$ and $a_3$; similarly, we find the two elements with the highest occurrence at odd positions, $b_0$ and $b_2$, and their corresponding counts $b_1$ and $b_3$.

If $a_0 \neq b_0$, then we can change all elements at even positions in the array $\textit{nums}$ to $a_0$ and all elements at odd positions to $b_0$, making the number of operations $n - (a_1 + b_1)$; if $a_0 = b_0$, then we can change all elements at even positions in the array $\textit{nums}$ to $a_0$ and all elements at odd positions to $b_2$, or change all elements at even positions to $a_2$ and all elements at odd positions to $b_0$, making the number of operations $n - \max(a_1 + b_3, a_3 + b_1)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums (长 n)"]) --> A["分别统计偶数下标与奇数下标元素的频次表"]
    A --> B["提取偶位最高/次高频键 (e1, e2) 与奇位 (o1, o2)"]
    B --> C{"最高频众数 e1 与 o1 是否不相等?"}
    C -->|"是"| D["最大保留数为 cntE[e1] + cntO[o1]"]
    C -->|"否"| E["在 cntE[e1]+cntO[o2] 与 cntE[e2]+cntO[o1] 中取较大保留数"]
    D --> Z(["返回最少修改次数 n 减去最大保留数"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2170 Minimum Operations to Make the Array Alternating.js](./2170%20Minimum%20Operations%20to%20Make%20the%20Array%20Alternating.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    const f = (i)=>{
        const cnt = new Map();
        for(; i < nums.length; i += 2){
            cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
        }
        let [k1, k2] = [
            0,
            0
        ];
        for (const [k, v] of cnt){
            if ((cnt.get(k1) || 0) < v) {
                k2 = k1;
                k1 = k;
            } else if ((cnt.get(k2) || 0) < v) {
                k2 = k;
            }
        }
        return [
            k1,
            cnt.get(k1) || 0,
            k2,
            cnt.get(k2) || 0
        ];
    };
    const a = f(0);
    const b = f(1);
    const n = nums.length;
    if (a[0] !== b[0]) {
        return n - (a[1] + b[1]);
    }
    return n - Math.max(a[1] + b[3], a[3] + b[1]);
}
```

### Go

> 源码：[2170 Minimum Operations to Make the Array Alternating.go](./2170%20Minimum%20Operations%20to%20Make%20the%20Array%20Alternating.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/description/

func minimumOperations(nums []int) int {
	f := func(i int) [4]int {
		cnt := make(map[int]int)
		for ; i < len(nums); i += 2 {
			cnt[nums[i]]++
		}

		k1, k2 := 0, 0
		for k, v := range cnt {
			if cnt[k1] < v {
				k2, k1 = k1, k
			} else if cnt[k2] < v {
				k2 = k
			}
		}
		return [4]int{k1, cnt[k1], k2, cnt[k2]}
	}

	a := f(0)
	b := f(1)
	n := len(nums)
	if a[0] != b[0] {
		return n - (a[1] + b[1])
	}
	return n - max(a[1]+b[3], a[3]+b[1])
}
```

### Rust

> 源码：[2170 Minimum Operations to Make the Array Alternating.rs](./2170%20Minimum%20Operations%20to%20Make%20the%20Array%20Alternating.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/description/

use std::collections::HashMap;
use std::collections::hash_map::DefaultHasher;
use std::hash::BuildHasherDefault;

impl Solution {
    fn find_top_2_frequent_numbers(
        nums: impl IntoIterator<Item = i32>,
        buffer: &mut HashMap<i32, u32, BuildHasherDefault<DefaultHasher>>,
    ) -> ((i32, u32), u32) {
        for num in nums {
            buffer.entry(num).and_modify(|count| *count += 1).or_insert(1);
        }

        let mut state_1 = (0, 0);
        let mut state_2 = (0, 0);

        for state in &*buffer {
            let state = (*state.0, *state.1);

            if state.1 > state_2.1 {
                if state.1 > state_1.1 {
                    state_2 = state_1;
                    state_1 = state;
                } else {
                    state_2 = state;
                }
            }
        }

        buffer.clear();

        (state_1, state_2.1)
    }

    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        let mut buffer = HashMap::with_hasher(BuildHasherDefault::default());
        let (even_1, even_2_count) = Self::find_top_2_frequent_numbers(nums.iter().step_by(2).copied(), &mut buffer);
        let (odd_1, odd_2_count) = Self::find_top_2_frequent_numbers(nums[1..].iter().step_by(2).copied(), &mut buffer);

        let n = nums.len() as u32;
        let odd_length = n / 2;
        let even_length = n - odd_length;

        (if even_1.0 == odd_1.0 {
            ((even_length - even_2_count) + (odd_length - odd_1.1))
                .min((even_length - even_1.1) + (odd_length - odd_2_count))
        } else {
            (even_length - even_1.1) + (odd_length - odd_1.1)
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2170](https://leetcode.cn/problems/minimum-operations-to-make-the-array-alternating/description/) · [LeetCode #2170](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/description/)。
