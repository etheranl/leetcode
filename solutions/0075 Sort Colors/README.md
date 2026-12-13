# [75. 颜色分类 (Sort Colors)](https://leetcode.cn/problems/sort-colors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`冒泡排序`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-colors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-colors/description/) | 源码：[JavaScript](./75%20Sort%20Colors.js) · [Go](./75%20Sort%20Colors.go) · [Rust](./75%20Sort%20Colors.rs)

## 题目描述

<p>给定一个包含红色、白色和蓝色、共&nbsp;<code>n</code><em> </em>个元素的数组<meta charset="UTF-8" />&nbsp;<code>nums</code>&nbsp;，<strong><a href="https://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank">原地</a>&nbsp;</strong>对它们进行排序，使得相同颜色的元素相邻，并按照红色、白色、蓝色顺序排列。</p>

<p>我们使用整数 0、&nbsp;1 和 2 分别表示红色、白色和蓝色。</p>

<ul>
</ul>

<p>必须在不使用库内置的 sort 函数的情况下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,0,2,1,1,0]</span></p>

<p><span class="example-io"><b>输出：</b>[0,0,1,1,2,2]</span></p>

<p><strong>解释：</strong></p>

<p>该数组包含两个 0、两个 1 和两个 2。将它们原地排序后，所有 0 排在最前面，接着是所有 1，最后是所有 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,0,1]</span></p>

<p><span class="example-io"><b>输出：</b>[0,1,2]</span></p>

<p><strong>解释：</strong></p>

<p>数组中有且仅有一个 0、一个 1 和一个 2，按 0、1、2 的顺序原地排列。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 300</code></li>
	<li><code>nums[i]</code> 为 0、1 或 2</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你能想出一个仅使用常数空间的一趟扫描算法吗？</li>
</ul>

## 解题思路（中文）

### 方法一：三指针

> **思考**
>
> 统计 $0$、 $1$、 $2$ 的个数再覆写需要两趟扫描；直接排序也能得到结果， $n \le 300$ 时间足够。题目不允许使用库函数排序，进阶还要求一趟扫描且仅用常数额外空间。
>
> 数组中只有三个取值，需要划分成「全 $0$ / 全 $1$ / 全 $2$」三段。为此用 $i$、 $j$ 分别框住已经归位的 $0$ 与 $2$， $k$ 扫描未知区间。与 $2$ 交换时，换回来的元素尚未考察，因此 $k$ 不能前进；与 $0$ 交换时，换回来的元素来自已扫描区间，因此 $k$ 可以同步右移。一遍结束后三段自然有序。

我们定义三个指针 $i$, $j$ 和 $k$，其中指针 $i$ 用于指向数组中元素值为 $0$ 的最右边界，指针 $j$ 用于指向数组中元素值为 $2$ 的最左边界，初始时 $i=-1$, $j=n$。指针 $k$ 用于指向当前遍历的元素，初始时 $k=0$。

当 $k \lt j$ 时，我们执行如下操作：

- 若 $\textit{nums}[k]=0$，则将其与 $\textit{nums}[i+1]$ 交换，然后 $i$ 和 $k$ 都加 $1$；
- 若 $\textit{nums}[k]=2$，则将其与 $\textit{nums}[j-1]$ 交换，然后 $j$ 减 $1$；
- 若 $\textit{nums}[k]=1$，则 $k$ 加 $1$。

遍历结束后，数组中的元素就被分成了 $[0,i]$, $[i+1,j-1]$ 和 $[j,n-1]$ 三个部分。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。只需要遍历一遍数组即可。

## Solution Explanation (English)

### Solution 1: Three Pointers

> **Thinking**
>
> Count $0,1,2$ then overwrite: two passes. Sorting would also work for $n \le 300$. The problem forbids library sort, and the follow-up wants one scan and $O(1)$ space.
>
> Three values only need a partition into all $0$s, all $1$s, and all $2$s. Let $i$ and $j$ bound the $0$s and $2$s already placed, and let $k$ scan the unknown middle. A swap toward $2$ brings an unseen value, so $k$ stays; a swap toward $0$ brings a value from the scanned range, so $k$ advances too. One pass finishes the three segments.

We define three pointers $i$, $j$, and $k$. Pointer $i$ is used to point to the rightmost boundary of the elements with a value of $0$ in the array, and pointer $j$ is used to point to the leftmost boundary of the elements with a value of $2$ in the array. Initially, $i=-1$, $j=n$. Pointer $k$ is used to point to the current element being traversed, initially $k=0$.

When $k < j$, we perform the following operations:

- If $\textit{nums}[k] = 0$, then swap it with $\textit{nums}[i+1]$, then increment both $i$ and $k$ by $1$;
- If $\textit{nums}[k] = 2$, then swap it with $\textit{nums}[j-1]$, then decrement $j$ by $1$;
- If $\textit{nums}[k] = 1$, then increment $k$ by $1$.

After the traversal, the elements in the array are divided into three parts: $[0,i]$, $[i+1,j-1]$ and $[j,n-1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array. Only one traversal of the array is needed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 left = -1, right = n, i = 0"]
    A --> B{"i 小于 right?"}
    B -->|"否"| Z(["原地排序完成"])
    B -->|"是"| C{"检查 nums[i] 取值"}
    C -->|"等于 0"| D["交换 nums[i] 与 nums[++left] 且 i++"]
    C -->|"等于 1"| E["保持不变且 i++"]
    C -->|"等于 2"| F["交换 nums[i] 与 nums[--right]"]
    D --> B
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[75 Sort Colors.js](./75%20Sort%20Colors.js)

```javascript
/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function (nums) {
    let left = -1;
    let right = nums.length;
    let i = 0;
    while (i < right) {
        switch (nums[i]) {
            case 0:
                swap(nums, i++, ++left)
                break;
            case 1:
                i++;
                break;
            default:
                swap(nums, i, --right)
                break;
        }
    }
};

function swap(arr, p1, p2) {
    let temp = arr[p1];
    arr[p1] = arr[p2];
    arr[p2] = temp;
}
```

### Go

> 源码：[75 Sort Colors.go](./75%20Sort%20Colors.go)

```go
// @desc see:https://leetcode.com/problems/sort-colors/description/

func sortColors(nums []int) {
	i, j, k := -1, len(nums), 0
	for k < j {
		if nums[k] == 0 {
			i++
			nums[i], nums[k] = nums[k], nums[i]
			k++
		} else if nums[k] == 2 {
			j--
			nums[j], nums[k] = nums[k], nums[j]
		} else {
			k++
		}
	}
}
```

### Rust

> 源码：[75 Sort Colors.rs](./75%20Sort%20Colors.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-colors/description/

impl Solution {
    pub fn sort_colors(nums: &mut Vec<i32>) {
        let mut i = -1;
        let mut j = nums.len();
        let mut k = 0;
        while k < j {
            if nums[k] == 0 {
                i += 1;
                nums.swap(i as usize, k as usize);
                k += 1;
            } else if nums[k] == 2 {
                j -= 1;
                nums.swap(j, k);
            } else {
                k += 1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #75](https://leetcode.cn/problems/sort-colors/description/) · [LeetCode #75](https://leetcode.com/problems/sort-colors/description/)。
