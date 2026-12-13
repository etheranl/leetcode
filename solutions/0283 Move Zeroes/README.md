# [283. 移动零 (Move Zeroes)](https://leetcode.cn/problems/move-zeroes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/move-zeroes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/move-zeroes/description/) | 源码：[JavaScript](./283%20Move%20Zeroes.js) · [Go](./283%20Move%20Zeroes.go) · [Rust](./283%20Move%20Zeroes.rs)

## 题目描述

<p>给定一个数组 <code>nums</code>，编写一个函数将所有 <code>0</code> 移动到数组的末尾，同时保持非零元素的相对顺序。</p>

<p><strong>请注意</strong>&nbsp;，必须在不复制数组的情况下原地对数组进行操作。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = <code>[0,1,0,3,12]</code>
<strong>输出:</strong> <code>[1,3,12,0,0]</code>
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = <code>[0]</code>
<strong>输出:</strong> <code>[0]</code></pre>

<p>&nbsp;</p>

<p><strong>提示</strong>:</p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-2<sup>31</sup>&nbsp;&lt;= nums[i] &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

<p>&nbsp;</p>

<p><b>进阶：</b>你能尽量减少完成的操作次数吗？</p>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 要把 $0$ 移到末尾且保持非零相对次序，可用双指针： $k$ 指向下一个非零应放的位置。
>
> 遇到非零就与 $\textit{nums}[k]$ 交换并右移 $k$，则前 $k$ 位为原相对顺序的非零。

我们用一个指针 $k$ 记录当前待插入的位置，初始时 $k = 0$。

然后我们遍历数组 $\textit{nums}$，每次遇到一个非零数，就将其与 $\textit{nums}[k]$ 交换，同时将 $k$ 的值加 $1$。

这样我们就可以保证 $\textit{nums}$ 的前 $k$ 个元素都是非零的，且它们的相对顺序与原数组一致。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Zeros must go to the end while nonzeros keep their order. Let $k$ be the next slot for a nonzero.
>
> Each nonzero is swapped with $\textit{nums}[k]$ and $k$ advances, so the prefix of length $k$ is the original nonzero sequence.

We use a pointer $k$ to record the current position to insert, initially $k = 0$.

Then we iterate through the array $\textit{nums}$, and each time we encounter a non-zero number, we swap it with $\textit{nums}[k]$ and increment $k$ by 1.

This way, we can ensure that the first $k$ elements of $\textit{nums}$ are non-zero, and their relative order is the same as in the original array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化慢指针 k = 0, 遍历指针 i = 0"]
    A --> B{"i 小于 nums.length?"}
    B -->|"否"| Z(["原地修改完成"])
    B -->|"是"| C{"nums[i] ≠ 0?"}
    C -->|"是"| D["交换 nums[i] 与 nums[k] 并令 k++"]
    C -->|"否"| E["i++ 继续扫描"]
    D --> E
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[283 Move Zeroes.js](./283%20Move%20Zeroes.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/move-zeroes/description/
*/

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
  let zeros = [];
  for (let i = 0; i < nums.length;) {
    if (nums[i] === 0) {
      nums.splice(i, 1)
      zeros.push(0)
      continue
    }
    i++ 
  }
  nums.splice(nums.length, 0, ...zeros)
};


moveZeroes([0, 0, 1])
```

### Go

> 源码：[283 Move Zeroes.go](./283%20Move%20Zeroes.go)

```go
// @desc see:https://leetcode.com/problems/move-zeroes/description/

func moveZeroes(nums []int) {
	k := 0
	for i, x := range nums {
		if x != 0 {
			nums[i], nums[k] = nums[k], nums[i]
			k++
		}
	}
}
```

### Rust

> 源码：[283 Move Zeroes.rs](./283%20Move%20Zeroes.rs)

```rust
// @desc see:https://leetcode.com/problems/move-zeroes/description/

impl Solution {
    pub fn move_zeroes(nums: &mut Vec<i32>) {
        let mut k = 0;
        let n = nums.len();
        for i in 0..n {
            if nums[i] != 0 {
                nums.swap(i, k);
                k += 1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #283](https://leetcode.cn/problems/move-zeroes/description/) · [LeetCode #283](https://leetcode.com/problems/move-zeroes/description/)。
