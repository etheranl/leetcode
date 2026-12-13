# [1619. 删除某些元素后的数组均值 (Mean of Array After Removing Some Elements)](https://leetcode.cn/problems/mean-of-array-after-removing-some-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/mean-of-array-after-removing-some-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mean-of-array-after-removing-some-elements/description/) | 源码：[JavaScript](./1619%20Mean%20of%20Array%20After%20Removing%20Some%20Elements.js) · [Go](./1619%20Mean%20of%20Array%20After%20Removing%20Some%20Elements.go) · [Rust](./1619%20Mean%20of%20Array%20After%20Removing%20Some%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> ，请你删除最小 <code>5%</code> 的数字和最大 <code>5%</code> 的数字后，剩余数字的平均值。</p>

<p>与 <strong>标准答案</strong> 误差在 <code>10<sup>-5</sup></code> 的结果都被视为正确结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>arr = [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3]
<b>输出：</b>2.00000
<b>解释：</b>删除数组中最大和最小的元素后，所有元素都等于 2，所以平均值为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>arr = [6,2,7,5,1,2,0,3,10,2,5,0,5,5,0,8,7,6,8,0]
<b>输出：</b>4.00000
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>arr = [6,0,7,0,7,5,7,8,3,4,0,7,8,1,6,8,1,1,2,4,8,1,9,5,4,3,8,5,10,8,6,6,1,0,6,10,8,2,3,4]
<b>输出：</b>4.77778
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>arr = [9,7,8,7,7,8,4,4,6,8,8,7,6,8,8,9,2,6,0,0,1,10,8,6,3,3,5,1,10,9,0,7,10,0,10,4,1,10,6,9,3,6,0,0,2,7,0,6,7,2,9,7,7,3,0,1,6,1,10,3]
<b>输出：</b>5.27778
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<b>输入：</b>arr = [4,8,4,10,0,7,1,3,7,8,8,3,4,1,6,2,1,1,8,0,9,8,0,3,9,10,3,10,1,10,7,3,2,1,4,9,10,7,6,4,0,8,5,1,2,1,6,2,5,0,7,10,9,10,3,7,10,5,8,5,7,6,7,6,10,9,5,10,5,5,7,2,10,7,7,8,2,0,1,1]
<b>输出：</b>5.29167
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>20 <= arr.length <= 1000</code></li>
	<li><code>arr.length</code><b> </b>是 <code>20</code> 的<strong> 倍数</strong> </li>
	<li><code>0 <= arr[i] <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 需要去掉最小与最大各 $5\%$ 后求均值。数组长度是 $20$ 的倍数且至多一千量级，排序后直接切片即可。
>
> 排序后两端各丢掉 $0.05n$ 个元素，对中间一段求和再平均，并按题意保留五位小数。

直接模拟。

先对数组 `arr` 排序，然后截取中间的 90% 个元素，求平均值。

时间复杂度 $O(n \log n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We drop the lowest and highest $5\%$ and average the rest. The length is a multiple of $20$ and small enough that sorting then slicing is enough.
>
> After sorting, discard $0.05n$ elements at each end, average the middle, and round to five decimals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["将 arr 按升序排序"]
    A --> B["计算两端需移除个数 rm = n * 0.05"]
    B --> C["累加下标 rm 到 n - rm - 1 的元素和 sum"]
    C --> Z(["返回平均值 sum / (n * 0.9)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1619 Mean of Array After Removing Some Elements.js](./1619%20Mean%20of%20Array%20After%20Removing%20Some%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mean-of-array-after-removing-some-elements/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function trimMean(arr) {
    arr.sort((a, b)=>a - b);
    let n = arr.length, rmLen = n * 0.05;
    let sum = 0;
    for(let i = rmLen; i < n - rmLen; i++){
        sum += arr[i];
    }
    return sum / (n * 0.9);
}
```

### Go

> 源码：[1619 Mean of Array After Removing Some Elements.go](./1619%20Mean%20of%20Array%20After%20Removing%20Some%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/mean-of-array-after-removing-some-elements/description/

func trimMean(arr []int) float64 {
	sort.Ints(arr)
	n := len(arr)
	sum := 0.0
	for i := n / 20; i < n-n/20; i++ {
		sum += float64(arr[i])
	}
	return sum / (float64(n) * 0.9)
}
```

### Rust

> 源码：[1619 Mean of Array After Removing Some Elements.rs](./1619%20Mean%20of%20Array%20After%20Removing%20Some%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/mean-of-array-after-removing-some-elements/description/

impl Solution {
    pub fn trim_mean(mut arr: Vec<i32>) -> f64 {
        arr.sort();
        let n = arr.len();
        let count = ((n as f64) * 0.05).floor() as usize;
        let mut sum = 0;
        for i in count..n - count {
            sum += arr[i];
        }
        (sum as f64) / ((n as f64) * 0.9)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1619](https://leetcode.cn/problems/mean-of-array-after-removing-some-elements/description/) · [LeetCode #1619](https://leetcode.com/problems/mean-of-array-after-removing-some-elements/description/)。
