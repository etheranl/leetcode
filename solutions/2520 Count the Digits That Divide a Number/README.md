# [2520. 统计能整除数字的位数 (Count the Digits That Divide a Number)](https://leetcode.cn/problems/count-the-digits-that-divide-a-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-digits-that-divide-a-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/) | 源码：[JavaScript](./2520%20Count%20the%20Digits%20That%20Divide%20a%20Number.js) · [Go](./2520%20Count%20the%20Digits%20That%20Divide%20a%20Number.go) · [Rust](./2520%20Count%20the%20Digits%20That%20Divide%20a%20Number.rs)

## 题目描述

<p>给你一个整数 <code>num</code> ，返回 <code>num</code> 中能整除 <code>num</code> 的数位的数目。</p>

<p>如果满足&nbsp;<code>nums % val == 0</code> ，则认为整数 <code>val</code> 可以整除 <code>nums</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 7
<strong>输出：</strong>1
<strong>解释：</strong>7 被自己整除，因此答案是 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 121
<strong>输出：</strong>2
<strong>解释：</strong>121 可以被 1 整除，但无法被 2 整除。由于 1 出现两次，所以返回 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = 1248
<strong>输出：</strong>4
<strong>解释：</strong>1248 可以被它每一位上的数字整除，因此答案是 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10<sup>9</sup></code></li>
	<li><code>num</code> 的数位中不含 <code>0</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 统计 $\textit{num}$ 中能整除自身的数位个数。 $\textit{num}$ 至多十位，枚举每一位即可。
>
> 用除十取余依次取出数位 $\textit{val}$，判断 $\textit{num} \bmod \textit{val} = 0$。题目保证不含 $0$，故无需处理除零。

我们直接枚举整数 $\textit{num}$ 的每一位上的数 $\textit{val}$，若 $\textit{val}$ 能够整除 $\textit{num}$，那么答案加一。

枚举结束后，返回答案即可。

时间复杂度 $O(\log \textit{num})$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Count how many digits of $\textit{num}$ divide $\textit{num}$. There are at most ten digits, so enumerating them is enough.
>
> Repeatedly take $\textit{val} = \textit{num} \bmod 10$ and test $\textit{num} \bmod \textit{val} = 0$. The input contains no zero, so division by zero does not arise.

We directly enumerate each digit $\textit{val}$ of the integer $\textit{num}$, and if $\textit{val}$ can divide $\textit{num}$, we add one to the answer.

After the enumeration, we return the answer.

The time complexity is $O(\log \textit{num})$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["初始化计数器 ans = 0 与临时变量 x = num"]
    A --> B{"x 大于 0?"}
    B -->|"否"| Z(["返回计数器 ans"])
    B -->|"是"| C["取出末位数字 val = x % 10 并将 x 整除 10"]
    C --> D{"num % val 等于 0?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2520 Count the Digits That Divide a Number.js](./2520%20Count%20the%20Digits%20That%20Divide%20a%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function countDigits(num) {
    let ans = 0;
    for(let x = num; x; x = x / 10 | 0){
        if (num % (x % 10) === 0) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2520 Count the Digits That Divide a Number.go](./2520%20Count%20the%20Digits%20That%20Divide%20a%20Number.go)

```go
// @desc see:https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/

func countDigits(num int) (ans int) {
	for x := num; x > 0; x /= 10 {
		if num%(x%10) == 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2520 Count the Digits That Divide a Number.rs](./2520%20Count%20the%20Digits%20That%20Divide%20a%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/

impl Solution {
    pub fn count_digits(num: i32) -> i32 {
        let mut ans = 0;
        let mut cur = num;
        while cur != 0 {
            if num % (cur % 10) == 0 {
                ans += 1;
            }
            cur /= 10;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2520](https://leetcode.cn/problems/count-the-digits-that-divide-a-number/description/) · [LeetCode #2520](https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/)。
