# [26. 删除有序数组中的重复项 (Remove Duplicates from Sorted Array)](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/) | 源码：[JavaScript](./26%20Remove%20Duplicates%20from%20Sorted%20Array.js) · [Go](./26%20Remove%20Duplicates%20from%20Sorted%20Array.go) · [Rust](./26%20Remove%20Duplicates%20from%20Sorted%20Array.rs)

## 题目描述

<p>给你一个 <strong>非严格递增排列</strong> 的数组 <code>nums</code> ，请你<strong><a href="http://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank"> 原地</a></strong> 删除重复出现的元素，使每个元素 <strong>只出现一次</strong> ，返回删除后数组的新长度。元素的 <strong>相对顺序</strong> 应该保持 <strong>一致</strong> 。然后返回 <code>nums</code> 中唯一元素的个数。</p>

<p>考虑 <code>nums</code> 的唯一元素的数量为 <code>k</code>。去重后，返回唯一元素的数量 <code>k</code>。</p>

<p><code>nums</code> 的前 <code>k</code> 个元素应包含 <strong>排序后</strong> 的唯一数字。下标&nbsp;<code>k - 1</code> 之后的剩余元素可以忽略。</p>

<p><strong>判题标准:</strong></p>

<p>系统会用下面的代码来测试你的题解:</p>

<pre>
int[] nums = [...]; // 输入数组
int[] expectedNums = [...]; // 长度正确的期望答案

int k = removeDuplicates(nums); // 调用

assert k == expectedNums.length;
for (int i = 0; i &lt; k; i++) {
    assert nums[i] == expectedNums[i];
}</pre>

<p>如果所有断言都通过，那么您的题解将被 <strong>通过</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2]
<strong>输出：</strong>2, nums = [1,2,_]
<strong>解释：</strong>函数应该返回新的长度 <strong><code>2</code></strong> ，并且原数组 <em>nums </em>的前两个元素被修改为 <strong><code>1</code></strong>, <strong><code>2 </code></strong><code>。</code>不需要考虑数组中超出新长度后面的元素。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,1,1,1,2,2,3,3,4]
<strong>输出：</strong>5, nums = [0,1,2,3,4,_,_,_,_,_]
<strong>解释：</strong>函数应该返回新的长度 <strong><code>5</code></strong> ， 并且原数组 <em>nums </em>的前五个元素被修改为 <strong><code>0</code></strong>, <strong><code>1</code></strong>, <strong><code>2</code></strong>, <strong><code>3</code></strong>, <strong><code>4</code></strong> 。不需要考虑数组中超出新长度后面的元素。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-10<font size="1">0</font>&nbsp;&lt;= nums[i] &lt;= 10<font size="1">0</font></code></li>
	<li><code>nums</code> 已按 <strong>非递减</strong>&nbsp;顺序排列。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 数组已经按非递减排列，重复元素必然相邻。若另开哈希表记录已经出现过的值再写回数组，时间 $O(n)$。在 $n \le 3\times 10^4$ 的数据范围下可以接受，但题目要求原地修改，额外的线性空间并不必要。
>
> 因此判断当前值是否该保留，只需看它是否等于已经写下的最后一个数，而不必全局查表。为此用 $k$ 同时充当写指针与去重后的长度：仅当尚未写下任何元素，或当前值与 $\textit{nums}[k-1]$ 不同时，才覆盖到位置 $k$。一遍扫描，额外空间 $O(1)$。

我们用一个变量 $k$ 记录当前已经处理好的数组的长度，初始时 $k=0$，表示空数组。

然后我们从左到右遍历数组，对于遍历到的每个元素 $x$，如果 $k=0$ 或者 $x \neq \textit{nums}[k-1]$，我们就将 $x$ 放到 $\textit{nums}[k]$ 的位置，然后 $k$ 自增 $1$。否则， $x$ 与 $\textit{nums}[k-1]$ 相同，我们直接跳过这个元素。继续遍历，直到遍历完整个数组。

这样，当遍历结束时， $\textit{nums}$ 中前 $k$ 个元素就是我们要求的答案，且 $k$ 就是答案的长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

补充：

原问题要求最多相同的数字最多出现 $1$ 次，我们可以扩展至相同的数字最多保留 $k$ 个。

- 由于相同的数字最多保留 $k$ 个，那么原数组的前 $k$ 个元素我们可以直接保留；
- 对于后面的数字，能够保留的前提是：当前数字 $x$ 与前面已保留的数字的倒数第 $k$ 个元素比较，不同则保留，相同则跳过。

相似题目：

- [80. 删除有序数组中的重复项 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0080.Remove%20Duplicates%20from%20Sorted%20Array%20II/README.md)

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The first idea is a hash set of seen values, then write them back. $n \le 3\times 10^4$ would pass, but the problem wants an in-place rewrite, so the extra table is wasteful.
>
> The bottleneck is the "have we seen this" query. The array is non-decreasing, so equals sit next to each other and a global lookup is unnecessary.
>
> Compare $x$ with the last value already written. If it differs (or nothing has been written yet), write it at index $k$; otherwise skip.
>
> $k$ is both the write pointer and the unique length. One pass, $O(1)$ extra space.

We use a variable $k$ to record the current length of the processed array. Initially, $k=0$ represents an empty array.

Then we traverse the array from left to right. For each element $x$ we encounter, if $k=0$ or $x \neq \textit{nums}[k-1]$, we place $x$ in the position of $\textit{nums}[k]$, and then increment $k$ by $1$. Otherwise, $x$ is the same as $\textit{nums}[k-1]$, so we skip this element. Continue to traverse until the entire array is traversed.

In this way, when the traversal ends, the first $k$ elements in $\textit{nums}$ are the answer we are looking for, and $k$ is the length of the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Supplement:

The original problem requires that the same number appear at most once. We can extend it to keep at most $k$ identical numbers.

- Since the same number can be kept at most $k$ times, we can directly keep the first $k$ elements of the original array;
- For the following numbers, the premise of being able to keep them is: the current number $x$ is compared with the last $k$th element of the previously retained numbers. If they are different, keep them, otherwise skip them.

Similar problems:

- [80. Remove Duplicates from Sorted Array II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0080.Remove%20Duplicates%20from%20Sorted%20Array%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums"]) --> A["初始化慢写指针 k = 0"]
    A --> B["遍历元素 x = nums[i]"]
    B --> C{"k = 0 或 x ≠ nums[k-1]?"}
    C -->|"是"| D["覆盖写入 nums[k] = x, k++"]
    C -->|"否"| E["跳过重复元素"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回去重后长度 k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[26 Remove Duplicates from Sorted Array.js](./26%20Remove%20Duplicates%20from%20Sorted%20Array.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let map = {},
    count = 0;
  nums.forEach((item, index) => {
    if (map[item] === undefined) {
      map[item] = true
      nums[count] = item;
      count++
    }
  })
  return count
}

console.log(removeDuplicates([1,1,3,1]))
```

### Go

> 源码：[26 Remove Duplicates from Sorted Array.go](./26%20Remove%20Duplicates%20from%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/

func removeDuplicates(nums []int) int {
	k := 0
	for _, x := range nums {
		if k == 0 || x != nums[k-1] {
			nums[k] = x
			k++
		}
	}
	return k
}
```

### Rust

> 源码：[26 Remove Duplicates from Sorted Array.rs](./26%20Remove%20Duplicates%20from%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/

impl Solution {
    pub fn remove_duplicates(nums: &mut Vec<i32>) -> i32 {
        let mut k = 0;
        for i in 0..nums.len() {
            if k == 0 || nums[i] != nums[k - 1] {
                nums[k] = nums[i];
                k += 1;
            }
        }
        k as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #26](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/description/) · [LeetCode #26](https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/)。
