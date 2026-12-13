# [80. 删除有序数组中的重复项 II (Remove Duplicates from Sorted Array II)](https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/) | 源码：[JavaScript](./80%20Remove%20Duplicates%20from%20Sorted%20Array%20II.js) · [Go](./80%20Remove%20Duplicates%20from%20Sorted%20Array%20II.go) · [Rust](./80%20Remove%20Duplicates%20from%20Sorted%20Array%20II.rs)

## 题目描述

<p>给定一个按&nbsp;<strong>非递减顺序&nbsp;</strong>排列的整数数组 <code>nums</code>，请你&nbsp;<a href="http://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank"><strong>原地</strong></a>&nbsp;删除部分重复元素，使得每个不同的元素&nbsp;<strong>最多出现两次</strong>。元素的&nbsp;<strong>相对顺序&nbsp;</strong>应保持&nbsp;<strong>不变</strong>。</p>

<p>由于在某些语言中无法改变数组的长度，因此必须将结果放在数组 <code>nums</code> 的<strong>前半部分</strong>。更准确地说，如果删除重复元素后有 <code>k</code> 个元素，那么 <code>nums</code> 的前 <code>k</code> 个元素应该保存最终结果。前 <code>k</code> 个元素之后的内容无关紧要。</p>

<p>将最终结果放入 <code>nums</code> 的前 <code>k</code> 个位置后，返回 <code>k</code>。</p>

<p><strong>不要&nbsp;</strong>为另一个数组分配额外空间。你必须使用 O(1) 的额外内存，<strong>通过&nbsp;<a href="http://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank">原地</a>&nbsp;修改输入数组&nbsp;</strong>来完成此操作。</p>

<p><strong>自定义判题：</strong></p>

<p>判题程序将使用以下代码测试你的解答：</p>

<pre>
int[] nums = [...]; // 输入数组
int[] expectedNums = [...]; // 长度正确的预期答案

int k = removeDuplicates(nums); // 调用你的实现

assert k == expectedNums.length;
for (int i = 0; i &lt; k; i++) {
    assert nums[i] == expectedNums[i];
}
</pre>

<p>如果所有断言都通过，那么你的解答将被&nbsp;<strong>接受</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,2,2,3]
<strong>输出：</strong>5, nums = [1,1,2,2,3,_]
<strong>解释：</strong>你的函数应该返回 k = 5，并且 nums 的前五个元素分别为 1、1、2、2 和 3。
返回的 k 之后的元素是什么并不重要（因此用下划线表示）。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,1,1,1,1,2,3,3]
<strong>输出：</strong>7, nums = [0,0,1,1,2,3,3,_,_]
<strong>解释：</strong>你的函数应该返回 k = 7，并且 nums 的前七个元素分别为 0、0、1、1、2、3 和 3。
返回的 k 之后的元素是什么并不重要（因此用下划线表示）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code> 已按&nbsp;<strong>非递减&nbsp;</strong>顺序排列。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 另开数组、每个值最多抄写两次可以完成，但题目要求原地修改且额外空间为 $O(1)$。 $n \le 3 \times 10^4$，应当一趟完成。
>
> 由于数组有序，相同值必然相邻。问题 26 保留一次，本题保留至多两次。用 $k$ 表示已保留前缀的长度：当前值 $x$ 可以写入，当且仅当已保留不足两个，或它与倒数第二个保留值不同——否则即为第三次出现。写入 $\textit{nums}[k]$ 后令 $k$ 加一，扫完返回 $k$。

我们用一个变量 $k$ 记录当前已经处理好的数组的长度，初始时 $k=0$，表示空数组。

然后我们从左到右遍历数组，对于遍历到的每个元素 $x$，如果 $k \lt 2$ 或者 $x \neq \textit{nums}[k-2]$，我们就将 $x$ 放到 $\textit{nums}[k]$ 的位置，然后 $k$ 自增 $1$。否则， $x$ 与 $\textit{nums}[k-2]$ 相同，我们直接跳过这个元素。继续遍历，直到遍历完整个数组。

这样，当遍历结束时， $\textit{nums}$ 中前 $k$ 个元素就是我们要求的答案，且 $k$ 就是答案的长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

补充：

原问题要求最多相同的数字最多出现 $2$ 次，我们可以扩展至相同的数字最多保留 $k$ 个。

- 由于相同的数字最多保留 $k$ 个，那么原数组的前 $k$ 个元素我们可以直接保留；
- 对于后面的数字，能够保留的前提是：当前数字 $x$ 与前面已保留的数字的倒数第 $k$ 个元素比较，不同则保留，相同则跳过。

相似题目：

- [26. 删除有序数组中的重复项](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0026.Remove%20Duplicates%20from%20Sorted%20Array/README.md)

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Copy into a new array, at most two of each value: correct, but the problem wants in-place $O(1)$ extra space. $n \le 3\times 10^4$, so one pass.
>
> Sorted runs are contiguous; problem 26 keeps one copy, here we keep two. Let $k$ be the length of the kept prefix: $x$ may be written iff fewer than two are kept, or it differs from the second-to-last kept value — otherwise it would be a third copy. Write at $\textit{nums}[k]$, bump $k$, return $k$.

We use a variable $k$ to record the current length of the array that has been processed. Initially, $k=0$, representing an empty array.

Then we traverse the array from left to right. For each element $x$ we traverse, if $k < 2$ or $x \neq \textit{nums}[k-2]$, we put $x$ in the position of $\textit{nums}[k]$, and then increment $k$ by $1$. Otherwise, $x$ is the same as $\textit{nums}[k-2]$, we directly skip this element. Continue to traverse until the entire array is traversed.

In this way, when the traversal ends, the first $k$ elements in $\textit{nums}$ are the answer we want, and $k$ is the length of the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Supplement:

The original problem requires that the same number appears at most $2$ times. We can extend it to keep at most $k$ identical numbers.

- Since the same number can be kept at most $k$ times, we can directly keep the first $k$ elements of the original array;
- For the later numbers, the premise of being able to keep them is: the current number $x$ compares with the $k$th element from the end of the previously kept numbers. If they are different, keep it, otherwise skip it.

Similar problems:

- [26. Remove Duplicates from Sorted Array](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0026.Remove%20Duplicates%20from%20Sorted%20Array/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums"]) --> A["初始化写入指针 k = 0"]
    A --> B{"遍历每个元素 num"}
    B -->|"遍历结束"| Z(["返回保留长度 k"])
    B -->|"存在"| C{"k 小于 2 或 nums[k-2] ≠ num?"}
    C -->|"是"| D["写入 nums[k] = num 且 k++"]
    C -->|"否"| E["跳过第 3 次及以上重复元素"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[80 Remove Duplicates from Sorted Array II.js](./80%20Remove%20Duplicates%20from%20Sorted%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let k = 0;
  for (const num of nums) if (k < 2 || nums[k - 2] !== num) nums[k++] = num;
  return k;
};
```

### Go

> 源码：[80 Remove Duplicates from Sorted Array II.go](./80%20Remove%20Duplicates%20from%20Sorted%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/

func removeDuplicates(nums []int) int {
	k := 0
	for _, x := range nums {
		if k < 2 || x != nums[k-2] {
			nums[k] = x
			k++
		}
	}
	return k
}
```

### Rust

> 源码：[80 Remove Duplicates from Sorted Array II.rs](./80%20Remove%20Duplicates%20from%20Sorted%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/

impl Solution {
    pub fn remove_duplicates(nums: &mut Vec<i32>) -> i32 {
        let mut k = 0;
        for i in 0..nums.len() {
            if k < 2 || nums[i] != nums[k - 2] {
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
- 题目来源：[力扣中文 #80](https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/description/) · [LeetCode #80](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/)。
