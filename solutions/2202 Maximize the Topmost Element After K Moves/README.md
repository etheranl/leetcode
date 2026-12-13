# [2202. K 次操作后最大化顶端元素 (Maximize the Topmost Element After K Moves)](https://leetcode.cn/problems/maximize-the-topmost-element-after-k-moves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-topmost-element-after-k-moves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/) | 源码：[JavaScript](./2202%20Maximize%20the%20Topmost%20Element%20After%20K%20Moves.js) · [Go](./2202%20Maximize%20the%20Topmost%20Element%20After%20K%20Moves.go) · [Rust](./2202%20Maximize%20the%20Topmost%20Element%20After%20K%20Moves.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，它表示一个 <strong>堆</strong> ，其中 <code>nums[0]</code>&nbsp;是堆顶的元素。</p>

<p>每一次操作中，你可以执行以下操作 <strong>之一</strong>&nbsp;：</p>

<ul>
	<li>如果堆非空，那么 <strong>删除</strong>&nbsp;堆顶端的元素。</li>
	<li>如果存在 1 个或者多个被删除的元素，你可以从它们中选择任何一个，<b>添加</b>&nbsp;回堆顶，这个元素成为新的堆顶元素。</li>
</ul>

<p>同时给你一个整数&nbsp;<code>k</code>&nbsp;，它表示你总共需要执行操作的次数。</p>

<p>请你返回 <strong>恰好</strong>&nbsp;执行 <code>k</code>&nbsp;次操作以后，堆顶元素的 <strong>最大值</strong>&nbsp;。如果执行完 <code>k</code>&nbsp;次操作以后，堆一定为空，请你返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [5,2,2,4,0,6], k = 4
<b>输出：</b>5
<strong>解释：</strong>
4 次操作后，堆顶元素为 5 的方法之一为：
- 第 1 次操作：删除堆顶元素 5 ，堆变为 [2,2,4,0,6] 。
- 第 2 次操作：删除堆顶元素 2 ，堆变为 [2,4,0,6] 。
- 第 3 次操作：删除堆顶元素 2 ，堆变为 [4,0,6] 。
- 第 4 次操作：将 5 添加回堆顶，堆变为 [5,4,0,6] 。
注意，这不是最后堆顶元素为 5 的唯一方式。但可以证明，4 次操作以后 5 是能得到的最大堆顶元素。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2], k = 1
<b>输出：</b>-1
<b>解释：</b>
第 1 次操作中，我们唯一的选择是将堆顶元素弹出堆。
由于 1 次操作后无法得到一个非空的堆，所以我们返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i], k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次操作只能弹出栈顶或把先前弹出的某一元素放回顶部， $k$ 可达 $10^9$，按步模拟不可行。需要把「恰好 $k$ 次操作后的栈顶」收成几种可比较的情况。
>
> $k = 0$ 时栈顶即为 $\textit{nums}[0]$。若数组只有一个元素，奇数次操作会把唯一元素弹出且无法放回，答案为 $-1$；偶数次则仍是该元素。
>
> 长度至少为 $2$ 时，前 $k-1$ 次弹出腾出的数都可以在第 $k$ 次放回成为栈顶，故候选为 $\textit{nums}[0..k-2]$ 的最大值；若 $k < n$，也可以第 $k$ 次继续弹出，使 $\textit{nums}[k]$ 暴露为栈顶。二者取较大值即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each move pops the top or pushes back a previously popped value. $k$ can be $10^9$, so simulating step by step is impossible. The top after exactly $k$ moves falls into a few comparable cases.
>
> If $k = 0$, the top is $\textit{nums}[0]$. A singleton array yields $-1$ after an odd number of moves (the only value is gone) and itself after an even number.
>
> When $n \ge 2$, any of the first $k-1$ popped values can be pushed back on the last move, so one candidate is $\max(\textit{nums}[0..k-2])$. If $k < n$, the $k$-th pop can also expose $\textit{nums}[k]$. Take the larger of the two.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与操作次数 k"]) --> A{"n = 1 且 k 为奇数?"}
    A -->|"是"| B(["返回 -1"])
    A -->|"否"| C{"k = 0 或 k = 1?"}
    C -->|"是"| D(["直接返回 nums[0] 或 nums[1]"])
    C -->|"否"| E["求前 min(k - 1, n) 个元素的最大值 result"]
    E --> F{"k 小于 n?"}
    F -->|"是"| G["result = max(result, nums[k])"]
    F -->|"否"| Z(["返回 result"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2202 Maximize the Topmost Element After K Moves.js](./2202%20Maximize%20the%20Topmost%20Element%20After%20K%20Moves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumTop = function(nums, k) {
  const n = nums.length;

  if (n === 1 && k % 2 === 1) return -1;
  if (k === 0) return nums[0];
  if (k === 1) return n > 1 ? nums[1] : -1;

  let result = 0;
  for (let i = 0; i < Math.min(k - 1, n); i++) {
    result = Math.max(result, nums[i]);
  }

  if (k < n) {
    result = Math.max(result, nums[k]);
  }

  return result;
};
```

### Go

> 源码：[2202 Maximize the Topmost Element After K Moves.go](./2202%20Maximize%20the%20Topmost%20Element%20After%20K%20Moves.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/

func maximumTop(nums []int, k int) int {
	if k == 0 {
		return nums[0]
	}
	n := len(nums)
	if n == 1 {
		if k%2 == 1 {
			return -1
		}
		return nums[0]
	}
	ans := -1
	for i := 0; i < min(k-1, n); i++ {
		ans = max(ans, nums[i])
	}
	if k < n {
		ans = max(ans, nums[k])
	}
	return ans
}
```

### Rust

> 源码：[2202 Maximize the Topmost Element After K Moves.rs](./2202%20Maximize%20the%20Topmost%20Element%20After%20K%20Moves.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/

impl Solution {
    pub fn maximum_top(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;

        if nums.len() < 2 {
            if k.is_multiple_of(2) { nums[0] } else { -1 }
        } else {
            let result = if let Some(&right) = nums.get(k) {
                if k < 2 {
                    return right;
                }

                right
            } else {
                i32::MIN
            };

            nums[..(k - 1).min(nums.len())]
                .iter()
                .fold(result, |max, &x| max.max(x))
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2202](https://leetcode.cn/problems/maximize-the-topmost-element-after-k-moves/description/) · [LeetCode #2202](https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/)。
