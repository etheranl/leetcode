# [2117. 一个区间内所有数乘积的缩写 (Abbreviating the Product of a Range)](https://leetcode.cn/problems/abbreviating-the-product-of-a-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/abbreviating-the-product-of-a-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/abbreviating-the-product-of-a-range/description/) | 源码：[JavaScript](./2117%20Abbreviating%20the%20Product%20of%20a%20Range.js) · [Go](./2117%20Abbreviating%20the%20Product%20of%20a%20Range.go) · [Rust](./2117%20Abbreviating%20the%20Product%20of%20a%20Range.rs)

## 题目描述

<p>给你两个正整数&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;，满足&nbsp;<code>left &lt;= right</code>&nbsp;。请你计算&nbsp;<strong>闭区间</strong>&nbsp;<code>[left, right]</code>&nbsp;中所有整数的&nbsp;<strong>乘积</strong>&nbsp;。</p>

<p>由于乘积可能非常大，你需要将它按照以下步骤 <strong>缩写</strong>&nbsp;：</p>

<ol>
	<li>统计乘积中&nbsp;<strong>后缀</strong> 0 的数目，并 <strong>移除</strong> 这些 0 ，将这个数目记为&nbsp;<code>C</code>&nbsp;。
    <ul>
    	<li>比方说，<code>1000</code>&nbsp;中有 <code>3</code> 个后缀 0&nbsp;，<code>546</code>&nbsp;中没有后缀 0 。</li>
    </ul>
    </li>
    <li>将乘积中剩余数字的位数记为&nbsp;<code>d</code>&nbsp;。如果&nbsp;<code>d &gt; 10</code>&nbsp;，那么将乘积表示为&nbsp;<code>&lt;pre&gt;...&lt;suf&gt;</code>&nbsp;的形式，其中&nbsp;<code>&lt;pre&gt;</code>&nbsp;表示乘积最 <strong>开始</strong>&nbsp;的 <code>5</code>&nbsp;个数位，<code>&lt;suf&gt;</code>&nbsp;表示删除后缀 0 <strong>之后</strong>&nbsp;结尾的 <code>5</code>&nbsp;个数位。如果&nbsp;<code>d &lt;= 10</code>&nbsp;，我们不对它做修改。
    <ul>
    	<li>比方说，我们将&nbsp;<code>1234567654321</code>&nbsp;表示为&nbsp;<code>12345...54321</code>&nbsp;，但是&nbsp;<code>1234567</code>&nbsp;仍然表示为&nbsp;<code>1234567</code>&nbsp;。</li>
    </ul>
    </li>
    <li>最后，将乘积表示为 <strong>字符串</strong>&nbsp;<code>"&lt;pre&gt;...&lt;suf&gt;eC"</code>&nbsp;。
    <ul>
    	<li>比方说，<code>12345678987600000</code>&nbsp;被表示为&nbsp;<code>"12345...89876e5"</code>&nbsp;。</li>
    </ul>
    </li>
</ol>

<p>请你返回一个字符串，表示 <strong>闭区间</strong>&nbsp;<code>[left, right]</code>&nbsp;中所有整数&nbsp;<strong>乘积</strong>&nbsp;的&nbsp;<strong>缩写</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>left = 1, right = 4
<b>输出：</b>"24e0"
<strong>解释：</strong>
乘积为 1 × 2 × 3 × 4 = 24 。
由于没有后缀 0 ，所以 24 保持不变，缩写的结尾为 "e0" 。
因为乘积的结果是 2 位数，小于 10 ，所欲我们不进一步将它缩写。
所以，最终将乘积表示为 "24e0" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>left = 2, right = 11
<strong>输出：</strong>"399168e2"
<strong>解释：</strong>乘积为 39916800 。
有 2 个后缀 0 ，删除后得到 399168 。缩写的结尾为 "e2" 。 
删除后缀 0 后是 6 位数，不需要进一步缩写。 
所以，最终将乘积表示为 "399168e2" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>left = 371, right = 375
<strong>输出：</strong>"7219856259e3"
<strong>解释：</strong>乘积为 7219856259000 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= left &lt;= right &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 区间乘积的位数可达数万，直接高精度乘法再截取前后五位代价过大。科学计数法要求去掉尾随零，并在位数超过十时输出前五位、后五位与指数。
>
> 尾随零的个数等于因子 $2$ 与 $5$ 的对数的较小值。去掉这些因子后，后缀可用对 $10^{10}$ 取模维护最后若干位；前缀则用浮点（或反复除以 $10$）把有效数字压回五位以上的窗口。
>
> 为此先统计并扣除 $\min(\textit{cnt}_2,\textit{cnt}_5)$ 个 $2$ 与 $5$，再扫一遍乘积维护 $\textit{pre}$ 与 $\textit{suf}$；若后缀曾超过 $10^{10}$ 则按缩写格式输出，否则输出完整去零结果。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The product of the range may have tens of thousands of digits, so a full big-integer multiply is unnecessary if we only need leading digits, trailing digits, and the exponent of trailing zeros.
>
> The number of trailing zeros is $\min$ of the counts of factors $2$ and $5$. After removing those factors, the suffix can be kept modulo $10^{10}$, while the prefix is scaled (dividing by $10$ when it grows) so that a few leading digits remain.
>
> We first deduct $\min(\textit{cnt}_2,\textit{cnt}_5)$ factors, then sweep the range updating $\textit{pre}$ and $\textit{suf}$. If the suffix ever exceeded $10^{10}$, emit the abbreviated form; otherwise emit the exact zero-stripped product.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [left, right]"]) --> A["统计并扣除全部因子 2 与 5, 尾零数 zeros = min(cnt2, cnt5)"]
    A --> B["剩余乘积同步维护取模后缀 suf 与浮点缩位前缀 pre"]
    B --> C{"总有效位数是否大于 10?"}
    C -->|"否"| D["拼接完整有效数字与 e + zeros"]
    C -->|"是"| E["取前 5 位与后 5 位拼成 pre...suf + e + zeros"]
    D --> Z(["返回区间乘积缩写结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2117 Abbreviating the Product of a Range.js](./2117%20Abbreviating%20the%20Product%20of%20a%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/abbreviating-the-product-of-a-range/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {string}
 */
var abbreviateProduct = function(left, right) {
  let zeros = 0;
  let count2 = 0;
  let count5 = 0;

  for (let i = left; i <= right; i++) {
    let n = i;
    while (n % 2 === 0) {
      count2++;
      n = Math.floor(n / 2);
    }
    n = i;
    while (n % 5 === 0) {
      count5++;
      n = Math.floor(n / 5);
    }
  }
  zeros = Math.min(count2, count5);

  let digits = 0;
  for (let i = left; i <= right; i++) {
    digits += Math.log10(i);
  }
  digits = Math.floor(digits) + 1;

  if (digits - zeros <= 10) {
    let product = 1n;
    for (let i = left; i <= right; i++) {
      product *= BigInt(i);
    }
    for (let i = 0; i < zeros; i++) {
      product /= 10n;
    }
    return product.toString() + 'e' + zeros;
  }

  let prefix = 1;
  for (let i = left; i <= right; i++) {
    prefix *= i;
    while (prefix >= 1e10) {
      prefix /= 10;
    }
  }
  prefix = prefix.toString().slice(0, 5);

  let suffix = 1n;
  for (let i = right; i >= left; i--) {
    suffix = (suffix * BigInt(i));
    while (suffix % 10n === 0n) {
      suffix /= 10n;
    }
    suffix = suffix % (10n ** 15n);
  }

  suffix = suffix.toString();
  while (suffix.length < 5) {
    suffix = '0' + suffix;
  }
  suffix = suffix.slice(-5);

  return prefix + '...' + suffix + 'e' + zeros;
};
```

### Go

> 源码：[2117 Abbreviating the Product of a Range.go](./2117%20Abbreviating%20the%20Product%20of%20a%20Range.go)

```go
// @desc see:https://leetcode.com/problems/abbreviating-the-product-of-a-range/description/

func abbreviateProduct(left int, right int) string {
	cnt2, cnt5 := 0, 0
	for i := left; i <= right; i++ {
		x := i
		for x%2 == 0 {
			cnt2++
			x /= 2
		}
		for x%5 == 0 {
			cnt5++
			x /= 5
		}
	}
	c := int(math.Min(float64(cnt2), float64(cnt5)))
	cnt2 = c
	cnt5 = c
	suf := int64(1)
	pre := float64(1)
	gt := false
	for i := left; i <= right; i++ {
		for suf *= int64(i); cnt2 > 0 && suf%2 == 0; {
			cnt2--
			suf /= int64(2)
		}
		for cnt5 > 0 && suf%5 == 0 {
			cnt5--
			suf /= int64(5)
		}
		if float64(suf) >= 1e10 {
			gt = true
			suf %= int64(1e10)
		}
		for pre *= float64(i); pre > 1e5; {
			pre /= 10
		}
	}
	if gt {
		return fmt.Sprintf("%05d...%05de%d", int(pre), int(suf)%int(1e5), c)
	}
	return fmt.Sprintf("%de%d", suf, c)
}
```

### Rust

> 源码：[2117 Abbreviating the Product of a Range.rs](./2117%20Abbreviating%20the%20Product%20of%20a%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/abbreviating-the-product-of-a-range/description/

impl Solution {
    pub fn abbreviate_product(left: i32, right: i32) -> String {
        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2117](https://leetcode.cn/problems/abbreviating-the-product-of-a-range/description/) · [LeetCode #2117](https://leetcode.com/problems/abbreviating-the-product-of-a-range/description/)。
