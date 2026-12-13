# [1365. 有多少小于当前数字的数字 (How Many Numbers Are Smaller Than the Current Number)](https://leetcode.cn/problems/how-many-numbers-are-smaller-than-the-current-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/how-many-numbers-are-smaller-than-the-current-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/) | 源码：[JavaScript](./1365%20How%20Many%20Numbers%20Are%20Smaller%20Than%20the%20Current%20Number.js) · [Go](./1365%20How%20Many%20Numbers%20Are%20Smaller%20Than%20the%20Current%20Number.go) · [Rust](./1365%20How%20Many%20Numbers%20Are%20Smaller%20Than%20the%20Current%20Number.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>，对于其中每个元素&nbsp;<code>nums[i]</code>，请你统计数组中比它小的所有数字的数目。</p>

<p>换而言之，对于每个&nbsp;<code>nums[i]</code>&nbsp;你必须计算出有效的&nbsp;<code>j</code>&nbsp;的数量，其中 <code>j</code> 满足&nbsp;<code>j != i</code> <strong>且</strong> <code>nums[j] &lt; nums[i]</code>&nbsp;。</p>

<p>以数组形式返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [8,1,2,2,3]
<strong>输出：</strong>[4,0,1,1,3]
<strong>解释：</strong> 
对于 nums[0]=8 存在四个比它小的数字：（1，2，2 和 3）。 
对于 nums[1]=1 不存在比它小的数字。
对于 nums[2]=2 存在一个比它小的数字：（1）。 
对于 nums[3]=2 存在一个比它小的数字：（1）。 
对于 nums[4]=3 存在三个比它小的数字：（1，2 和 2）。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [6,5,4,8]
<strong>输出：</strong>[2,1,0,3]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [7,7,7,7]
<strong>输出：</strong>[0,0,0,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 500</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 对每个 $x$ 统计严格更小的元素个数。双重循环在 $n \le 500$ 可过，但排序后 $x$ 的名次就是答案。复制一份升序数组，再对每个 $x$ 二分第一个不小于它的位置，该下标即更小元素个数。

我们可以将数组 $\textit{nums}$ 复制一份，记为 $\textit{arr}$，然后对 $\textit{arr}$ 进行升序排序。

接下来，对于 $\textit{nums}$ 中的每个元素 $x$，我们可以通过二分查找的方法找到第一个大于等于 $x$ 的元素的下标 $j$，那么 $j$ 就是比 $x$ 小的元素的个数，我们将 $j$ 存入答案数组中即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Count how many values are strictly smaller than each $x$. A double loop works for $n \le 500$, yet after sorting, that count is $x$'s insertion index. Copy and sort, then $\textit{bisect\_left}$ for each $x$ yields the number of smaller elements.

We can make a copy of the array $\textit{nums}$, denoted as $\textit{arr}$, and then sort $\textit{arr}$ in ascending order.

Next, for each element $x$ in $\textit{nums}$, we can use binary search to find the index $j$ of the first element that is greater than or equal to $x$. Then $j$ is the number of elements that are smaller than $x$. We can store $j$ in the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["复制 nums 并升序排序得到 arr"]
    A --> B["遍历 nums 中的每个元素 x"]
    B --> C["在 arr 中二分查找第一个 ≥ x 的下标 j"]
    C --> D["j 即严格小于 x 的元素个数, 存入结果"]
    D --> Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1365 How Many Numbers Are Smaller Than the Current Number.js](./1365%20How%20Many%20Numbers%20Are%20Smaller%20Than%20the%20Current%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function smallerNumbersThanCurrent(nums) {
    const search = (nums, x)=>{
        let l = 0, r = nums.length;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const arr = nums.slice().sort((a, b)=>a - b);
    for(let i = 0; i < nums.length; ++i){
        nums[i] = search(arr, nums[i]);
    }
    return nums;
}
```

### Go

> 源码：[1365 How Many Numbers Are Smaller Than the Current Number.go](./1365%20How%20Many%20Numbers%20Are%20Smaller%20Than%20the%20Current%20Number.go)

```go
// @desc see:https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/

func smallerNumbersThanCurrent(nums []int) (ans []int) {
	arr := make([]int, len(nums))
	copy(arr, nums)
	sort.Ints(arr)
	for i, x := range nums {
		nums[i] = sort.SearchInts(arr, x)
	}
	return nums
}
```

### Rust

> 源码：[1365 How Many Numbers Are Smaller Than the Current Number.rs](./1365%20How%20Many%20Numbers%20Are%20Smaller%20Than%20the%20Current%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/

use std::collections::HashMap;

impl Solution {
    pub fn smaller_numbers_than_current(nums: Vec<i32>) -> Vec<i32> {
        let mut sorted_nums = nums.clone();

        sorted_nums.sort_unstable();

        let mut map = HashMap::new();
        let mut prev = -1;

        for (i, num) in (0..).zip(sorted_nums) {
            if num != prev {
                map.insert(num, i);
                prev = num;
            }
        }

        let mut result = nums;

        for num in &mut result {
            *num = map.get(num).copied().unwrap_or(0);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1365](https://leetcode.cn/problems/how-many-numbers-are-smaller-than-the-current-number/description/) · [LeetCode #1365](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/)。
