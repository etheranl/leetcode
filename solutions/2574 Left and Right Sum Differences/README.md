# [2574. 左右元素和的差值 (Left and Right Sum Differences)](https://leetcode.cn/problems/left-and-right-sum-differences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/left-and-right-sum-differences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/left-and-right-sum-differences/description/) | 源码：[JavaScript](./2574%20Left%20and%20Right%20Sum%20Differences.js) · [Go](./2574%20Left%20and%20Right%20Sum%20Differences.go) · [Rust](./2574%20Left%20and%20Right%20Sum%20Differences.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的长度为&nbsp;<code>n</code>&nbsp;的整数数组 <code>nums</code>。</p>

<p>定义两个数组&nbsp;<code>leftSum</code>&nbsp;和&nbsp;<code>rightSum</code>，其中：</p>

<ul>
	<li><code>leftSum[i]</code> 是数组 <code>nums</code> 中下标 <code>i</code> 左侧元素之和。如果不存在对应的元素，<code>leftSum[i] = 0</code> 。</li>
	<li><code>rightSum[i]</code> 是数组 <code>nums</code> 中下标 <code>i</code> 右侧元素之和。如果不存在对应的元素，<code>rightSum[i] = 0</code> 。</li>
</ul>

<p>返回长度为&nbsp;<code>n</code> 数组 <code>answer</code>，其中 <code>answer[i] = |leftSum[i] - rightSum[i]|</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,4,8,3]
<strong>输出：</strong>[15,1,11,22]
<strong>解释：</strong>数组 leftSum 为 [0,10,14,22] 且数组 rightSum 为 [15,11,3,0] 。
数组 answer 为 [|0 - 15|,|10 - 11|,|14 - 3|,|22 - 0|] = [15,1,11,22] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>[0]
<strong>解释：</strong>数组 leftSum 为 [0] 且数组 rightSum 为 [0] 。
数组 answer 为 [|0 - 0|] = [0] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 每位输出左侧和与右侧和之差的绝对值。预存左右前缀数组可行，但一次扫描即可：先把总和放在右侧，经过 $x$ 时先从右侧减去再记 $|l-r|$，最后把 $x$ 并入左侧。

我们定义变量 $l$ 表示数组 $\textit{nums}$ 中下标 $i$ 左侧元素之和，变量 $r$ 表示数组 $\textit{nums}$ 中下标 $i$ 右侧元素之和。初始时 $l = 0$, $r = \sum_{i = 0}^{n - 1} \textit{nums}[i]$。

遍历数组 $\textit{nums}$，对于当前遍历到的数字 $x$，我们更新 $r = r - x$，此时 $l$ 和 $r$ 分别表示数组 $\textit{nums}$ 中下标 $i$ 左侧元素之和和右侧元素之和。我们将 $l$ 和 $r$ 的差的绝对值加入答案数组 $\textit{ans}$ 中，然后更新 $l = l + x$。

遍历结束，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

相似题目：

- [0724. 寻找数组的中心下标](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0724.Find%20Pivot%20Index/README.md)
- [1991. 找到数组的中间位置](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1991.Find%20the%20Middle%20Index%20in%20Array/README.md)

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> Each index wants the absolute difference of the left sum and the right sum. Two prefix arrays work, but one pass is enough: start with the total on the right, subtract $x$ before recording $|l-r|$, then add $x$ to the left.

We define a variable $l$ to represent the sum of elements to the left of index $i$ in the array $\textit{nums}$, and a variable $r$ to represent the sum of elements to the right of index $i$ in the array $\textit{nums}$. Initially, $l = 0$, $r = \sum_{i = 0}^{n - 1} \textit{nums}[i]$.

We traverse the array $\textit{nums}$. For the current number $x$, we update $r = r - x$. At this point, $l$ and $r$ represent the sum of elements to the left and right of index $i$ in the array $\textit{nums}$, respectively. We add the absolute difference of $l$ and $r$ to the answer array $\textit{ans}$, then update $l = l + x$.

After the traversal, we return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [0724. Find Pivot Index](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0724.Find%20Pivot%20Index/README_EN.md)
- [1991. Find the Middle Index in Array](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1991.Find%20the%20Middle%20Index%20in%20Array/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化左和 l=0，右和 r=sum(nums)"]
    A --> B["从左到右遍历数组元素 x"]
    B --> C["先从右和扣去当前元素：r -= x"]
    C --> D["计算 abs(l - r) 放入结果数组"]
    D --> E["再将当前元素并入左和：l += x"]
    E --> B
    B --> Z(["遍历完成返回左右元素和差值数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2574 Left and Right Sum Differences.js](./2574%20Left%20and%20Right%20Sum%20Differences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/left-and-right-sum-differences/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function leftRightDifference(nums) {
    let [l, r] = [
        0,
        nums.reduce((a, b)=>a + b, 0)
    ];
    const ans = [];
    for (const x of nums){
        r -= x;
        ans.push(Math.abs(l - r));
        l += x;
    }
    return ans;
}
```

### Go

> 源码：[2574 Left and Right Sum Differences.go](./2574%20Left%20and%20Right%20Sum%20Differences.go)

```go
// @desc see:https://leetcode.com/problems/left-and-right-sum-differences/description/

func leftRightDifference(nums []int) []int {
	l, r := 0, 0
	for _, x := range nums {
		r += x
	}
	n := len(nums)
	ans := make([]int, n)
	for i, x := range nums {
		r -= x
		ans[i] = abs(l - r)
		l += x
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2574 Left and Right Sum Differences.rs](./2574%20Left%20and%20Right%20Sum%20Differences.rs)

```rust
// @desc see:https://leetcode.com/problems/left-and-right-sum-differences/description/

impl Solution {
    pub fn left_right_difference(nums: Vec<i32>) -> Vec<i32> {
        let mut l = 0;
        let mut r: i32 = nums.iter().sum();
        let mut ans = Vec::with_capacity(nums.len());
        for x in nums {
            r -= x;
            ans.push((l - r).abs());
            l += x;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2574](https://leetcode.cn/problems/left-and-right-sum-differences/description/) · [LeetCode #2574](https://leetcode.com/problems/left-and-right-sum-differences/description/)。
