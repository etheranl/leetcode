# [1846. 减小和重新排列数组后的最大元素 (Maximum Element After Decreasing and Rearranging)](https://leetcode.cn/problems/maximum-element-after-decreasing-and-rearranging/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-element-after-decreasing-and-rearranging/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/description/) | 源码：[JavaScript](./1846%20Maximum%20Element%20After%20Decreasing%20and%20Rearranging.js) · [Go](./1846%20Maximum%20Element%20After%20Decreasing%20and%20Rearranging.go) · [Rust](./1846%20Maximum%20Element%20After%20Decreasing%20and%20Rearranging.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>arr</code>&nbsp;。请你对 <code>arr</code>&nbsp;执行一些操作（也可以不进行任何操作），使得数组满足以下条件：</p>

<ul>
	<li><code>arr</code>&nbsp;中 <strong>第一个</strong>&nbsp;元素必须为&nbsp;<code>1</code>&nbsp;。</li>
	<li>任意相邻两个元素的差的绝对值 <strong>小于等于</strong>&nbsp;<code>1</code>&nbsp;，也就是说，对于任意的 <code>1 &lt;= i &lt; arr.length</code>&nbsp;（<strong>数组下标从 0 开始</strong>），都满足&nbsp;<code>abs(arr[i] - arr[i - 1]) &lt;= 1</code>&nbsp;。<code>abs(x)</code>&nbsp;为&nbsp;<code>x</code>&nbsp;的绝对值。</li>
</ul>

<p>你可以执行以下 2 种操作任意次：</p>

<ul>
	<li><strong>减小</strong> <code>arr</code>&nbsp;中任意元素的值，使其变为一个 <strong>更小的正整数</strong>&nbsp;。</li>
	<li><strong>重新排列</strong>&nbsp;<code>arr</code>&nbsp;中的元素，你可以以任意顺序重新排列。</li>
</ul>

<p>请你返回执行以上操作后，在满足前文所述的条件下，<code>arr</code>&nbsp;中可能的 <strong>最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>arr = [2,2,1,2,1]
<b>输出：</b>2
<b>解释：</b>
我们可以重新排列 <code>arr</code> 得到 <code>[1,2,2,2,1]</code>，该数组满足所有条件。
<code>arr</code> 中最大元素为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>arr = [100,1,1000]
<b>输出：</b>3
<b>解释：</b>
一个可行的方案如下：
1. 重新排列 <code>arr</code> 得到 <code>[1,100,1000]</code>。
2. 将第二个元素减小为 2 。
3. 将第三个元素减小为 3 。
现在 <code>arr = [1,2,3]</code>，满足所有条件。
<code>arr</code> 中最大元素为 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>arr = [1,2,3,4,5]
<b>输出：</b>5
<b>解释：</b>数组已经满足所有条件，最大元素为 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 可任意重排并把元素减小（不可增大），要求首项为 $1$ 且相邻差的绝对值不超过 $1$，同时最大化最大值。增大被禁止，故应尽量少减。
>
> 排序后令首项为 $1$，其后每一项至多比前一项大 $1$，超过则削到 $\textit{arr}[i-1]+1$。这样在满足约束的前提下保留了尽可能大的递增序列，末项即为答案。

我们先对数组进行排序，然后将数组的第一个元素设置为 $1$。

接下来，我们从第二个元素开始遍历数组，如果当前元素与前一个元素的差值大于 $1$，我们就贪心地将当前元素减小为前一个元素加 $1$。

最后，我们返回数组中最后一个元素的值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy Algorithm

> **Thinking**
>
> We may reorder and decrease (but not increase) values so that the first is $1$ and adjacent differences are at most $1$, while maximizing the last value. We should decrease as little as possible.
>
> Sort, force the first entry to $1$, and cap each later value at $\textit{arr}[i-1]+1$. The resulting nondecreasing chain is the tallest sequence that obeys the constraints, so the last entry is the answer.

First, we sort the array and then set the first element of the array to $1$.

Next, we start traversing the array from the second element. If the current element is greater than the previous element plus $1$, we greedily reduce the current element to the previous element plus $1$.

Finally, we return the last element of the array.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["将 arr 升序排序"]
    A --> B["置首项 arr[0] = 1"]
    B --> C["从 i = 1 遍历至末尾"]
    C --> D["更新 arr[i] = min(arr[i], arr[i - 1] + 1)"]
    D --> C
    C -->|"遍历结束"| Z(["返回末项 arr[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1846 Maximum Element After Decreasing and Rearranging.js](./1846%20Maximum%20Element%20After%20Decreasing%20and%20Rearranging.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function maximumElementAfterDecrementingAndRearranging(arr) {
    arr.sort((a, b)=>a - b);
    arr[0] = 1;
    for(let i = 1; i < arr.length; i++){
        arr[i] = Math.min(arr[i], arr[i - 1] + 1);
    }
    return arr.at(-1);
}
```

### Go

> 源码：[1846 Maximum Element After Decreasing and Rearranging.go](./1846%20Maximum%20Element%20After%20Decreasing%20and%20Rearranging.go)

```go
// @desc see:https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/description/

func maximumElementAfterDecrementingAndRearranging(arr []int) int {
    slices.Sort(arr)

    arr[0] = 1
    for i := 1; i < len(arr); i++ {
        arr[i] = min(arr[i], arr[i-1]+1)
    }

    return arr[len(arr)-1]
}
```

### Rust

> 源码：[1846 Maximum Element After Decreasing and Rearranging.rs](./1846%20Maximum%20Element%20After%20Decreasing%20and%20Rearranging.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/description/

impl Solution {
    pub fn maximum_element_after_decrementing_and_rearranging(mut arr: Vec<i32>) -> i32 {
        arr.sort_unstable();

        arr[0] = 1;

        for i in 1..arr.len() {
            arr[i] = arr[i].min(arr[i - 1] + 1);
        }

        *arr.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1846](https://leetcode.cn/problems/maximum-element-after-decreasing-and-rearranging/description/) · [LeetCode #1846](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/description/)。
