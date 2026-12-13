# [303. 区域和检索 - 数组不可变 (Range Sum Query - Immutable)](https://leetcode.cn/problems/range-sum-query-immutable/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/range-sum-query-immutable/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-sum-query-immutable/description/) | 源码：[JavaScript](./303%20Range%20Sum%20Query%20-%20Immutable.js) · [Go](./303%20Range%20Sum%20Query%20-%20Immutable.go) · [Rust](./303%20Range%20Sum%20Query%20-%20Immutable.rs)

## 题目描述

<p>给定一个整数数组 &nbsp;<code>nums</code>，处理以下类型的多个查询:</p>

<ol>
	<li>计算索引&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;（包含 <code>left</code> 和 <code>right</code>）之间的 <code>nums</code> 元素的 <strong>和</strong> ，其中&nbsp;<code>left &lt;= right</code></li>
</ol>

<p>实现 <code>NumArray</code> 类：</p>

<ul>
	<li><code>NumArray(int[] nums)</code> 使用数组 <code>nums</code> 初始化对象</li>
	<li><code>int sumRange(int left, int right)</code> 返回数组 <code>nums</code>&nbsp;中索引&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;之间的元素的 <strong>总和</strong> ，包含&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;两点（也就是&nbsp;<code>nums[left] + nums[left + 1] + ... + nums[right]</code>&nbsp;)</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["NumArray", "sumRange", "sumRange", "sumRange"]
[[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]
<strong>输出：
</strong>[null, 1, -1, -3]

<strong>解释：</strong>
NumArray numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
numArray.sumRange(0, 2); // return 1 ((-2) + 0 + 3)
numArray.sumRange(2, 5); // return -1 (3 + (-5) + 2 + (-1)) 
numArray.sumRange(0, 5); // return -3 ((-2) + 0 + 3 + (-5) + 2 + (-1))
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= nums[i] &lt;=&nbsp;10<sup>5</sup></code></li>
	<li><code>0 &lt;= left&nbsp;&lt;= right&nbsp;&lt; nums.length</code></li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>sumRange</code><strong> </strong>方法</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 数组不变而区间求和多次。每次现场累加 $[\textit{left},\textit{right}]$ 为 $O(n)$，询问一多则总代价过高。
>
> 前缀和把任意区间和写成两点差： $s[i]$ 表示前 $i$ 个元素之和，则 $\textit{sum}(\textit{left},\textit{right})=s[\textit{right}+1]-s[\textit{left}]$。构造时一次扫描即可，此后每次询问 $O(1)$。数组只读，无需支持修改。

我们创建一个长度为 $n + 1$ 的前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 个元素的前缀和，即 $s[i] = \sum_{j=0}^{i-1} \textit{nums}[j]$，那么索引 $[\textit{left}, \textit{right}]$ 之间的元素的和就可以表示为 $s[\textit{right} + 1] - s[\textit{left}]$。

初始化前缀和数组 $s$ 的时间复杂度为 $O(n)$，查询的时间复杂度为 $O(1)$。空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> The array never changes, yet many range sums are requested. Summing $[\textit{left},\textit{right}]$ from scratch is $O(n)$ per query and does not scale.
>
> A prefix array $s$ stores the sum of the first $i$ elements, so $\textit{sum}(\textit{left},\textit{right})=s[\textit{right}+1]-s[\textit{left}]$. One linear build makes every later query $O(1)$. Because the array is immutable, no update structure is needed.

We create a prefix sum array $s$ of length $n + 1$, where $s[i]$ represents the prefix sum of the first $i$ elements, that is, $s[i] = \sum_{j=0}^{i-1} \textit{nums}[j]$. Therefore, the sum of the elements between the indices $[\textit{left}, \textit{right}]$ can be expressed as $s[\textit{right} + 1] - s[\textit{left}]$.

The time complexity for initializing the prefix sum array $s$ is $O(n)$, and the time complexity for querying is $O(1)$. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 NumArray(nums)"]) --> A["构造前缀和 prefix[i+1] = prefix[i] + nums[i]"]
    A --> B(["查询 sumRange(left, right)"])
    B --> C["O(1) 计算 prefix[right + 1] - prefix[left]"]
    C --> Z(["返回区间和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[303 Range Sum Query - Immutable.js](./303%20Range%20Sum%20Query%20-%20Immutable.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-sum-query-immutable/description/
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
  this.prefix = [0];
  for (const num of nums) this.prefix.push(this.prefix[this.prefix.length - 1] + num);
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefix[right + 1] - this.prefix[left];
};
```

### Go

> 源码：[303 Range Sum Query - Immutable.go](./303%20Range%20Sum%20Query%20-%20Immutable.go)

```go
// @desc see:https://leetcode.com/problems/range-sum-query-immutable/description/

type NumArray struct {
	s []int
}

func Constructor(nums []int) NumArray {
	n := len(nums)
	s := make([]int, n+1)
	for i, v := range nums {
		s[i+1] = s[i] + v
	}
	return NumArray{s}
}

func (this *NumArray) SumRange(left int, right int) int {
	return this.s[right+1] - this.s[left]
}

/**
 * Your NumArray object will be instantiated and called as such:
 * obj := Constructor(nums);
 * param_1 := obj.SumRange(left,right);
 */
```

### Rust

> 源码：[303 Range Sum Query - Immutable.rs](./303%20Range%20Sum%20Query%20-%20Immutable.rs)

```rust
// @desc see:https://leetcode.com/problems/range-sum-query-immutable/description/

struct NumArray {
    s: Vec<i32>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl NumArray {
    fn new(mut nums: Vec<i32>) -> Self {
        let n = nums.len();
        let mut s = vec![0; n + 1];
        for i in 0..n {
            s[i + 1] = s[i] + nums[i];
        }
        Self { s }
    }

    fn sum_range(&self, left: i32, right: i32) -> i32 {
        self.s[(right + 1) as usize] - self.s[left as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #303](https://leetcode.cn/problems/range-sum-query-immutable/description/) · [LeetCode #303](https://leetcode.com/problems/range-sum-query-immutable/description/)。
