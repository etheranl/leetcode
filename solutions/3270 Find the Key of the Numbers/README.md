# [3270. 求出数字答案 (Find the Key of the Numbers)](https://leetcode.cn/problems/find-the-key-of-the-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-key-of-the-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-key-of-the-numbers/description/) | 源码：[JavaScript](./3270%20Find%20the%20Key%20of%20the%20Numbers.js) · [Go](./3270%20Find%20the%20Key%20of%20the%20Numbers.go) · [Rust](./3270%20Find%20the%20Key%20of%20the%20Numbers.rs)

## 题目描述

<p>给你三个 <strong>正</strong>&nbsp;整数&nbsp;<code>num1</code>&nbsp;，<code>num2</code>&nbsp;和&nbsp;<code>num3</code>&nbsp;。</p>

<p>数字 <code>num1</code>&nbsp;，<code>num2</code>&nbsp;和 <code>num3</code>&nbsp;的数字答案 <code>key</code>&nbsp;是一个四位数，定义如下：</p>

<ul>
	<li>一开始，如果有数字 <strong>少于</strong>&nbsp;四位数，给它补 <strong>前导 0 </strong>。</li>
	<li>答案 <code>key</code>&nbsp;的第&nbsp;<code>i</code>&nbsp;个数位（<code>1 &lt;= i &lt;= 4</code>）为&nbsp;<code>num1</code>&nbsp;，<code>num2</code>&nbsp;和&nbsp;<code>num3</code>&nbsp;第&nbsp;<code>i</code>&nbsp;个数位中的&nbsp;<strong>最小</strong>&nbsp;值。</li>
</ul>

<p>请你返回三个数字 <strong>没有</strong>&nbsp;前导 0 的数字答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num1 = 1, num2 = 10, num3 = 1000</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<p>补前导 0 后，<code>num1</code>&nbsp;变为&nbsp;<code>"0001"</code>&nbsp;，<code>num2</code> 变为&nbsp;<code>"0010"</code>&nbsp;，<code>num3</code>&nbsp;保持不变，为&nbsp;<code>"1000"</code>&nbsp;。</p>

<ul>
	<li>数字答案 <code>key</code>&nbsp;的第&nbsp;<code>1</code>&nbsp;个数位为&nbsp;<code>min(0, 0, 1)</code>&nbsp;。</li>
	<li>数字答案 <code>key</code>&nbsp;的第&nbsp;<code>2</code>&nbsp;个数位为&nbsp;<code>min(0, 0, 0)</code>&nbsp;。</li>
	<li>数字答案 <code>key</code>&nbsp;的第 <code>3</code> 个数位为&nbsp;<code>min(0, 1, 0)</code>&nbsp;。</li>
	<li>数字答案 <code>key</code>&nbsp;的第 <code>4</code> 个数位为&nbsp;<code>min(1, 0, 0)</code>&nbsp;。</li>
</ul>

<p>所以数字答案为&nbsp;<code>"0000"</code>&nbsp;，也就是 0 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 987, num2 = 879, num3 = 798</span></p>

<p><span class="example-io"><b>输出：</b>777</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num1 = 1, num2 = 2, num3 = 3</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1, num2, num3 &lt;= 9999</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 密钥第 $d$ 位是三个数第 $d$ 位的最小数字，数不足四位视为前导零。位数固定为 $4$，按位取最小再按权相加即可。
>
> 用权 $k=1,10,100,1000$ 取 $(x//k)\% 10$ 的最小值累加。无需转字符串。

我们可以直接模拟这个过程，定义一个变量 $\textit{ans}$ 用于存储答案，定义一个变量 $k$ 用于表示当前位数，其中 $k = 1$ 表示个位数，而 $k = 10$ 表示十位数，以此类推。

我们从个位数开始，对于每一位，我们分别计算 $\textit{num1}$, $\textit{num2}$ 和 $\textit{num3}$ 的当前位数，取三者的最小值，然后将这个最小值乘以 $k$ 加到答案上。然后将 $k$ 乘以 10，继续计算下一位。

最后返回答案即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Digit $d$ of the key is the minimum of the three numbers' $d$-th digits, missing high digits treated as zero. There are four digits, so take minima and add with place weights.
>
> For $k=1,10,100,1000$ add $\min_i (x_i//k)\% 10$ times $k$. No string conversion is required.

We can directly simulate this process by defining a variable $\textit{ans}$ to store the answer and a variable $k$ to represent the current digit place, where $k = 1$ represents the units place, $k = 10$ represents the tens place, and so on.

Starting from the units place, for each digit place, we calculate the current digit of $\textit{num1}$, $\textit{num2}$, and $\textit{num3}$, take the minimum of the three, and then add this minimum value multiplied by $k$ to the answer. Then, multiply $k$ by 10 and continue to the next digit place.

Finally, return the answer.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三个整数 num1, num2, num3"]) --> A["初始化 ans = 0，位权 k = 1"]
    A --> B["循环 4 次依次处理个十百千位"]
    B --> C["取三数当前位 (num / k) % 10 的最小值 x"]
    C --> D["累加 ans += x × k 并令 k ×= 10"]
    D --> B
    B -->|"4 位处理完毕"| Z(["返回数字密钥 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3270 Find the Key of the Numbers.js](./3270%20Find%20the%20Key%20of%20the%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-key-of-the-numbers/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @param {number} num3
 * @return {number}
 */
function generateKey(num1, num2, num3) {
    let [ans, k] = [
        0,
        1
    ];
    for(let i = 0; i < 4; ++i){
        const x = Math.min((num1 / k | 0) % 10, (num2 / k | 0) % 10, (num3 / k | 0) % 10);
        ans += x * k;
        k *= 10;
    }
    return ans;
}
```

### Go

> 源码：[3270 Find the Key of the Numbers.go](./3270%20Find%20the%20Key%20of%20the%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/find-the-key-of-the-numbers/description/

func generateKey(num1 int, num2 int, num3 int) (ans int) {
	k := 1
	for i := 0; i < 4; i++ {
		x := min(min(num1/k%10, num2/k%10), num3/k%10)
		ans += x * k
		k *= 10
	}
	return
}
```

### Rust

> 源码：[3270 Find the Key of the Numbers.rs](./3270%20Find%20the%20Key%20of%20the%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-key-of-the-numbers/description/

impl Solution {
    pub fn generate_key(num1: i32, num2: i32, num3: i32) -> i32 {
        let [mut num1, mut num2, mut num3] = [num1, num2, num3].map(i32::cast_unsigned);
        let mut result = (num1 % 10).min(num2 % 10).min(num3 % 10);

        num1 /= 10;
        num2 /= 10;
        num3 /= 10;

        result += 10 * (num1 % 10).min(num2 % 10).min(num3 % 10);

        num1 /= 10;
        num2 /= 10;
        num3 /= 10;

        result += 100 * (num1 % 10).min(num2 % 10).min(num3 % 10);

        num1 /= 10;
        num2 /= 10;
        num3 /= 10;

        (result + 1000 * (num1).min(num2).min(num3)).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3270](https://leetcode.cn/problems/find-the-key-of-the-numbers/description/) · [LeetCode #3270](https://leetcode.com/problems/find-the-key-of-the-numbers/description/)。
