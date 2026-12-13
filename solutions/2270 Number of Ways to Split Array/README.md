# [2270. 分割数组的方案数 (Number of Ways to Split Array)](https://leetcode.cn/problems/number-of-ways-to-split-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-split-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-split-array/description/) | 源码：[JavaScript](./2270%20Number%20of%20Ways%20to%20Split%20Array.js) · [Go](./2270%20Number%20of%20Ways%20to%20Split%20Array.go) · [Rust](./2270%20Number%20of%20Ways%20to%20Split%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。<br />
<span style="">如果以下描述为真，那么</span><span style=""> </span><code>nums</code>&nbsp;在下标 <code>i</code>&nbsp;处有一个 <strong>合法的分割</strong>&nbsp;：</p>

<ul>
	<li>前&nbsp;<code>i + 1</code>&nbsp;个元素的和 <strong>大于等于</strong>&nbsp;剩下的&nbsp;<code>n - i - 1</code>&nbsp;个元素的和。</li>
	<li>下标 <code>i</code>&nbsp;的右边 <strong>至少有一个</strong>&nbsp;元素，也就是说下标&nbsp;<code>i</code>&nbsp;满足&nbsp;<code>0 &lt;= i &lt; n - 1</code>&nbsp;。</li>
</ul>

<p>请你返回&nbsp;<code>nums</code>&nbsp;中的&nbsp;<strong>合法分割</strong>&nbsp;方案数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [10,4,-8,7]
<b>输出：</b>2
<b>解释：</b>
总共有 3 种不同的方案可以将 nums 分割成两个非空的部分：
- 在下标 0 处分割 nums 。那么第一部分为 [10] ，和为 10 。第二部分为 [4,-8,7] ，和为 3 。因为 10 &gt;= 3 ，所以 i = 0 是一个合法的分割。
- 在下标 1 处分割 nums 。那么第一部分为 [10,4] ，和为 14 。第二部分为 [-8,7] ，和为 -1 。因为 14 &gt;= -1 ，所以 i = 1 是一个合法的分割。
- 在下标 2 处分割 nums 。那么第一部分为 [10,4,-8] ，和为 6 。第二部分为 [7] ，和为 7 。因为 6 &lt; 7 ，所以 i = 2 不是一个合法的分割。
所以 nums 中总共合法分割方案受为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,1,0]
<b>输出：</b>2
<b>解释：</b>
总共有 2 种 nums 的合法分割：
- 在下标 1 处分割 nums 。那么第一部分为 [2,3] ，和为 5 。第二部分为 [1,0] ，和为 1 。因为 5 &gt;= 1 ，所以 i = 1 是一个合法的分割。
- 在下标 2 处分割 nums 。那么第一部分为 [2,3,1] ，和为 6 。第二部分为 [0] ，和为 0 。因为 6 &gt;= 0 ，所以 i = 2 是一个合法的分割。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 合法分割要求左段和不少于右段和，且右段非空。 $n \le 10^5$，不能对每个切点重新求和。左右两段之和等于总和 $s$，条件即前缀和 $t \ge s-t$。
>
> 先算 $s$，再扫前 $n-1$ 个元素累加 $t$ 并计数。一遍线性完成。

我们首先计算数组 $\textit{nums}$ 的总和 $s$，然后遍历数组 $\textit{nums}$ 的前 $n-1$ 个元素，用变量 $t$ 记录前缀和，如果 $t \geq s - t$，则将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> A valid split needs the left sum at least the right sum, and a non-empty right part. $n \le 10^5$ forbids summing from scratch. The two sides add to the total $s$, so the test is prefix $t \ge s-t$.
>
> Compute $s$, then scan the first $n-1$ elements, accumulating $t$ and counting.

First, we calculate the total sum $s$ of the array $\textit{nums}$. Then, we traverse the first $n-1$ elements of the array $\textit{nums}$, using the variable $t$ to record the prefix sum. If $t \geq s - t$, we increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["先求数组全部元素总和 s"]
    A --> B["置前缀和 t = 0 与计数 ans = 0"]
    B --> C["遍历下标 i = 0..n-2"]
    C --> D["t 加上 nums[i]"]
    D --> E{"t ≥ s - t?"}
    E -->|"是"| F["ans 加一"]
    E -->|"否"| C
    F --> C
    C -->|"遍历结束"| Z(["返回合法分割数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2270 Number of Ways to Split Array.js](./2270%20Number%20of%20Ways%20to%20Split%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-split-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function waysToSplitArray(nums) {
    const s = nums.reduce((acc, cur)=>acc + cur, 0);
    let [ans, t] = [
        0,
        0
    ];
    for (const x of nums.slice(0, -1)){
        t += x;
        if (t >= s - t) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2270 Number of Ways to Split Array.go](./2270%20Number%20of%20Ways%20to%20Split%20Array.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-split-array/description/

func waysToSplitArray(nums []int) (ans int) {
	var s, t int
	for _, x := range nums {
		s += x
	}
	for _, x := range nums[:len(nums)-1] {
		t += x
		if t >= s-t {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2270 Number of Ways to Split Array.rs](./2270%20Number%20of%20Ways%20to%20Split%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-split-array/description/

impl Solution {
    pub fn ways_to_split_array(nums: Vec<i32>) -> i32 {
        let sum = nums.iter().fold(0_i64, |sum, &x| sum + i64::from(x));
        let nums = &nums[..nums.len() - 1];
        let mut left_sum = 0;
        let mut result = 0;

        for &num in nums {
            left_sum += i64::from(num);
            result += i32::from(left_sum + left_sum >= sum);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2270](https://leetcode.cn/problems/number-of-ways-to-split-array/description/) · [LeetCode #2270](https://leetcode.com/problems/number-of-ways-to-split-array/description/)。
