# [1524. 和为奇数的子数组数目 (Number of Sub-arrays With Odd Sum)](https://leetcode.cn/problems/number-of-sub-arrays-with-odd-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-sub-arrays-with-odd-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/description/) | 源码：[JavaScript](./1524%20Number%20of%20Sub-arrays%20With%20Odd%20Sum.js) · [Go](./1524%20Number%20of%20Sub-arrays%20With%20Odd%20Sum.go) · [Rust](./1524%20Number%20of%20Sub-arrays%20With%20Odd%20Sum.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>&nbsp;。请你返回和为 <strong>奇数</strong>&nbsp;的子数组数目。</p>

<p>由于答案可能会很大，请你将结果对&nbsp;<code>10^9 + 7</code>&nbsp;取余后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [1,3,5]
<strong>输出：</strong>4
<strong>解释：</strong>所有的子数组为 [[1],[1,3],[1,3,5],[3],[3,5],[5]] 。
所有子数组的和为 [1,4,9,3,8,5].
奇数和包括 [1,9,3,5] ，所以答案为 4 。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre><strong>输入：</strong>arr = [2,4,6]
<strong>输出：</strong>0
<strong>解释：</strong>所有子数组为 [[2],[2,4],[2,4,6],[4],[4,6],[6]] 。
所有子数组和为 [2,6,12,4,10,6] 。
所有子数组和都是偶数，所以答案为 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,3,4,5,6,7]
<strong>输出：</strong>16
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [100,100,99,99]
<strong>输出：</strong>4
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>arr = [7]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 计数器

> **思考**
>
> 统计子数组和为奇数的个数。子数组有 $O(n^2)$ 个， $n\le 10^5$，直接求和不可行。子数组和的奇偶等于两端前缀和之差的奇偶。
>
> 前缀和为奇当且仅当此前偶数前缀的个数可与之配对（奇减偶为奇），偶前缀则与已有奇前缀配对。扫描时维护奇、偶前缀计数，每走一步按当前前缀奇偶累加配对并更新计数，最后对 $10^9+7$ 取模。

我们定义一个长度为 $2$ 的数组 $\textit{cnt}$ 作为计数器，其中 $\textit{cnt}[0]$ 和 $\textit{cnt}[1]$ 分别表示前缀和为偶数和奇数的子数组的个数。初始时 $\textit{cnt}[0] = 1$，而 $\textit{cnt}[1] = 0$。

接下来，我们维护当前前缀和的奇偶性 $s$，初始时 $s = 0$。

遍历数组 $\textit{arr}$，对于遍历到的每个元素 $x$，将 $s$ 更新为 $(s + x) \mod 2$，然后将 $\textit{cnt}[s \oplus 1]$ 的值累加到答案中，再将 $\textit{cnt}[s]$ 的值加 $1$。

遍历结束后，我们即可得到答案。注意答案的取模运算。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Counter

> **Thinking**
>
> Count subarrays whose sum is odd. There are $O(n^2)$ of them and $n\le 10^5$, so explicit sums fail. The parity of a subarray sum is the parity of the difference of two prefix sums.
>
> An odd prefix pairs with every previous even prefix; an even prefix pairs with every previous odd one. While scanning we keep those two counters, add the matching count for the current prefix, then update. Reduce the answer modulo $10^9+7$.

We define an array $\textit{cnt}$ of length 2 as a counter, where $\textit{cnt}[0]$ and $\textit{cnt}[1]$ represent the number of subarrays with even and odd prefix sums, respectively. Initially, $\textit{cnt}[0] = 1$ and $\textit{cnt}[1] = 0$.

Next, we maintain the parity $s$ of the current prefix sum, initially $s = 0$.

Traverse the array $\textit{arr}$. For each element $x$, update $s$ to $(s + x) \mod 2$, add $\textit{cnt}[s \oplus 1]$ to the answer, and then increment $\textit{cnt}[s]$ by $1$.

After the traversal, we get the answer. Note the modulo operation for the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 数组"]) --> A["置奇偶前缀计数 cnt = [1, 0]，前缀奇偶 s = 0"]
    A --> B["遍历元素 x：更新 s = (s + x) % 2"]
    B --> C["累加异奇偶前缀个数 cnt[s ^ 1] 并取模"]
    C --> D["更新当前奇偶计数 cnt[s]++"]
    D --> B
    B --> Z(["返回和为奇数的子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1524 Number of Sub-arrays With Odd Sum.js](./1524%20Number%20of%20Sub-arrays%20With%20Odd%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function numOfSubarrays(arr) {
    const cnt = [
        1,
        0
    ];
    let ans = 0;
    let s = 0;
    const mod = 1e9 + 7;
    for (const x of arr){
        s = (s + x) % 2;
        ans = (ans + cnt[s ^ 1]) % mod;
        cnt[s]++;
    }
    return ans;
}
```

### Go

> 源码：[1524 Number of Sub-arrays With Odd Sum.go](./1524%20Number%20of%20Sub-arrays%20With%20Odd%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/description/

func numOfSubarrays(arr []int) (ans int) {
	cnt := [2]int{1, 0}
	s := 0
	const mod int = 1e9 + 7
	for _, x := range arr {
		s = (s + x) % 2
		ans = (ans + cnt[s^1]) % mod
		cnt[s]++
	}
	return
}
```

### Rust

> 源码：[1524 Number of Sub-arrays With Odd Sum.rs](./1524%20Number%20of%20Sub-arrays%20With%20Odd%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/description/

impl Solution {
    pub fn num_of_subarrays(arr: Vec<i32>) -> i32 {
        let mut cnt = [1, 0];
        let mut ans = 0;
        let mut s = 0;
        const MOD: i32 = 1_000_000_007;
        for &x in arr.iter() {
            s = (s + x) % 2;
            ans = (ans + cnt[(s ^ 1) as usize]) % MOD;
            cnt[s as usize] += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1524](https://leetcode.cn/problems/number-of-sub-arrays-with-odd-sum/description/) · [LeetCode #1524](https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/description/)。
