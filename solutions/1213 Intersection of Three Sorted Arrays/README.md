# [1213. 三个有序数组的交集 (Intersection of Three Sorted Arrays) 🔒](https://leetcode.cn/problems/intersection-of-three-sorted-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/intersection-of-three-sorted-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/intersection-of-three-sorted-arrays/description/) | 源码：[JavaScript](./1213%20Intersection%20of%20Three%20Sorted%20Arrays.js) · [Go](./1213%20Intersection%20of%20Three%20Sorted%20Arrays.go) · [Rust](./1213%20Intersection%20of%20Three%20Sorted%20Arrays.rs)

## 题目描述

<p>给出三个均为 <strong>严格递增排列 </strong>的整数数组&nbsp;<code>arr1</code>，<code>arr2</code> 和&nbsp;<code>arr3</code>。返回一个由&nbsp;<strong>仅 </strong>在这三个数组中&nbsp;<strong>同时出现&nbsp;</strong>的整数所构成的有序数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>arr1 = [1,2,3,4,5], arr2 = [1,2,5,7,9], arr3 = [1,3,4,5,8]
<strong>输出: </strong>[1,5]
<strong>解释: </strong>只有 1 和 5 同时在这三个数组中出现.
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>arr1 = [197,418,523,876,1356], arr2 = [501,880,1593,1710,1870], arr3 = [521,682,1337,1395,1764]
<strong>输出: </strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr1.length, arr2.length, arr3.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr1[i], arr2[i], arr3[i] &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 三数组均已有序且长度不超过 $1000$，值域在 $2000$ 以内。将三个数组一并计数后，值为 $3$ 的元素即公共元素；因各数组内部元素互不相同，该计数不会被同一数组重复抬高。按 $\textit{arr1}$ 的顺序输出即可保持升序。

遍历三个数组，统计每个数字出现的次数，然后遍历任意一个数组，若某个数字出现的次数为 $3$，则将其加入结果数组。

时间复杂度 $O(n)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为数组的长度和数组中数字的范围。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The three arrays are sorted, length at most $1000$, and values lie in $[1,2000]$. Counting all three, a value with count $3$ is common; elements are unique inside each array, so one array cannot inflate the count. Emitting in $\textit{arr1}$ order keeps the result sorted.

Traverse the three arrays, count the occurrence of each number, then traverse any one of the arrays. If the count of a number is $3$, add it to the result array.

The time complexity is $O(n)$, and the space complexity is $O(m)$, where $n$ and $m$ are the length of the array and the range of numbers in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三个严格递增数组 arr1, arr2, arr3"]) --> A["初始化计数数组 cnt"]
    A --> B["依次遍历三个数组累加元素频次"]
    B --> C["按顺序检查 arr1 中的元素 x"]
    C --> D{"cnt[x] 等于 3?"}
    D -->|"是"| E["将 x 加入交集结果数组"]
    D -->|"否"| C
    E --> Z(["返回升序公共元素列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1213 Intersection of Three Sorted Arrays.js](./1213%20Intersection%20of%20Three%20Sorted%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/intersection-of-three-sorted-arrays/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @param {number[]} arr3
 * @return {number[]}
 */
var arraysIntersection = function(arr1, arr2, arr3) {
  let i = 0;
  let j = 0;
  let k = 0;
  const result = [];

  while (i < arr1.length && j < arr2.length && k < arr3.length) {
    if (arr1[i] === arr2[j] && arr2[j] === arr3[k]) {
      result.push(arr1[i]);
      i++;
      j++;
      k++;
    } else {
      const minValue = Math.min(arr1[i], arr2[j], arr3[k]);
      if (arr1[i] === minValue) i++;
      if (arr2[j] === minValue) j++;
      if (arr3[k] === minValue) k++;
    }
  }

  return result;
};
```

### Go

> 源码：[1213 Intersection of Three Sorted Arrays.go](./1213%20Intersection%20of%20Three%20Sorted%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/intersection-of-three-sorted-arrays/description/

func arraysIntersection(arr1 []int, arr2 []int, arr3 []int) (ans []int) {
	cnt := [2001]int{}
	for _, x := range arr1 {
		cnt[x]++
	}
	for _, x := range arr2 {
		cnt[x]++
	}
	for _, x := range arr3 {
		cnt[x]++
		if cnt[x] == 3 {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[1213 Intersection of Three Sorted Arrays.rs](./1213%20Intersection%20of%20Three%20Sorted%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/intersection-of-three-sorted-arrays/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn arrays_intersection(arr1: Vec<i32>, arr2: Vec<i32>, arr3: Vec<i32>) -> Vec<i32> {
        let mut btm: BTreeMap<i32, i32> = BTreeMap::new();
        for x in arr1 {
            *btm.entry(x).or_default() += 1;
        }
        for x in arr2 {
            *btm.entry(x).or_default() += 1;
        }
        for x in arr3 {
            *btm.entry(x).or_default() += 1;
        }
        let mut res = vec![];
        for (k, v) in btm {
            if v == 3 {
                res.push(k);
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1213](https://leetcode.cn/problems/intersection-of-three-sorted-arrays/description/) · [LeetCode #1213](https://leetcode.com/problems/intersection-of-three-sorted-arrays/description/)。
