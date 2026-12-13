# [1356. 根据数字二进制下 1 的数目排序 (Sort Integers by The Number of 1 Bits)](https://leetcode.cn/problems/sort-integers-by-the-number-of-1-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-integers-by-the-number-of-1-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/description/) | 源码：[JavaScript](./1356%20Sort%20Integers%20by%20The%20Number%20of%201%20Bits.js) · [Go](./1356%20Sort%20Integers%20by%20The%20Number%20of%201%20Bits.go) · [Rust](./1356%20Sort%20Integers%20by%20The%20Number%20of%201%20Bits.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>&nbsp;。请你将数组中的元素按照其二进制表示中数字 <strong>1</strong> 的数目升序排序。</p>

<p>如果存在多个数字二进制中&nbsp;<strong>1</strong>&nbsp;的数目相同，则必须将它们按照数值大小升序排列。</p>

<p>请你返回排序后的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [0,1,2,3,4,5,6,7,8]
<strong>输出：</strong>[0,1,2,4,8,3,5,6,7]
<strong>解释：</strong>[0] 是唯一一个有 0 个 1 的数。
[1,2,4,8] 都有 1 个 1 。
[3,5,6] 有 2 个 1 。
[7] 有 3 个 1 。
按照 1 的个数排序得到的结果数组为 [0,1,2,4,8,3,5,6,7]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1024,512,256,128,64,32,16,8,4,2,1]
<strong>输出：</strong>[1,2,4,8,16,32,64,128,256,512,1024]
<strong>解释：</strong>数组中所有整数二进制下都只有 1 个 1 ，所以你需要按照数值大小将它们排序。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [10000,10000]
<strong>输出：</strong>[10000,10000]
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [2,3,5,7,11,13,17,19]
<strong>输出：</strong>[2,3,5,17,7,11,13,19]
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>arr = [10,100,1000,10000]
<strong>输出：</strong>[10,100,10000,1000]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 500</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 先按二进制中 $1$ 的个数升序，个数相同再按数值升序。自定义排序键 $(x.\textit{bit\_count}(), x)$ 一次比较即可同时满足两级次序。

我们将数组 $\textit{arr}$ 按照题目要求排序，即按照二进制表示中数字 $1$ 的数目升序排序，如果存在多个数字二进制中 $1$ 的数目相同，则必须将它们按照数值大小升序排列。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> Order by the number of one-bits, then by the integer itself. The key $(x.\textit{bit\_count}(), x)$ encodes both levels in one comparison.

We sort the array $\textit{arr}$ according to the requirements of the problem, that is, sort in ascending order according to the number of $1$s in the binary representation. If there are multiple numbers with the same number of $1$s in the binary representation, they must be sorted in ascending order by numerical value.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["计算每个元素二进制中 1 的个数 bitCount(x)"]
    A --> B["构造排序规则: 先按 bitCount 升序, 再按数值 x 升序"]
    B --> C["执行排序操作"]
    C --> Z(["返回排序后的数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1356 Sort Integers by The Number of 1 Bits.js](./1356%20Sort%20Integers%20by%20The%20Number%20of%201%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
function sortByBits(arr) {
    const n = arr.length;
    for(let i = 0; i < n; ++i){
        arr[i] += bitCount(arr[i]) * 100000;
    }
    arr.sort((a, b)=>a - b);
    for(let i = 0; i < n; ++i){
        arr[i] %= 100000;
    }
    return arr;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[1356 Sort Integers by The Number of 1 Bits.go](./1356%20Sort%20Integers%20by%20The%20Number%20of%201%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/description/

func sortByBits(arr []int) []int {
	for i, v := range arr {
		arr[i] += bits.OnesCount(uint(v)) * 100000
	}
	sort.Ints(arr)
	for i := range arr {
		arr[i] %= 100000
	}
	return arr
}
```

### Rust

> 源码：[1356 Sort Integers by The Number of 1 Bits.rs](./1356%20Sort%20Integers%20by%20The%20Number%20of%201%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/description/

impl Solution {
    pub fn sort_by_bits(mut arr: Vec<i32>) -> Vec<i32> {
        let n = arr.len();

        for i in 0..n {
            arr[i] += arr[i].count_ones() as i32 * 100000;
        }

        arr.sort();

        for i in 0..n {
            arr[i] %= 100000;
        }

        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1356](https://leetcode.cn/problems/sort-integers-by-the-number-of-1-bits/description/) · [LeetCode #1356](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/description/)。
