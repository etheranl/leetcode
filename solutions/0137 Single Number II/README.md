# [137. 只出现一次的数字 II (Single Number II)](https://leetcode.cn/problems/single-number-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/single-number-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/single-number-ii/description/) | 源码：[JavaScript](./137%20Single%20Number%20II.js) · [Go](./137%20Single%20Number%20II.go) · [Rust](./137%20Single%20Number%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> ，除某个元素仅出现 <strong>一次</strong> 外，其余每个元素都恰出现 <strong>三次 。</strong>请你找出并返回那个只出现了一次的元素。</p>

<p>你必须设计并实现线性时间复杂度的算法且使用常数级空间来解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,3,2]
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,0,1,0,1,99]
<strong>输出：</strong>99
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>nums</code> 中，除某个元素仅出现 <strong>一次</strong> 外，其余每个元素都恰出现 <strong>三次</strong></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 其余数出现三次、一个出现一次，异或不再直接可用，因为 $x\oplus x\oplus x=x$。进阶仍要常数空间。按位统计 $1$ 的个数再模 $3$，出现三次的位被清掉，余数即答案对应位。符号位单独处理以免溢出。

我们可以枚举每个二进制位 $i$，对于每个二进制位，我们统计所有数字在该二进制位上的和，如果该二进制位上的和能被 $3$ 整除，那么只出现一次的数字在该二进制位上为 $0$，否则为 $1$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组的长度和数组中元素的范围。

C++ 在处理符号位时直接加上 INT_MIN，避免对有符号整数进行可能溢出的左移。

## Solution Explanation (English)

### Solution 1: Bitwise Operation

> **Thinking**
>
> Numbers appear three times except one; XOR is no longer enough because $x\oplus x\oplus x=x$. The follow-up still wants constant space. Count $1$s per bit modulo $3$: bits from the triples vanish, and the remainder is the answer. The sign bit is handled separately to avoid overflow.

We can enumerate each binary bit $i$, and for each binary bit, we calculate the sum of all numbers on that bit. If the sum of the numbers on that bit can be divided by 3, then the number that only appears once on that bit is 0, otherwise it is 1.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array and the range of elements in the array, respectively.

The C++ implementation adds INT_MIN for the sign bit instead of left-shifting a signed integer into overflow.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化状态位掩码 ones = 0, twos = 0"]
    A --> B{"遍历数组元素 num"}
    B -->|"存在"| C["更新 ones = (ones ^ num) & ~twos"]
    C --> D["更新 twos = (twos ^ num) & ~ones"]
    D --> B
    B -->|"遍历结束"| E["出现三次的数字状态归零抵消"]
    E --> Z(["返回仅出现一次的 ones"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[137 Single Number II.js](./137%20Single%20Number%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/single-number-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  let ones = 0, twos = 0;
  for (const num of nums) {
    ones = (ones ^ num) & ~twos;
    twos = (twos ^ num) & ~ones;
  }
  return ones;
};
```

### Go

> 源码：[137 Single Number II.go](./137%20Single%20Number%20II.go)

```go
// @desc see:https://leetcode.com/problems/single-number-ii/description/

func singleNumber(nums []int) int {
	ans := int32(0)
	for i := 0; i < 32; i++ {
		cnt := int32(0)
		for _, num := range nums {
			cnt += int32(num) >> i & 1
		}
		cnt %= 3
		ans |= cnt << i
	}
	return int(ans)
}
```

### Rust

> 源码：[137 Single Number II.rs](./137%20Single%20Number%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/single-number-ii/description/

impl Solution {
    pub fn single_number(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for i in 0..32 {
            let cnt = nums.iter().map(|num| (num >> i) & 1).sum::<i32>();
            ans |= cnt % 3 << i;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #137](https://leetcode.cn/problems/single-number-ii/description/) · [LeetCode #137](https://leetcode.com/problems/single-number-ii/description/)。
