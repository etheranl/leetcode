# [136. 只出现一次的数字 (Single Number)](https://leetcode.cn/problems/single-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/single-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/single-number/description/) | 源码：[JavaScript](./136%20Single%20Number.js) · [Go](./136%20Single%20Number.go) · [Rust](./136%20Single%20Number.rs)

## 题目描述

<p>给你一个 <strong>非空</strong> 整数数组 <code>nums</code> ，除了某个元素只出现一次以外，其余每个元素均出现两次。找出那个只出现了一次的元素。</p>

<p>你必须设计并实现线性时间复杂度的算法来解决此问题，且该算法只使用常量额外空间。</p>

<div class="original__bRMd">
<div>
<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums = [2,2,1]</p>

<p><strong>输出：</strong>1</p>
</div>

<p><strong class="example">示例 2 ：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums = [4,1,2,1,2]</p>

<p><strong>输出：</strong>4</p>
</div>

<p><strong class="example">示例 3 ：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums = [1]</p>

<p><strong>输出：</strong>1</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-3 * 10<sup>4</sup> &lt;= nums[i] &lt;= 3 * 10<sup>4</sup></code></li>
	<li>除了某个元素只出现一次以外，其余每个元素均出现两次。</li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 其余数出现两次、一个出现一次，要求线性时间、常数空间。哈希计数空间是 $O(n)$。异或满足 $x\oplus x=0$、 $x\oplus 0=x$ 且可交换，全部异或后成对的数消掉，剩下即只出现一次的那个。

异或运算的性质：

- 任何数和 $0$ 做异或运算，结果仍然是原来的数，即 $x \oplus 0 = x$；
- 任何数和其自身做异或运算，结果是 $0$，即 $x \oplus x = 0$；

我们对该数组所有元素进行异或运算，结果就是那个只出现一次的数字。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bitwise Operation

> **Thinking**
>
> Every number appears twice except one; we need linear time and constant space. A frequency map uses $O(n)$ space. XOR has $x\oplus x=0$, $x\oplus 0=x$, and is commutative, so pairing cancels and the leftover is the unique number.

The XOR operation has the following properties:

- Any number XOR 0 is still the original number, i.e., $x \oplus 0 = x$;
- Any number XOR itself is 0, i.e., $x \oplus x = 0$;

Performing XOR operation on all elements in the array will result in the number that only appears once.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化异或累加器 ans = 0"]
    A --> B{"遍历数组元素 num"}
    B -->|"存在"| C["执行异或 ans ^= num 抵消成对数字"]
    C --> B
    B -->|"遍历结束"| Z(["返回唯一出现一次的 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[136 Single Number.js](./136%20Single%20Number.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc https://leetcode.com/problems/single-number/
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  let result = 0;
  nums.forEach((num) => {
    result ^= num
  })
  return result
}


console.log(singleNumber([2, 1, 2, 1, 3]));
```

### Go

> 源码：[136 Single Number.go](./136%20Single%20Number.go)

```go
// @desc see:https://leetcode.com/problems/single-number/description/

func singleNumber(nums []int) (ans int) {
	for _, v := range nums {
		ans ^= v
	}
	return
}
```

### Rust

> 源码：[136 Single Number.rs](./136%20Single%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/single-number/description/

impl Solution {
    pub fn single_number(nums: Vec<i32>) -> i32 {
        nums.into_iter().reduce(|r, v| r ^ v).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #136](https://leetcode.cn/problems/single-number/description/) · [LeetCode #136](https://leetcode.com/problems/single-number/description/)。
