# [1502. 判断能否形成等差数列 (Can Make Arithmetic Progression From Sequence)](https://leetcode.cn/problems/can-make-arithmetic-progression-from-sequence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/can-make-arithmetic-progression-from-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/description/) | 源码：[JavaScript](./1502%20Can%20Make%20Arithmetic%20Progression%20From%20Sequence.js) · [Go](./1502%20Can%20Make%20Arithmetic%20Progression%20From%20Sequence.go) · [Rust](./1502%20Can%20Make%20Arithmetic%20Progression%20From%20Sequence.rs)

## 题目描述

<p>给你一个数字数组 <code>arr</code> 。</p>

<p>如果一个数列中，任意相邻两项的差总等于同一个常数，那么这个数列就称为 <strong>等差数列</strong> 。</p>

<p>如果可以重新排列数组形成等差数列，请返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [3,5,1]
<strong>输出：</strong>true
<strong>解释：</strong>对数组重新排序得到 [1,3,5] 或者 [5,3,1] ，任意相邻两项的差分别为 2 或 -2 ，可以形成等差数列。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,4]
<strong>输出：</strong>false
<strong>解释：</strong>无法通过重新排序得到等差数列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>-10^6 &lt;= arr[i] &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 遍历

> **思考**
>
> 判断数组能否重排成等差数列，一种直接做法是枚举所有排列再检查公差，排列数为 $n!$，即便 $n$ 只有一千也会过大。重排后相邻差必须相同，因此只需确定一种规范顺序。
>
> 将数组排序后，公差只能是相邻两项之差。从左到右核验每一对相邻差是否等于首项差即可。排序代价可接受，随后一次线性扫描便能判定。

我们可以先将数组 $\textit{arr}$ 排序，然后计算前两项的差值 $d$，接着遍历数组，判断相邻两项的差是否等于 $d$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Traversal

> **Thinking**
>
> To decide whether the array can be rearranged into an arithmetic progression, trying every permutation is $n!$, which is impossible even for $n$ around a thousand. After a valid rearrangement every adjacent difference equals the same $d$, so one canonical order suffices.
>
> Sorting forces that order: the common difference must be the gap between consecutive sorted values. Checking that every adjacent pair matches the first gap is then a linear scan, and the sort is cheap enough for the given $n$.

We can first sort the array $\textit{arr}$, then traverse the array, and check whether the difference between adjacent items is equal.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 数组"]) --> A["升序排序 arr"]
    A --> B["计算公差 d = arr[1] - arr[0]"]
    B --> C["从 i = 2 遍历比较 arr[i] - arr[i - 1] 与 d"]
    C --> D{"存在不等?"}
    D -->|"是"| E(["返回 false"])
    D -->|"否"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1502 Can Make Arithmetic Progression From Sequence.js](./1502%20Can%20Make%20Arithmetic%20Progression%20From%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canMakeArithmeticProgression = function (arr) {
    arr.sort((a, b) => a - b);
    const n = arr.length;
    const d = arr[1] - arr[0];
    for (let i = 2; i < n; i++) {
        if (arr[i] - arr[i - 1] !== d) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[1502 Can Make Arithmetic Progression From Sequence.go](./1502%20Can%20Make%20Arithmetic%20Progression%20From%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/description/

func canMakeArithmeticProgression(arr []int) bool {
	sort.Ints(arr)
	d := arr[1] - arr[0]
	for i := 2; i < len(arr); i++ {
		if arr[i]-arr[i-1] != d {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1502 Can Make Arithmetic Progression From Sequence.rs](./1502%20Can%20Make%20Arithmetic%20Progression%20From%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/description/

impl Solution {
    pub fn can_make_arithmetic_progression(mut arr: Vec<i32>) -> bool {
        arr.sort();
        let n = arr.len();
        let d = arr[1] - arr[0];
        for i in 2..n {
            if arr[i] - arr[i - 1] != d {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1502](https://leetcode.cn/problems/can-make-arithmetic-progression-from-sequence/description/) · [LeetCode #1502](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/description/)。
