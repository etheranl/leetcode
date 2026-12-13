# [2917. 找出数组中的 K-or 值 (Find the K-or of an Array)](https://leetcode.cn/problems/find-the-k-or-of-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-k-or-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-k-or-of-an-array/description/) | 源码：[JavaScript](./2917%20Find%20the%20K-or%20of%20an%20Array.js) · [Go](./2917%20Find%20the%20K-or%20of%20an%20Array.go) · [Rust](./2917%20Find%20the%20K-or%20of%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。让我们通过扩展标准的按位或来介绍 <strong>K-or</strong> 操作。在 K-or 操作中，如果在 <code>nums</code> 中，至少存在 <code>k</code> 个元素的第 <code>i</code> 位值为 1 ，那么 K-or 中的第 <code>i</code> 位的值是 1 。</p>

<p>返回 <code>nums</code> 的 <strong>K-or</strong> 值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,12,9,8,9,15], k = 4
<strong>输出：</strong>9
<strong>解释：</strong>
用二进制表示 numbers：
</pre>

<table style="text-indent:10px; margin-bottom=20px;">
	<tbody>
		<tr>
			<th><b>Number</b></th>
			<th>Bit 3</th>
			<th>Bit 2</th>
			<th>Bit 1</th>
			<th>Bit 0</th>
		</tr>
		<tr>
			<td><b>7</b></td>
			<td>0</td>
			<td>1</td>
			<td>1</td>
			<td>1</td>
		</tr>
		<tr>
			<td><b>12</b></td>
			<td>1</td>
			<td>1</td>
			<td>0</td>
			<td>0</td>
		</tr>
		<tr>
			<td><b>9</b></td>
			<td>1</td>
			<td>0</td>
			<td>0</td>
			<td>1</td>
		</tr>
		<tr>
			<td><b>8</b></td>
			<td>1</td>
			<td>0</td>
			<td>0</td>
			<td>0</td>
		</tr>
		<tr>
			<td><b>9</b></td>
			<td>1</td>
			<td>0</td>
			<td>0</td>
			<td>1</td>
		</tr>
		<tr>
			<td><b>15</b></td>
			<td>1</td>
			<td>1</td>
			<td>1</td>
			<td>1</td>
		</tr>
		<tr>
			<td><b>Result = 9</b></td>
			<td>1</td>
			<td>0</td>
			<td>0</td>
			<td>1</td>
		</tr>
	</tbody>
</table>

<pre>
位 0 在 7, 9, 9, 15 中为 1。位 3 在 12, 9, 8, 9, 15 中为 1。 只有位 0 和 3 满足。结果是 (1001)<sub>2</sub> = 9。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,12,1,11,4,5], k = 6
<strong>输出：</strong>0
<strong>解释：</strong>没有位在所有 6 个数字中都为 1，如 k = 6 所需要的。所以，答案为 0。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,8,5,9,11,6,8], k = 1
<strong>输出：</strong>15
<strong>解释：</strong>因为 k == 1 ，数组的 1-or 等于其中所有元素按位或运算的结果。因此，答案为 10 OR 8 OR 5 OR 9 OR 11 OR 6 OR 8 = 15 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>31</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> K-or 在第 $i$ 位为 $1$ 当且仅当至少 $k$ 个数该位为 $1$，各位独立。 $\textit{nums}[i] < 2^{31}$，枚举 $32$ 位即可。
>
> 对每一位统计 $1$ 的个数，达到 $k$ 则把该位置入答案。 $n \le 50$，无需位运算加速以外的结构。

我们可以在 $[0, 32)$ 范围内枚举每一位 $i$，统计数组 $\textit{nums}$ 有多少个数的第 $i$ 位为 $1$，记为 $\textit{cnt}$。如果 $\textit{cnt} \ge k$，那么我们就将 $2^i$ 次方加到答案中。

枚举结束后，返回答案即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度以及 $\textit{nums}$ 的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Bit $i$ of the K-or is $1$ iff at least $k$ numbers have that bit set; bits are independent. Values are below $2^{31}$, so $32$ bits suffice.
>
> Count ones on each bit and OR $2^i$ into the answer when the count is at least $k$. $n \le 50$ needs no extra structure.

We can enumerate each bit $i$ in the range $[0, 32)$, and count the number of numbers in the array $\textit{nums}$ whose $i$-th bit is $1$, denoted as $\textit{cnt}$. If $\textit{cnt} \ge k$, we add $2^i$ to the answer.

After the enumeration, we return the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["初始化 ans=0 并枚举比特位 i=0..31"]
    A --> B["统计 nums 中第 i 位为 1 的个数 cnt"]
    B --> C{"cnt ≥ k?"}
    C -->|"是"| D["将第 i 位置入答案 ans |= 1 左移 i"]
    C -->|"否"| E["继续检查下一比特位"]
    D --> E
    E --> Z(["所有位检查完毕返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2917 Find the K-or of an Array.js](./2917%20Find%20the%20K-or%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-k-or-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function findKOr(nums, k) {
    let ans = 0;
    for(let i = 0; i < 32; ++i){
        let cnt = 0;
        for (const x of nums){
            cnt += x >> i & 1;
        }
        if (cnt >= k) {
            ans |= 1 << i;
        }
    }
    return ans;
}
```

### Go

> 源码：[2917 Find the K-or of an Array.go](./2917%20Find%20the%20K-or%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-k-or-of-an-array/description/

func findKOr(nums []int, k int) (ans int) {
	for i := 0; i < 32; i++ {
		cnt := 0
		for _, x := range nums {
			cnt += (x >> i & 1)
		}
		if cnt >= k {
			ans |= 1 << i
		}
	}
	return
}
```

### Rust

> 源码：[2917 Find the K-or of an Array.rs](./2917%20Find%20the%20K-or%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-k-or-of-an-array/description/

impl Solution {
    pub fn find_k_or(nums: Vec<i32>, k: i32) -> i32 {
        (0..32_u8).fold(0, |result, i| {
            result | (i32::from(nums.iter().filter(|&&num| (num & (1 << i)) != 0).count() as u8 >= k as u8) << i)
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2917](https://leetcode.cn/problems/find-the-k-or-of-an-array/description/) · [LeetCode #2917](https://leetcode.com/problems/find-the-k-or-of-an-array/description/)。
