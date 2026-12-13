# [3653. 区间乘法查询后的异或 I (XOR After Range Multiplication Queries I)](https://leetcode.cn/problems/xor-after-range-multiplication-queries-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`分治`、`前缀和`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/xor-after-range-multiplication-queries-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/xor-after-range-multiplication-queries-i/description/) | 源码：[JavaScript](./3653%20XOR%20After%20Range%20Multiplication%20Queries%20I.js) · [Go](./3653%20XOR%20After%20Range%20Multiplication%20Queries%20I.go) · [Rust](./3653%20XOR%20After%20Range%20Multiplication%20Queries%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个大小为 <code>q</code> 的二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>, v<sub>i</sub>]</code>。</p>

<p>对于每个查询，按以下步骤执行操作：</p>

<ul>
	<li>设定 <code>idx = l<sub>i</sub></code>。</li>
	<li>当 <code>idx &lt;= r<sub>i</sub></code> 时：
	<ul>
		<li>更新：<code>nums[idx] = (nums[idx] * v<sub>i</sub>) % (10<sup>9</sup> + 7)</code></li>
		<li>将 <code>idx += k<sub>i</sub></code>。</li>
	</ul>
	</li>
</ul>

<p>在处理完所有查询后，返回数组 <code>nums</code> 中所有元素的&nbsp;<strong>按位异或&nbsp;</strong>结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], queries = [[0,2,1,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>唯一的查询 <code>[0, 2, 1, 4]</code> 将下标&nbsp;0 到下标&nbsp;2 的每个元素乘以 4。</li>
	<li>数组从 <code>[1, 1, 1]</code> 变为 <code>[4, 4, 4]</code>。</li>
	<li>所有元素的异或为 <code>4 ^ 4 ^ 4 = 4</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,1,5,4], queries = [[1,4,2,3],[0,2,1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">31</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个查询 <code>[1, 4, 2, 3]</code> 将下标&nbsp;1 和 3 的元素乘以 3，数组变为 <code>[2, 9, 1, 15, 4]</code>。</li>
	<li>第二个查询 <code>[0, 2, 1, 2]</code> 将下标&nbsp;0、1 和 2 的元素乘以 2，数组变为 <code>[4, 18, 2, 15, 4]</code>。</li>
	<li>所有元素的异或为 <code>4 ^ 18 ^ 2 ^ 15 ^ 4 = 31</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= q == queries.length &lt;= 10<sup>3</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= v<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n,q\le 10^3$，每个询问沿步长 $k$ 把 $[l,r]$ 上的元素乘 $v$。直接模拟的代价约为 $O(q n/k)$，最坏可接受。
>
> 按询问逐个更新 $\textit{nums}[\textit{idx}]=\textit{nums}[\textit{idx}]\cdot v\bmod (10^9+7)$，最后对全数组求异或。
>
> 规模更小的版本无需分块；同系列 II 才需要按步长分类。

我们可以直接模拟题目中的操作，遍历每个查询并更新数组 $\textit{nums}$ 中的对应元素。最后计算数组中所有元素的按位异或结果并返回。

时间复杂度 $O(q \frac{n}{k})$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $q$ 是查询的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> With $n,q\le 10^3$, each query multiplies every $k$-stride index in $[l,r]$ by $v$. Direct simulation costs about $O(q n/k)$ and fits the limits.
>
> Apply $\textit{nums}[\textit{idx}]=\textit{nums}[\textit{idx}]\cdot v\bmod (10^9+7)$ per query, then XOR the array.
>
> This smaller variant needs no blocking; the follow-up II classifies queries by stride.

We can directly simulate the operations described in the problem by iterating through each query and updating the corresponding elements in the array $\textit{nums}$. Finally, we calculate the bitwise XOR of all elements in the array and return the result.

The time complexity is $O(q \frac{n}{k})$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$ and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["遍历每条查询 [l, r, k, v]"]
    A --> B["沿步长 k 遍历下标 idx = l, l+k ... ≤ r"]
    B --> C["更新 nums[idx] = nums[idx] × v mod (10^9+7)"]
    C --> D{"全部查询处理完毕?"}
    D -->|"否"| A
    D -->|"是"| E["对 nums 所有元素求按位异或"]
    E --> Z(["返回异或结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3653 XOR After Range Multiplication Queries I.js](./3653%20XOR%20After%20Range%20Multiplication%20Queries%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
function xorAfterQueries(nums, queries) {
    const mod = 1e9 + 7;
    for (const [l, r, k, v] of queries){
        for(let idx = l; idx <= r; idx += k){
            nums[idx] = nums[idx] * v % mod;
        }
    }
    return nums.reduce((acc, x)=>acc ^ x, 0);
}
```

### Go

> 源码：[3653 XOR After Range Multiplication Queries I.go](./3653%20XOR%20After%20Range%20Multiplication%20Queries%20I.go)

```go
// @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-i/description/

func xorAfterQueries(nums []int, queries [][]int) int {
	const mod = int(1e9 + 7)
	for _, q := range queries {
		l, r, k, v := q[0], q[1], q[2], q[3]
		for idx := l; idx <= r; idx += k {
			nums[idx] = nums[idx] * v % mod
		}
	}
	ans := 0
	for _, x := range nums {
		ans ^= x
	}
	return ans
}
```

### Rust

> 源码：[3653 XOR After Range Multiplication Queries I.rs](./3653%20XOR%20After%20Range%20Multiplication%20Queries%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-i/description/

impl Solution {
    pub fn xor_after_queries(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        let modv: i64 = 1_000_000_007;
        for q in queries {
            let (l, r, k, v) = (q[0] as usize, q[1] as usize, q[2] as usize, q[3] as i64);
            let mut idx = l;
            while idx <= r {
                nums[idx] = ((nums[idx] as i64 * v) % modv) as i32;
                idx += k;
            }
        }
        let mut ans = 0;
        for x in nums {
            ans ^= x;
        }
        return ans;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3653](https://leetcode.cn/problems/xor-after-range-multiplication-queries-i/description/) · [LeetCode #3653](https://leetcode.com/problems/xor-after-range-multiplication-queries-i/description/)。
