# [412. Fizz Buzz](https://leetcode.cn/problems/fizz-buzz/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/fizz-buzz/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fizz-buzz/description/) | 源码：[JavaScript](./412%20Fizz%20Buzz.js) · [Go](./412%20Fizz%20Buzz.go) · [Rust](./412%20Fizz%20Buzz.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，返回一个字符串数组 <code>answer</code>（<strong>下标从 1 开始</strong>），其中：</p>

<ul>
	<li><code>answer[i] == "FizzBuzz"</code> 如果 <code>i</code> 同时是 <code>3</code> 和 <code>5</code> 的倍数。</li>
	<li><code>answer[i] == "Fizz"</code> 如果 <code>i</code> 是 <code>3</code> 的倍数。</li>
	<li><code>answer[i] == "Buzz"</code> 如果 <code>i</code> 是 <code>5</code> 的倍数。</li>
	<li><code>answer[i] == i</code> （以字符串形式）如果上述条件全不满足。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>["1","2","Fizz"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>["1","2","Fizz","4","Buzz"]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 15
<strong>输出：</strong>["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按规则输出 $1$ 到 $n$ 的读法，约束下线性扫描即可。
>
> 对每个 $i$ 先判断能否被 $15$ 整除，再判断 $3$ 与 $5$，最后才写入数字本身。先判 $15$，避免同时满足两个条件时漏写 $\texttt{FizzBuzz}$。

我们遍历从 1 到 n 的每个整数，对于每个整数，我们检查它是否是 3 和 5 的倍数，或者只是 3 的倍数，或者只是 5 的倍数。根据检查的结果，我们将相应的字符串添加到答案数组中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是题目给定的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The output is a direct transcription of $1..n$ under a few divisibility rules, so a single pass is enough.
>
> Test divisibility by $15$ before $3$ or $5$, then fall back to the decimal representation. Checking $15$ first prevents writing only one of the two words when both apply.

We iterate through each integer from 1 to $n$. For each integer, we check whether it is a multiple of both 3 and 5, or just a multiple of 3, or just a multiple of 5. Based on the check result, we add the corresponding string to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["从 i = 1 循环遍历至 n"]
    A --> B{"判断 i 的整除情况?"}
    B -->|"能被 15 整除"| C["结果数组追加 FizzBuzz"]
    B -->|"仅能被 3 整除"| D["结果数组追加 Fizz"]
    B -->|"仅能被 5 整除"| E["结果数组追加 Buzz"]
    B -->|"均不整除"| F["结果数组追加字符串 i"]
    C --> Z(["遍历结束返回结果数组"])
    D --> Z
    E --> Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[412 Fizz Buzz.js](./412%20Fizz%20Buzz.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fizz-buzz/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
var fizzBuzz = function (n) {
  const result = [];
  for (let i = 1; i <= n; i++) result.push(i % 15 === 0 ? 'FizzBuzz' : i % 3 === 0 ? 'Fizz' : i % 5 === 0 ? 'Buzz' : String(i));
  return result;
};
```

### Go

> 源码：[412 Fizz Buzz.go](./412%20Fizz%20Buzz.go)

```go
// @desc see:https://leetcode.com/problems/fizz-buzz/description/

func fizzBuzz(n int) []string {
	ans := make([]string, 0, n)
	for i := 1; i < n+1; i++ {
		switch {
		case i%15 == 0:
			ans = append(ans, "FizzBuzz")
		case i%3 == 0:
			ans = append(ans, "Fizz")
		case i%5 == 0:
			ans = append(ans, "Buzz")
		default:
			ans = append(ans, strconv.Itoa(i))
		}
	}
	return ans
}
```

### Rust

> 源码：[412 Fizz Buzz.rs](./412%20Fizz%20Buzz.rs)

```rust
// @desc see:https://leetcode.com/problems/fizz-buzz/description/

impl Solution {
    pub fn fizz_buzz(n: i32) -> Vec<String> {
        (1..=n)
            .map(|i| {
                if i % 3 == 0 {
                    if i % 5 == 0 {
                        String::from("FizzBuzz")
                    } else {
                        String::from("Fizz")
                    }
                } else if i % 5 == 0 {
                    String::from("Buzz")
                } else {
                    i.to_string()
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #412](https://leetcode.cn/problems/fizz-buzz/description/) · [LeetCode #412](https://leetcode.com/problems/fizz-buzz/description/)。
