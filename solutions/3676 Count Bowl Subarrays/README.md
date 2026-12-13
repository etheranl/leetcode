# [3676. 碗子数组的数目 (Count Bowl Subarrays)](https://leetcode.cn/problems/count-bowl-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-bowl-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-bowl-subarrays/description/) | 源码：[JavaScript](./3676%20Count%20Bowl%20Subarrays.js) · [Go](./3676%20Count%20Bowl%20Subarrays.go) · [Rust](./3676%20Count%20Bowl%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，包含 <strong>互不相同</strong>&nbsp;的元素。</p>

<p><code>nums</code> 的一个子数组 <code>nums[l...r]</code> 被称为 <strong>碗（bowl）</strong>，如果它满足以下条件：</p>

<ul>
	<li>子数组的长度至少为 3。也就是说，<code>r - l + 1 &gt;= 3</code>。</li>
	<li>其两端元素的 <strong>最小值</strong> <strong>严格大于</strong> 中间所有元素的 <strong>最大值</strong>。也就是说，<code>min(nums[l], nums[r]) &gt; max(nums[l + 1], ..., nums[r - 1])</code>。</li>
</ul>

<p>返回 <code>nums</code> 中 <strong>碗</strong> 子数组的数量。</p>
<strong>子数组</strong> 是数组中连续的元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,5,3,1,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>碗子数组是 <code>[3, 1, 4]</code> 和 <code>[5, 3, 1, 4]</code>。</p>

<ul>
	<li><code>[3, 1, 4]</code> 是一个碗，因为 <code>min(3, 4) = 3 &gt; max(1) = 1</code>。</li>
	<li><code>[5, 3, 1, 4]</code> 是一个碗，因为 <code>min(5, 4) = 4 &gt; max(3, 1) = 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [5,1,2,3,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p>碗子数组是 <code>[5, 1, 2]</code>、<code>[5, 1, 2, 3]</code> 和 <code>[5, 1, 2, 3, 4]</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = </span>[1000000000,999999999,999999998]</p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>没有子数组是碗。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code> 由不同的元素组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 碗形子数组两端严格高于中间所有元素。枚举两端为平方级。两端必须是该段的前两大值，且分别位于左右。
>
> 对每个位置，向左找下一个更大元、向右找下一个更大元，这两次「更大」恰好构成一只碗的壁。单调栈一次求出每个下标的左右更大位置。
>
> 每对 $(L[i],R[i])$ 若跨度至少为 $3$ 则计一只碗；注意避免同一对壁被中间多个 $i$ 重复统计，通常以壁的最近关系唯一对应。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A bowl subarray has both ends strictly above every interior value. Pairing ends is quadratic. The ends must be the two largest values of the segment and sit on opposite sides.
>
> For each index, the previous and next strictly greater values are the two walls. A monotone stack computes those neighbors in one pass.
>
> Each pair $(L[i],R[i])$ of span at least $3$ is a bowl. Dedup by associating a bowl with the nearest-greater relation so the same walls are not counted twice.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化单调递减栈 stk, ans = 0"]
    A --> B["遍历下标 i, 比较栈顶元素与 nums[i]"]
    B --> C{"栈非空且 nums[top] 小于 nums[i]?"}
    C -->|"是"| D["弹出栈顶, 若栈仍非空则 ans 加一"]
    D --> C
    C -->|"否"| E["将当前下标 i 压入栈 stk"]
    E --> B
    E --> Z(["遍历结束返回碗数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3676 Count Bowl Subarrays.js](./3676%20Count%20Bowl%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-bowl-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var bowlSubarrays = function(nums) {
    let ans = 0;
    const stk = [];
    for (let i = 0; i < nums.length; i++) {
        while (stk.length > 0 && nums[stk[stk.length - 1]] < nums[i]) {
            stk.pop();
            if (stk.length > 0) ans++;
        }
        stk.push(i);
    }
    return ans;
};
```

### Go

> 源码：[3676 Count Bowl Subarrays.go](./3676%20Count%20Bowl%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-bowl-subarrays/description/

func bowlSubarrays1(nums []int) (ans int64) {
	st := []int{}
	for i, x := range nums {
		for len(st) > 0 && nums[st[len(st)-1]] < x {
			// j=st[len(st)-1] 右侧严格大于 nums[j] 的数的下标是 i
			if i-st[len(st)-1] > 1 { // 子数组的长度至少为 3
				ans++
			}
			st = st[:len(st)-1]
		}
		// i 左侧大于等于 nums[i] 的数的下标是 st[len(st)-1]
		if len(st) > 0 && i-st[len(st)-1] > 1 { // 子数组的长度至少为 3
			ans++
		}
		st = append(st, i)
	}
	return
}

func bowlSubarrays(nums []int) (ans int64) {
	st := nums[:0]
	for _, x := range nums {
		for len(st) > 0 && st[len(st)-1] < x {
			st = st[:len(st)-1]
			if len(st) > 0 {
				ans++
			}
		}
		st = append(st, x)
	}
	return
}
```

### Rust

> 源码：[3676 Count Bowl Subarrays.rs](./3676%20Count%20Bowl%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-bowl-subarrays/description/

use std::cmp::Ordering;

impl Solution {
    pub fn bowl_subarrays(nums: Vec<i32>) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let nums = nums.as_mut_slice();
        let mut result = 0;
        let mut stack_size = 0_usize;
        let mut i = 0;

        'outer: while let Some(&num) = nums.get(i) {
            i += 1;

            let mut top_index = stack_size.wrapping_sub(1);

            if let Some(top) = nums.get(top_index) {
                match u32::cmp(top, &num) {
                    Ordering::Less => loop {
                        stack_size = top_index;
                        top_index = top_index.wrapping_sub(1);

                        if let Some(top) = nums.get(top_index) {
                            result += 1;

                            match u32::cmp(top, &num) {
                                Ordering::Less => {}
                                Ordering::Equal => continue 'outer,
                                Ordering::Greater => break,
                            }
                        } else {
                            break;
                        }
                    },
                    Ordering::Equal => continue,
                    Ordering::Greater => {}
                }
            }

            nums[stack_size] = num;
            stack_size += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3676](https://leetcode.cn/problems/count-bowl-subarrays/description/) · [LeetCode #3676](https://leetcode.com/problems/count-bowl-subarrays/description/)。
