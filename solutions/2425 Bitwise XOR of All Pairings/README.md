# [2425. 所有数对的异或和 (Bitwise XOR of All Pairings)](https://leetcode.cn/problems/bitwise-xor-of-all-pairings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/bitwise-xor-of-all-pairings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bitwise-xor-of-all-pairings/description/) | 源码：[JavaScript](./2425%20Bitwise%20XOR%20of%20All%20Pairings.js) · [Go](./2425%20Bitwise%20XOR%20of%20All%20Pairings.go) · [Rust](./2425%20Bitwise%20XOR%20of%20All%20Pairings.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，两个数组都只包含非负整数。请你求出另外一个数组&nbsp;<code>nums3</code>&nbsp;，包含 <code>nums1</code>&nbsp;和 <code>nums2</code>&nbsp;中 <strong>所有数对</strong>&nbsp;的异或和（<code>nums1</code>&nbsp;中每个整数都跟 <code>nums2</code>&nbsp;中每个整数 <strong>恰好</strong>&nbsp;匹配一次）。</p>

<p>请你返回 <code>nums3</code>&nbsp;中所有整数的 <strong>异或和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [2,1,3], nums2 = [10,2,5,0]
<b>输出：</b>13
<strong>解释：</strong>
一个可能的 nums3 数组是 [8,0,7,2,11,3,4,1,9,1,6,3] 。
所有这些数字的异或和是 13 ，所以我们返回 13 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [1,2], nums2 = [3,4]
<b>输出：</b>0
<strong>解释：</strong>
所有数对异或和的结果分别为 nums1[0] ^ nums2[0] ，nums1[0] ^ nums2[1] ，nums1[1] ^ nums2[0] 和 nums1[1] ^ nums2[1] 。
所以，一个可能的 nums3 数组是 [2,5,1,6] 。
2 ^ 5 ^ 1 ^ 6 = 0 ，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums2[j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯 + 位运算

> **思考**
>
> 笛卡尔积有 $mn$ 个异或， $m,n \le 10^5$ 不能枚举。同一数异或偶数次抵消、奇数次保留，故 $\textit{nums1}[i]$ 对答案的贡献取决于 $n$ 的奇偶。
>
> 若 $n$ 为奇数，则 $\textit{nums1}$ 的全体异或进入答案；若 $m$ 为奇数，则 $\textit{nums2}$ 的全体异或进入答案。二者再异或即为配对异或的总结果。

由于数组的每个元素都会与另一个数组的每个元素进行异或，我们知道，同一个数异或两次，结果不变，即 $a \oplus a = 0$。因此，我们只需要统计数组的长度，就能知道每个元素与另一个数组的每个元素进行异或的次数。

如果 $\textit{nums2}$ 数组长度为奇数，那么相当于 $\textit{nums1}$ 中每个元素都与 $\textit{nums2}$ 中的每个元素进行了奇数次异或，因此 $\textit{nums1}$ 数组的最终异或结果即为 $\textit{nums1}$ 数组的所有元素异或的结果。如果为偶数，那么相当于 $\textit{nums1}$ 中每个元素都与 $\textit{nums2}$ 中的每个元素进行了偶数次异或，因此 $\textit{nums1}$ 数组的最终异或结果为 0。

同理，我们可以得知 $\textit{nums2}$ 数组的最终异或结果。

最终把两个异或结果再异或一次，即可得到最终结果。

时间复杂度 $O(m+n)$。其中 $m$ 和 $n$ 分别为数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Quick Thinking + Bit Manipulation

> **Thinking**
>
> The Cartesian XOR has $mn$ terms; $m,n\le 10^5$ forbids enumeration. A value XOR-ed an even number of times vanishes, so $\textit{nums1}[i]$ survives iff $n$ is odd.
>
> If $n$ is odd, XOR all of $\textit{nums1}$ into the answer; if $m$ is odd, XOR all of $\textit{nums2}$. The combination is the XOR of every pairing.

Since each element of the array will be XORed with each element of another array, we know that the result remains the same when the same number is XORed twice, i.e., $a \oplus a = 0$. Therefore, we only need to count the length of the array to know how many times each element is XORed with each element of another array.

If the length of the $\textit{nums2}$ array is odd, it means that each element in $\textit{nums1}$ has been XORed an odd number of times with each element in $\textit{nums2}$, so the final XOR result of the $\textit{nums1}$ array is the XOR result of all elements in the $\textit{nums1}$ array. If it is even, it means that each element in $\textit{nums1}$ has been XORed an even number of times with each element in $\textit{nums2}$, so the final XOR result of the $\textit{nums1}$ array is 0.

Similarly, we can know the final XOR result of the $\textit{nums2}$ array.

Finally, XOR the two results again to get the final result.

The time complexity is $O(m+n)$, where $m$ and $n$ are the lengths of the $\textit{nums1}$ and $\textit{nums2}$ arrays, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["初始化异或结果 ans = 0"]
    A --> B{"nums2 长度为奇数?"}
    B -->|"是"| C["将 nums1 所有元素异或入 ans"]
    B -->|"否"| D["nums1 贡献偶次相互抵消"]
    C --> E{"nums1 长度为奇数?"}
    D --> E
    E -->|"是"| F["将 nums2 所有元素异或入 ans"]
    E -->|"否"| Z(["返回总异或和 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2425 Bitwise XOR of All Pairings.js](./2425%20Bitwise%20XOR%20of%20All%20Pairings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bitwise-xor-of-all-pairings/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function xorAllNums(nums1, nums2) {
    let ans = 0;
    if (nums2.length % 2 != 0) {
        ans ^= nums1.reduce((a, c)=>a ^ c, 0);
    }
    if (nums1.length % 2 != 0) {
        ans ^= nums2.reduce((a, c)=>a ^ c, 0);
    }
    return ans;
}
```

### Go

> 源码：[2425 Bitwise XOR of All Pairings.go](./2425%20Bitwise%20XOR%20of%20All%20Pairings.go)

```go
// @desc see:https://leetcode.com/problems/bitwise-xor-of-all-pairings/description/

func xorAllNums(nums1 []int, nums2 []int) int {
	ans := 0
	if len(nums2)%2 == 1 {
		for _, v := range nums1 {
			ans ^= v
		}
	}
	if len(nums1)%2 == 1 {
		for _, v := range nums2 {
			ans ^= v
		}
	}
	return ans
}
```

### Rust

> 源码：[2425 Bitwise XOR of All Pairings.rs](./2425%20Bitwise%20XOR%20of%20All%20Pairings.rs)

```rust
// @desc see:https://leetcode.com/problems/bitwise-xor-of-all-pairings/description/

impl Solution {
    fn reduce_xor(init: i32, nums: &[i32]) -> i32 {
        nums.iter().fold(init, |xor, value| xor ^ value)
    }

    pub fn xor_all_nums(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let (init, nums) = match (nums1.len().is_multiple_of(2), nums2.len().is_multiple_of(2)) {
            (false, false) => (Self::reduce_xor(0, &nums1), &nums2),
            (false, true) => (0, &nums2),
            (true, false) => (0, &nums1),
            (true, true) => return 0,
        };

        Self::reduce_xor(init, nums)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2425](https://leetcode.cn/problems/bitwise-xor-of-all-pairings/description/) · [LeetCode #2425](https://leetcode.com/problems/bitwise-xor-of-all-pairings/description/)。
