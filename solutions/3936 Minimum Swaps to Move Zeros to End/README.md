# [3936. 将 0 移到末尾的最少交换次数 (Minimum Swaps to Move Zeros to End)](https://leetcode.cn/problems/minimum-swaps-to-move-zeros-to-end/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-move-zeros-to-end/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/description/) | 源码：[JavaScript](./3936%20Minimum%20Swaps%20to%20Move%20Zeros%20to%20End.js) · [Go](./3936%20Minimum%20Swaps%20to%20Move%20Zeros%20to%20End.go) · [Rust](./3936%20Minimum%20Swaps%20to%20Move%20Zeros%20to%20End.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。</p>

<p>在一步操作中，你可以选择任意两个 <strong>不同</strong> 的下标 <code>i</code> 和 <code>j</code> 并交换 <code>nums[i]</code> 和 <code>nums[j]</code> 。</p>

<p>返回将所有 0 移动到数组末尾所需的 <strong>最少</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,0,3,12]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>我们执行以下交换操作：</p>

<ul>
	<li>交换 <code>nums[0]</code> 和 <code>nums[3]</code> ，得到 <code>nums = [3, 1, 0, 0, 12]</code> 。</li>
	<li>交换 <code>nums[2]</code> 和 <code>nums[4]</code> ，得到 <code>nums = [3, 1, 12, 0, 0]</code> 。</li>
</ul>

<p>因此，答案是 2 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,0,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>我们执行以下交换操作：</p>

<ul>
	<li>交换 <code>nums[0]</code> 和 <code>nums[3]</code> ，得到 <code>nums = [2, 1, 0, 0]</code> 。</li>
</ul>

<p>因此，答案是 1 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数组已经满足条件。因此，不需要任何交换操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $n\le 100$，模拟每次把一个 $0$ 与右侧某个非零交换可以接受。目标是把全部 $0$ 移到末尾，任意两个 $0$ 或两个非零之间的相对秩序不影响答案。
>
> 一头一尾两指针：左指针找 $0$，右指针找非零，若仍交叉则交换一次并计入答案。每个位置至多被选中一次。
>
> 交换次数等于需要越过的 $0$–非零对数，双指针一次扫描即可统计。

我们用两个指针 $i$ 和 $j$ 分别指向数组的开头和结尾。每次我们将 $i$ 向右移动直到找到一个 0，将 $j$ 向左移动直到找到一个非 0 的数。如果 $i < j$，我们就交换这两个数，并将答案加 1。重复这个过程直到 $i \geq j$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $n\le 100$, so simulating swaps of a zero with a later nonzero is fine. The goal is to send every zero to the suffix; order among zeros or among nonzeros does not matter.
>
> Two pointers from the ends: the left seeks a $0$, the right seeks a nonzero, and a crossing pair is one swap. Each index is chosen at most once.
>
> The swap count is the number of such zero–nonzero pairs, obtained in one scan.

We use two pointers $i$ and $j$ pointing to the beginning and end of the array respectively. Each time, we move $i$ to the right until we find a 0, and move $j$ to the left until we find a non-zero number. If $i < j$, we swap the two elements and increment the answer by 1. We repeat this process until $i \geq j$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化左指针 i=0、右指针 j=n-1 与计数 ans=0"]
    A --> B["i 右移找 0，j 左移找非零元素"]
    B --> C{"是否仍有 i 小于 j?"}
    C -->|"是"| D["交换计数 ans 加 1 并收缩 i++, j--"]
    D --> B
    C -->|"否"| Z(["返回最少交换次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3936 Minimum Swaps to Move Zeros to End.js](./3936%20Minimum%20Swaps%20to%20Move%20Zeros%20to%20End.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumSwaps(nums) {
    let ans = 0;
    const n = nums.length;
    let i = 0;
    let j = n - 1;
    while(i < j){
        while(i < n && nums[i] !== 0){
            ++i;
        }
        while(j > 0 && nums[j] === 0){
            --j;
        }
        if (i >= j) {
            break;
        }
        ++ans;
        ++i;
        --j;
    }
    return ans;
}
```

### Go

> 源码：[3936 Minimum Swaps to Move Zeros to End.go](./3936%20Minimum%20Swaps%20to%20Move%20Zeros%20to%20End.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/description/

func minimumSwaps(nums []int) int {
	ans := 0
	n := len(nums)

	for i, j := 0, n-1; i < j; i, j = i+1, j-1 {
		for i < n && nums[i] != 0 {
			i++
		}

		for j > 0 && nums[j] == 0 {
			j--
		}

		if i >= j {
			break
		}

		ans++
	}

	return ans
}
```

### Rust

> 源码：[3936 Minimum Swaps to Move Zeros to End.rs](./3936%20Minimum%20Swaps%20to%20Move%20Zeros%20to%20End.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/description/

impl Solution {
    pub fn minimum_swaps(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied();
        let mut result = 0;

        while iter.any(|num| num == 0) {
            if iter.rfind(|&num| num != 0).is_some() {
                result += 1;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3936](https://leetcode.cn/problems/minimum-swaps-to-move-zeros-to-end/description/) · [LeetCode #3936](https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/description/)。
