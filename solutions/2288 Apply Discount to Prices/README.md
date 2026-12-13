# [2288. 价格减免 (Apply Discount to Prices)](https://leetcode.cn/problems/apply-discount-to-prices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-discount-to-prices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-discount-to-prices/description/) | 源码：[JavaScript](./2288%20Apply%20Discount%20to%20Prices.js) · [Go](./2288%20Apply%20Discount%20to%20Prices.go) · [Rust](./2288%20Apply%20Discount%20to%20Prices.rs)

## 题目描述

<p><strong>句子</strong> 是由若干个单词组成的字符串，单词之间用单个空格分隔，其中每个单词可以包含数字、小写字母、和美元符号 <code>'$'</code> 。如果单词的形式为美元符号后跟着一个非负实数，那么这个单词就表示一个 <strong>价格</strong> 。</p>

<ul>
	<li>例如 <code>"$100"</code>、<code>"$23"</code> 和 <code>"$6"</code> 表示价格，而 <code>"100"</code>、<code>"$"</code> 和 <code>"$1e5</code> 不是。</li>
</ul>

<p>给你一个字符串 <code>sentence</code> 表示一个句子和一个整数 <code>discount</code> 。对于每个表示价格的单词，都在价格的基础上减免 <code>discount%</code> ，并 <strong>更新</strong> 该单词到句子中。所有更新后的价格应该表示为一个 <strong>恰好保留小数点后两位</strong> 的数字。</p>

<p>返回表示修改后句子的字符串。</p>

<p>注意：所有价格 <strong>最多</strong> 为&nbsp;<code>10</code> 位数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>sentence = "there are $1 $2 and 5$ candies in the shop", discount = 50
<strong>输出：</strong>"there are $0.50 $1.00 and 5$ candies in the shop"
<strong>解释：</strong>
表示价格的单词是 "$1" 和 "$2" 。 
- "$1" 减免 50% 为 "$0.50" ，所以 "$1" 替换为 "$0.50" 。
- "$2" 减免 50% 为 "$1" ，所以 "$2" 替换为 "$1.00" 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>sentence = "1 2 $3 4 $5 $6 7 8$ $9 $10$", discount = 100
<strong>输出：</strong>"1 2 $0.00 4 $0.00 $0.00 7 8$ $0.00 $10$"
<strong>解释：</strong>
任何价格减免 100% 都会得到 0 。
表示价格的单词分别是 "$3"、"$5"、"$6" 和 "$9"。
每个单词都替换为 "$0.00"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sentence.length &lt;= 10<sup>5</sup></code></li>
	<li><code>sentence</code> 由小写英文字母、数字、<code>' '</code> 和&nbsp;<code>'$'</code> 组成</li>
	<li><code>sentence</code> 不含前导和尾随空格</li>
	<li><code>sentence</code> 的所有单词都用单个空格分隔</li>
	<li>所有价格都是 <strong>正</strong> 整数且不含前导零</li>
	<li>所有价格 <strong>最多</strong> 为&nbsp; <code>10</code> 位数字</li>
	<li><code>0 &lt;= discount &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 句子中形如 $\texttt{\$}$ 加正整数的单词视为价格，打完折后保留两位小数。长度 $10^5$，按空格拆词后逐个判断即可。
>
> 首字符为 $\texttt{\$}$ 且其余全是数字则改写为折扣后的金额，再拼回句子。

我们可以将句子按空格分割成单词数组，然后遍历单词数组，对于每个单词，如果其表示价格，则将其更新为减免折扣后的价格。最后将更新后的单词数组拼接成以空格分隔的字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{sentence}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A token that is $\texttt{\$}$ followed by a positive integer is a price and should be discounted to two decimals. The sentence length is $10^5$; splitting on spaces is enough.
>
> Rewrite a token when it starts with $\texttt{\$}$ and the rest is digits, then join the tokens back.

We can split the sentence into an array of words by spaces, then iterate through the array of words. For each word, if it represents a price, we update it to the price after applying the discount. Finally, we concatenate the updated array of words into a space-separated string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{sentence}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 sentence 与折扣 discount"]) --> A["按空格将句子拆分为单词列表"]
    A --> B["遍历每个单词 w"]
    B --> C{"w 为 $ 加正数合法价格格式?"}
    C -->|"是"| D["按折扣计算并格式化为两位小数"]
    C -->|"否"| E["保持原单词不变"]
    D --> F["以空格重新拼接所有单词"]
    E --> F
    F --> Z(["返回减免后句子"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2288 Apply Discount to Prices.js](./2288%20Apply%20Discount%20to%20Prices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-discount-to-prices/description/
 */

/**
 * @param {string} sentence
 * @param {number} discount
 * @return {string}
 */
function discountPrices(sentence, discount) {
    const sell = (100 - discount) / 100;
    const reg = new RegExp(/^(\$)(([1-9]\d*\.?\d*)|(0\.\d*))$/g);
    const words = sentence.split(' ').map((d)=>{
        if (!reg.test(d)) return d;
        return d.replace(reg, (s, $1, $2)=>{
            return `$${(sell * $2).toFixed(2)}`;
        });
    });
    return words.join(' ');
}
```

### Go

> 源码：[2288 Apply Discount to Prices.go](./2288%20Apply%20Discount%20to%20Prices.go)

```go
// @desc see:https://leetcode.com/problems/apply-discount-to-prices/description/

func discountPrices(sentence string, discount int) string {
	words := strings.Split(sentence, " ")
	for i, w := range words {
		if w[0] == '$' {
			if v, err := strconv.Atoi(w[1:]); err == nil {
				words[i] = fmt.Sprintf("$%.2f", float64(v*(100-discount))/100)
			}
		}
	}
	return strings.Join(words, " ")
}
```

### Rust

> 源码：[2288 Apply Discount to Prices.rs](./2288%20Apply%20Discount%20to%20Prices.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-discount-to-prices/description/

impl Solution {
    pub fn discount_prices(sentence: String, discount: i32) -> String {
        use std::fmt::Write;

        let mut result = String::with_capacity(sentence.len() * 2);
        let discount = u64::from(100 - discount.cast_unsigned());
        let mut iter = sentence.split(' ');
        let mut word = iter.next().unwrap();

        loop {
            if let Some(value) = word.strip_prefix('$').and_then(|word| word.parse::<u64>().ok()) {
                let value = value * discount;

                write!(result, "${}.{:02}", value / 100, value % 100).ok();
            } else {
                result.push_str(word);
            }

            if let Some(next_word) = iter.next() {
                result.push(' ');
                word = next_word;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2288](https://leetcode.cn/problems/apply-discount-to-prices/description/) · [LeetCode #2288](https://leetcode.com/problems/apply-discount-to-prices/description/)。
