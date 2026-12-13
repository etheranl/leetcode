# [989. 数组形式的整数加法 (Add to Array-Form of Integer)](https://leetcode.cn/problems/add-to-array-form-of-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/add-to-array-form-of-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-to-array-form-of-integer/description/) | 源码：[JavaScript](./989%20Add%20to%20Array-Form%20of%20Integer.js) · [Go](./989%20Add%20to%20Array-Form%20of%20Integer.go) · [Rust](./989%20Add%20to%20Array-Form%20of%20Integer.rs)

## 题目描述

<p>整数的 <strong>数组形式</strong> &nbsp;<code>num</code>&nbsp;是按照从左到右的顺序表示其数字的数组。</p>

<ul>
	<li>例如，对于 <code>num = 1321</code> ，数组形式是 <code>[1,3,2,1]</code> 。</li>
</ul>

<p>给定 <code>num</code> ，整数的 <strong>数组形式</strong> ，和整数 <code>k</code> ，返回 <em>整数 <code>num + k</code> 的 <strong>数组形式</strong></em> 。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = [1,2,0,0], k = 34
<strong>输出：</strong>[1,2,3,4]
<strong>解释：</strong>1200 + 34 = 1234
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = [2,7,4], k = 181
<strong>输出：</strong>[4,5,5]
<strong>解释：</strong>274 + 181 = 455
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = [2,1,5], k = 806
<strong>输出：</strong>[1,0,2,1]
<strong>解释：</strong>215 + 806 = 1021
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= num[i] &lt;= 9</code></li>
	<li><code>num</code>&nbsp;不包含任何前导零，除了零本身</li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组表示的整数加上 $k$，需处理进位。从最低位起把 $k$ 加到当前位，用除法留下进位继续，直到数组与 $k$ 都耗尽。结果先低后高，最后反转。

我们可以从数组的最后一位开始，将数组的每一位与 $k$ 相加，然后将 $k$ 除以 $10$，并将余数作为当前位的值，将商作为进位。一直循环，直到数组遍历完并且 $k = 0$。最后将答案数组反转即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 表示 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Add $k$ to an integer stored as an array of digits, including carries. From the least digit, add $k$ into the current place, keep the carry by division, and continue until both the array and $k$ are exhausted. Digits come out low to high and are reversed at the end.

We can start from the last digit of the array and add each digit of the array to $k$. Then, divide $k$ by $10$, and use the remainder as the current digit's value, with the quotient as the carry. Continue this process until the array is fully traversed and $k = 0$. Finally, reverse the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 num 与整数 k"]) --> A["令指针 i = num.length - 1"]
    A --> B{"i ≥ 0 或 k 大于 0?"}
    B -->|"否"| F(["反转 ans 并返回"])
    B -->|"是"| C["若 i ≥ 0 则 k += num[i]"]
    C --> D["将 k % 10 追加到 ans"]
    D --> E["更新 k = floor(k / 10) 且 i--"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[989 Add to Array-Form of Integer.js](./989%20Add%20to%20Array-Form%20of%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-to-array-form-of-integer/description/
 */

/**
 * @param {number[]} num
 * @param {number} k
 * @return {number[]}
 */
function addToArrayForm(num, k) {
    const ans = [];
    for(let i = num.length - 1; i >= 0 || k > 0; --i){
        k += i >= 0 ? num[i] : 0;
        ans.push(k % 10);
        k = Math.floor(k / 10);
    }
    return ans.reverse();
}
```

### Go

> 源码：[989 Add to Array-Form of Integer.go](./989%20Add%20to%20Array-Form%20of%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/add-to-array-form-of-integer/description/

func addToArrayForm(num []int, k int) (ans []int) {
	for i := len(num) - 1; i >= 0 || k > 0; i-- {
		if i >= 0 {
			k += num[i]
		}
		ans = append(ans, k%10)
		k /= 10
	}
	slices.Reverse(ans)
	return
}
```

### Rust

> 源码：[989 Add to Array-Form of Integer.rs](./989%20Add%20to%20Array-Form%20of%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/add-to-array-form-of-integer/description/

impl Solution {
    pub fn add_to_array_form(num: Vec<i32>, k: i32) -> Vec<i32> {
        let mut ans = Vec::new();
        let mut k = k;
        let mut i = num.len() as i32 - 1;

        while i >= 0 || k > 0 {
            if i >= 0 {
                k += num[i as usize];
            }
            ans.push(k % 10);
            k /= 10;
            i -= 1;
        }

        ans.reverse();
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #989](https://leetcode.cn/problems/add-to-array-form-of-integer/description/) · [LeetCode #989](https://leetcode.com/problems/add-to-array-form-of-integer/description/)。
