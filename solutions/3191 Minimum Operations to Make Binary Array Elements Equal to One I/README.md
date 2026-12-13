# [3191. 使二进制数组全部等于 1 的最少操作次数 I (Minimum Operations to Make Binary Array Elements Equal to One I)](https://leetcode.cn/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`队列`、`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/) | 源码：[JavaScript](./3191%20Minimum%20Operations%20to%20Make%20Binary%20Array%20Elements%20Equal%20to%20One%20I.js) · [Go](./3191%20Minimum%20Operations%20to%20Make%20Binary%20Array%20Elements%20Equal%20to%20One%20I.go) · [Rust](./3191%20Minimum%20Operations%20to%20Make%20Binary%20Array%20Elements%20Equal%20to%20One%20I.rs)

## 题目描述

<p>给你一个二进制数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你可以对数组执行以下操作 <strong>任意</strong>&nbsp;次（也可以 0 次）：</p>

<ul>
	<li>选择数组中 <strong>任意连续</strong>&nbsp;3 个元素，并将它们 <strong>全部反转</strong>&nbsp;。</li>
</ul>

<p><strong>反转</strong>&nbsp;一个元素指的是将它的值从 0 变 1 ，或者从 1 变 0 。</p>

<p>请你返回将 <code>nums</code>&nbsp;中所有元素变为 1 的 <strong>最少</strong>&nbsp;操作次数。如果无法全部变成 1 ，返回 -1 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [0,1,1,1,0,0]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong><br />
我们可以执行以下操作：</p>

<ul>
	<li>选择下标为 0 ，1 和 2 的元素并反转，得到&nbsp;<code>nums = [<u><strong>1</strong></u>,<u><strong>0</strong></u>,<u><strong>0</strong></u>,1,0,0]</code>&nbsp;。</li>
	<li>选择下标为 1 ，2 和 3 的元素并反转，得到&nbsp;<code>nums = [1,<u><strong>1</strong></u>,<u><strong>1</strong></u>,<strong><u>0</u></strong>,0,0]</code>&nbsp;。</li>
	<li>选择下标为 3 ，4 和 5 的元素并反转，得到&nbsp;<code>nums = [1,1,1,<strong><u>1</u></strong>,<u><strong>1</strong></u>,<u><strong>1</strong></u>]</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [0,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong><br />
无法将所有元素都变为 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：顺序遍历 + 模拟

> **思考**
>
> 每次翻转长度为 $3$ 的窗口。从左遇到 $0$ 若不立刻翻，左侧这个 $0$ 再无机会被更靠右的窗口覆盖。
>
> 贪心在每个 $0$ 处翻转 $i,i+1,i+2$；若 $i+2$ 越界则不可能。
>
> 顺序扫描，遇 $0$ 则异或后两位并计数。扫完若曾越界返回 $-1$，否则返回次数。

我们注意到，数组中的第一个为 $0$ 的位置，一定需要进行一次反转操作，否则无法将其变为 $1$。因此，我们可以顺序遍历数组，每次遇到 $0$，就将其后两个元素进行反转操作，累计一次操作次数。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sequential Traversal + Simulation

> **Thinking**
>
> Each operation flips a window of length $3$. A $0$ that is not flipped immediately can never be covered by a later window.
>
> Flip at every remaining $0$ on indices $i,i+1,i+2$; if $i+2$ is past the end the instance is impossible.
>
> Scan left to right, XOR the next two entries, and count. Return $-1$ on overflow, otherwise the count.

We notice that the first position in the array that is $0$ must undergo a flip operation, otherwise, it cannot be turned into $1$. Therefore, we can sequentially traverse the array, and each time we encounter $0$, we flip the next two elements and accumulate one operation count.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums"]) --> A["从左到右扫描下标 i = 0..n-1"]
    A --> B{"nums[i] = 0?"}
    B -->|"是"| C{"i + 2 ≥ n?"}
    C -->|"是"| D(["无法翻转越界, 返回 -1"])
    C -->|"否"| E["翻转 i+1 与 i+2 位并令 ans += 1"]
    B -->|"否"| A
    E --> A
    A --> Z(["扫描完成返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3191 Minimum Operations to Make Binary Array Elements Equal to One I.js](./3191%20Minimum%20Operations%20to%20Make%20Binary%20Array%20Elements%20Equal%20to%20One%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (nums[i] === 0) {
            if (i + 2 >= n) {
                return -1;
            }
            nums[i + 1] ^= 1;
            nums[i + 2] ^= 1;
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3191 Minimum Operations to Make Binary Array Elements Equal to One I.go](./3191%20Minimum%20Operations%20to%20Make%20Binary%20Array%20Elements%20Equal%20to%20One%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/

func minOperations(nums []int) (ans int) {
	for i, x := range nums {
		if x == 0 {
			if i+2 >= len(nums) {
				return -1
			}
			nums[i+1] ^= 1
			nums[i+2] ^= 1
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3191 Minimum Operations to Make Binary Array Elements Equal to One I.rs](./3191%20Minimum%20Operations%20to%20Make%20Binary%20Array%20Elements%20Equal%20to%20One%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut mask = 0_u32;
        let mut result = 0;

        for num in nums {
            let needs_operation = num.cast_unsigned() == (mask & 1);

            mask >>= 1;

            if needs_operation {
                mask ^= 3;
                result += 1;
            }
        }

        if mask == 0 { result } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3191](https://leetcode.cn/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/) · [LeetCode #3191](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/)。
