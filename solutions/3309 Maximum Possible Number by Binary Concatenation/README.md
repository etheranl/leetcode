# [3309. 连接二进制表示可形成的最大数值 (Maximum Possible Number by Binary Concatenation)](https://leetcode.cn/problems/maximum-possible-number-by-binary-concatenation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-possible-number-by-binary-concatenation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/description/) | 源码：[JavaScript](./3309%20Maximum%20Possible%20Number%20by%20Binary%20Concatenation.js) · [Go](./3309%20Maximum%20Possible%20Number%20by%20Binary%20Concatenation.go) · [Rust](./3309%20Maximum%20Possible%20Number%20by%20Binary%20Concatenation.rs)

## 题目描述

<p>给你一个长度为 <code>3</code> 的整数数组 <code>nums</code>。</p>

<p>现以某种顺序<strong> 连接 </strong>数组 <code>nums</code> 中所有元素的 <strong>二进制表示</strong> ，请你返回可以由这种方法形成的 <strong>最大 </strong>数值。</p>

<p><strong>注意</strong> 任何数字的二进制表示<em> </em><strong>不含</strong><em> </em>前导零。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出:</strong> 30</p>

<p><strong>解释:</strong></p>

<p>按照顺序 <code>[3, 1, 2]</code> 连接数字的二进制表示，得到结果 <code>"11110"</code>，这是 30 的二进制表示。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,8,16]</span></p>

<p><strong>输出:</strong> 1296</p>

<p><strong>解释:</strong></p>

<p>按照顺序 <code>[2, 8, 16]</code> 连接数字的二进制表述，得到结果 <code>"10100010000"</code>，这是 1296 的二进制表示。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>nums.length == 3</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 127</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 数组恰有三个数，全排列只有 $6$ 种，枚举拼接顺序的代价可忽略。
>
> 二进制拼接后的十进制值随位串字典序单调，无需额外比较规则。
>
> 对每种排列将各位的二进制无前导零拼接，再按二进制解析取最大值。

根据题目描述，数组 $\textit{nums}$ 的长度为 $3$，我们可以枚举 $\textit{nums}$ 的全排列，一共有 $3! = 6$ 种排列方式，然后将排列后的数组中的元素转换为二进制字符串，再将这些二进制字符串连接起来，最后将连接后的二进制字符串转换为十进制数，取最大值即可。

时间复杂度 $O(\log M)$，空间复杂度 $O(1)$。其中 $M$ 表示 $\textit{nums}$ 中的元素的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The array has exactly three numbers, so there are only $6$ permutations to try.
>
> The integer value of a concatenation is determined by the concatenated bit string; no extra tie-break is needed.
>
> For each permutation we join the numbers' binary representations and parse the result as a binary integer, keeping the maximum.

According to the problem description, the length of the array $\textit{nums}$ is $3$. We can enumerate all permutations of $\textit{nums}$, which has $3! = 6$ permutations. Then, we convert the elements of the permuted array into binary strings, concatenate these binary strings, and finally convert the concatenated binary string into a decimal number to get the maximum value.

The time complexity is $O(\log M)$, and the space complexity is $O(1)$, where $M$ represents the maximum value of the elements in $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含 3 个整数的 nums"]) --> A["将三个数转为无前导零二进制字符串"]
    A --> B["枚举 0, 1, 2 的全部 6 种排列 (i, j, k)"]
    B --> C["按排列顺序拼接三段二进制位串"]
    C --> D["将拼接串按二进制解析为十进制整数"]
    D --> E["更新最大数值 ans = max(ans, val)"]
    E --> B
    B --> Z(["返回 6 种排列中的最大值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3309 Maximum Possible Number by Binary Concatenation.js](./3309%20Maximum%20Possible%20Number%20by%20Binary%20Concatenation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxGoodNumber(nums) {
    const f = (i, j, k)=>{
        const a = nums[i].toString(2);
        const b = nums[j].toString(2);
        const c = nums[k].toString(2);
        const res = parseInt(a + b + c, 2);
        return res;
    };
    let ans = f(0, 1, 2);
    ans = Math.max(ans, f(0, 2, 1));
    ans = Math.max(ans, f(1, 0, 2));
    ans = Math.max(ans, f(1, 2, 0));
    ans = Math.max(ans, f(2, 0, 1));
    ans = Math.max(ans, f(2, 1, 0));
    return ans;
}
```

### Go

> 源码：[3309 Maximum Possible Number by Binary Concatenation.go](./3309%20Maximum%20Possible%20Number%20by%20Binary%20Concatenation.go)

```go
// @desc see:https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/description/

func maxGoodNumber(nums []int) int {
	f := func(i, j, k int) int {
		a := strconv.FormatInt(int64(nums[i]), 2)
		b := strconv.FormatInt(int64(nums[j]), 2)
		c := strconv.FormatInt(int64(nums[k]), 2)
		res, _ := strconv.ParseInt(a+b+c, 2, 64)
		return int(res)
	}
	ans := f(0, 1, 2)
	ans = max(ans, f(0, 2, 1))
	ans = max(ans, f(1, 0, 2))
	ans = max(ans, f(1, 2, 0))
	ans = max(ans, f(2, 0, 1))
	ans = max(ans, f(2, 1, 0))
	return ans
}
```

### Rust

> 源码：[3309 Maximum Possible Number by Binary Concatenation.rs](./3309%20Maximum%20Possible%20Number%20by%20Binary%20Concatenation.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/description/

impl Solution {
    fn concat(x: u32, y: u32) -> u32 {
        (x << (32 - y.leading_zeros())) | y
    }

    pub fn max_good_number(nums: Vec<i32>) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        nums.sort_unstable_by(|&lhs, &rhs| Self::concat(rhs, lhs).cmp(&Self::concat(lhs, rhs)));

        nums.iter().copied().fold(0, Self::concat).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3309](https://leetcode.cn/problems/maximum-possible-number-by-binary-concatenation/description/) · [LeetCode #3309](https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/description/)。
