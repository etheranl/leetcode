# [1295. 统计位数为偶数的数字 (Find Numbers with Even Number of Digits)](https://leetcode.cn/problems/find-numbers-with-even-number-of-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-numbers-with-even-number-of-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/description/) | 源码：[JavaScript](./1295%20Find%20Numbers%20with%20Even%20Number%20of%20Digits.js) · [Go](./1295%20Find%20Numbers%20with%20Even%20Number%20of%20Digits.go) · [Rust](./1295%20Find%20Numbers%20with%20Even%20Number%20of%20Digits.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>，请你返回其中包含&nbsp;<strong>偶数</strong>&nbsp;个数位的数字的个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [12,345,2,6,7896]
<strong>输出：</strong>2
<strong>解释：
</strong>12 是 2 位数字（位数为偶数）&nbsp;
345 是 3 位数字（位数为奇数）&nbsp;&nbsp;
2 是 1 位数字（位数为奇数）&nbsp;
6 是 1 位数字 位数为奇数）&nbsp;
7896 是 4 位数字（位数为偶数）&nbsp;&nbsp;
因此只有 12 和 7896 是位数为偶数的数字
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [555,901,482,1771]
<strong>输出：</strong>1 
<strong>解释： </strong>
只有 1771 是位数为偶数的数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n \le 500$，把每个数转成十进制字符串看长度奇偶即可。位数也可反复除 $10$ 得到，字符串写法更短。

我们遍历数组 $\textit{nums}$ 中的每个元素，对于当前遍历到的元素 $x$，我们直接将其转换为字符串，然后判断其长度是否为偶数即可。若是则将答案加一。

遍历结束后，我们返回答案即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> With $n \le 500$ we convert each number to a decimal string and test the length's parity. Repeated division by $10$ also counts digits; the string form is shorter.

We traverse each element $x$ in the array $\textit{nums}$. For the current element $x$, we directly convert it to a string and then check if its length is even. If it is, we increment the answer by one.

After the traversal is complete, we return the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value of the elements in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化偶数位数计数 ans = 0"]
    A --> B["遍历数组元素 x"]
    B --> C["将 x 转为十进制字符串求长度 len"]
    C --> D{"len % 2 = 0?"}
    D -->|"是"| E["计数 ans 加 1"]
    D -->|"否"| B
    E --> B
    B -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1295 Find Numbers with Even Number of Digits.js](./1295%20Find%20Numbers%20with%20Even%20Number%20of%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-numbers-with-even-number-of-digits/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findNumbers = function (nums) {
    return nums.filter(x => x.toString().length % 2 === 0).length;
};
```

### Go

> 源码：[1295 Find Numbers with Even Number of Digits.go](./1295%20Find%20Numbers%20with%20Even%20Number%20of%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/find-numbers-with-even-number-of-digits/description/

func findNumbers(nums []int) (ans int) {
	for _, x := range nums {
		if len(strconv.Itoa(x))%2 == 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1295 Find Numbers with Even Number of Digits.rs](./1295%20Find%20Numbers%20with%20Even%20Number%20of%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/find-numbers-with-even-number-of-digits/description/

impl Solution {
    pub fn find_numbers(nums: Vec<i32>) -> i32 {
        nums.iter()
            .filter(|&x| x.to_string().len() % 2 == 0)
            .count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1295](https://leetcode.cn/problems/find-numbers-with-even-number-of-digits/description/) · [LeetCode #1295](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/description/)。
