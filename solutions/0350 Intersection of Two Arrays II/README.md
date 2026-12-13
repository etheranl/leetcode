# [350. 两个数组的交集 II (Intersection of Two Arrays II)](https://leetcode.cn/problems/intersection-of-two-arrays-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/intersection-of-two-arrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/intersection-of-two-arrays-ii/description/) | 源码：[JavaScript](./350%20Intersection%20of%20Two%20Arrays%20II.js) · [Go](./350%20Intersection%20of%20Two%20Arrays%20II.go) · [Rust](./350%20Intersection%20of%20Two%20Arrays%20II.rs)

## 题目描述

<p>给你两个整数数组&nbsp;<code>nums1</code> 和 <code>nums2</code> ，请你以数组形式返回两数组的交集。返回结果中每个元素出现的次数，应与元素在两个数组中都出现的次数一致（如果出现次数不一致，则考虑取较小值）。可以不考虑输出结果的顺序。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,2,1], nums2 = [2,2]
<strong>输出：</strong>[2,2]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>nums1 = [4,9,5], nums2 = [9,4,9,8,4]
<strong>输出：</strong>[4,9]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong><strong>进阶</strong>：</strong></p>

<ul>
	<li>如果给定的数组已经排好序呢？你将如何优化你的算法？</li>
	<li>如果&nbsp;<code>nums1</code><em>&nbsp;</em>的大小比&nbsp;<code>nums2</code> 小，哪种方法更优？</li>
	<li>如果&nbsp;<code>nums2</code><em>&nbsp;</em>的元素存储在磁盘上，内存是有限的，并且你不能一次加载所有的元素到内存中，你该怎么办？</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 交集须保留出现次数，取两边的较小频次。相对 349，不能去重到一次。
>
> 统计 $\textit{nums1}$ 的频次，扫 $\textit{nums2}$：尚有余额则写入答案并减一。输出长度等于各值 $\min$ 次数之和。

我们可以用一个哈希表 $\textit{cnt}$ 统计数组 $\textit{nums1}$ 中每个元素出现的次数，然后遍历数组 $\textit{nums2}$，如果元素 $x$ 在 $\textit{cnt}$ 中，并且 $x$ 的出现次数大于 $0$，那么将 $x$ 加入答案，然后将 $x$ 的出现次数减一。

遍历结束后，返回答案数组即可。

时间复杂度 $O(m + n)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The intersection must keep multiplicities, the min of the two counts. Unlike 349, we cannot unique the values.
>
> Count $\textit{nums1}$, then scan $\textit{nums2}$: while a remainder exists, emit it and decrement. The length is the sum of those minima.

We can use a hash table $\textit{cnt}$ to count the occurrences of each element in the array $\textit{nums1}$. Then, we iterate through the array $\textit{nums2}$. If an element $x$ is in $\textit{cnt}$ and the occurrence of $x$ is greater than $0$, we add $x$ to the answer and then decrement the occurrence of $x$ by one.

After the iteration is finished, we return the answer array.

The time complexity is $O(m + n)$, and the space complexity is $O(m)$, where $m$ and $n$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["用哈希表 cnt 统计 nums1 各元素频次"]
    A --> B["遍历 nums2 每个元素 num"]
    B --> C{"cnt[num] 大于 0?"}
    C -->|"是"| D["将 num 加入结果数组并令 cnt[num]--"]
    C -->|"否"| E["跳过继续扫描"]
    D --> B
    E --> B
    B -->|"结束"| Z(["返回交集数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[350 Intersection of Two Arrays II.js](./350%20Intersection%20of%20Two%20Arrays%20II.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/intersection-of-two-arrays-ii/description/
*/

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function (nums1, nums2) {
  let map1 = {},
    map2 = {},
    result = [];
  nums1.forEach((num) => {
    if (map1[num] === undefined) {
      map1[num] = 1
    } else {
      map1[num]++
    }
  })
  nums2.forEach((num) => {
    if (map2[num] === undefined) {
      map2[num] = 1
    } else {
      map2[num]++
    }
  })
  Object.keys(map1).forEach((item, index) => {
    while (map1[item] && map2[item]) {
      result.push(+item)
      map1[item]--
      map2[item]--
    }
  })
  return result
};

console.log(intersect([1, 3, 4], [3, 4]));
```

### Go

> 源码：[350 Intersection of Two Arrays II.go](./350%20Intersection%20of%20Two%20Arrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/intersection-of-two-arrays-ii/description/

func intersect(nums1 []int, nums2 []int) (ans []int) {
	cnt := map[int]int{}
	for _, x := range nums1 {
		cnt[x]++
	}
	for _, x := range nums2 {
		if cnt[x] > 0 {
			ans = append(ans, x)
			cnt[x]--
		}
	}
	return
}
```

### Rust

> 源码：[350 Intersection of Two Arrays II.rs](./350%20Intersection%20of%20Two%20Arrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/intersection-of-two-arrays-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn intersect(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let mut cnt = HashMap::new();
        for &x in &nums1 {
            *cnt.entry(x).or_insert(0) += 1;
        }
        let mut ans = Vec::new();
        for &x in &nums2 {
            if let Some(count) = cnt.get_mut(&x) {
                if *count > 0 {
                    ans.push(x);
                    *count -= 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #350](https://leetcode.cn/problems/intersection-of-two-arrays-ii/description/) · [LeetCode #350](https://leetcode.com/problems/intersection-of-two-arrays-ii/description/)。
