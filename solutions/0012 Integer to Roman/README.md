# [12. 整数转罗马数字 (Integer to Roman)](https://leetcode.cn/problems/integer-to-roman/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/integer-to-roman/description/) · [LeetCode 英文题面](https://leetcode.com/problems/integer-to-roman/description/) | 源码：[JavaScript](./12%20Integer%20to%20Roman.js) · [Go](./12%20Integer%20to%20Roman.go) · [Rust](./12%20Integer%20to%20Roman.rs)

## 题目描述

<p>七个不同的符号代表罗马数字，其值如下：</p>

<table>
	<thead>
		<tr>
			<th>符号</th>
			<th>值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>I</td>
			<td>1</td>
		</tr>
		<tr>
			<td>V</td>
			<td>5</td>
		</tr>
		<tr>
			<td>X</td>
			<td>10</td>
		</tr>
		<tr>
			<td>L</td>
			<td>50</td>
		</tr>
		<tr>
			<td>C</td>
			<td>100</td>
		</tr>
		<tr>
			<td>D</td>
			<td>500</td>
		</tr>
		<tr>
			<td>M</td>
			<td>1000</td>
		</tr>
	</tbody>
</table>

<p>罗马数字是通过添加从最高到最低的小数位值的转换而形成的。将小数位值转换为罗马数字有以下规则：</p>

<ul>
	<li>如果该值不是以 4 或 9 开头，请选择可以从输入中减去的最大值的符号，将该符号附加到结果，减去其值，然后将其余部分转换为罗马数字。</li>
	<li>如果该值以 4 或 9 开头，使用 <strong>减法形式</strong>，表示从以下符号中减去一个符号，例如&nbsp;4 是 5 (<code>V</code>) 减 1 (<code>I</code>): <code>IV</code>&nbsp;，9 是 10 (<code>X</code>) 减&nbsp;1 (<code>I</code>)：<code>IX</code>。仅使用以下减法形式：4 (<code>IV</code>)，9 (<code>IX</code>)，40 (<code>XL</code>)，90 (<code>XC</code>)，400 (<code>CD</code>) 和&nbsp;900 (<code>CM</code>)。</li>
	<li>只有 10 的次方（<code>I</code>, <code>X</code>, <code>C</code>, <code>M</code>）最多可以连续附加 3 次以代表 10 的倍数。你不能多次附加&nbsp;5&nbsp;(<code>V</code>)，50 (<code>L</code>) 或 500 (<code>D</code>)。如果需要将符号附加4次，请使用 <strong>减法形式</strong>。</li>
</ul>

<p>给定一个整数，将其转换为罗马数字。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">num = 3749</span></p>

<p><strong>输出：</strong>&nbsp;<span class="example-io">"MMMDCCXLIX"</span></p>

<p><strong>解释：</strong></p>

<pre>
3000 = MMM 由于 1000 (M) + 1000 (M) + 1000 (M)
 700 = DCC 由于 500 (D) + 100 (C) + 100 (C)
  40 = XL 由于 50 (L) 减 10 (X)
   9 = IX 由于 10 (X) 减 1 (I)
注意：49 不是 50 (L) 减 1 (I) 因为转换是基于小数位
</pre>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">num = 58</span></p>

<p><strong>输出：</strong><span class="example-io">"LVIII"</span></p>

<p><strong>解释：</strong></p>

<pre>
50 = L
 8 = VIII
</pre>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">num = 1994</span></p>

<p><strong>输出：</strong><span class="example-io">"MCMXCIV"</span></p>

<p><strong>解释：</strong></p>

<pre>
1000 = M
 900 = CM
  90 = XC
   4 = IV
</pre>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 3999</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 按千、百、十、个分别查表，再单独处理 $4$、 $9$ 的减法写法，在 $1 \le \textit{num} \le 3999$ 的范围内可以接受，但普通累加与减法形式要分成两套规则，分支多、容易遗漏。
>
> 注意到，若把 $\textit{CM}=900$、 $\textit{CD}=400$、 $\textit{XC}=90$ 等也视为独立面额，罗马数字就变成一组从大到小的固定面值。题目保证表示唯一，因此每次选取还能放下的最大面额一定合法。我们按面额从大到小扫描，当前剩余值不小于该面额时便减去并拼接对应符号。

我们可以先将所有可能的符号 $cs$ 和对应的数值 $vs$ 列出来，然后从大到小枚举每个数值 $vs[i]$，每次尽可能多地使用该数值对应的符号 $cs[i]$，直到数字 $\textit{num}$ 变为 $0$。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 为符号的个数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The first idea is a per-place lookup (thousands, hundreds, tens, ones), with extra branches for $4$ and $9$. $1 \le \textit{num} \le 3999$, so it would pass, but the special cases are easy to miss.
>
> The mess is keeping “additive” and “subtractive” rules apart. If we treat $\textit{CM}=900$, $\textit{CD}=400$, $\textit{XC}=90$, and so on as first-class denominations, Roman numerals become a fixed list of values from large to small.
>
> The representation in this range is unique, so taking the largest denomination that still fits is always legal. We scan that table greedily, subtracting and appending until $\textit{num}$ becomes $0$.

We can first list all possible symbols $cs$ and their corresponding values $vs$, then enumerate each value $vs[i]$ from large to small. Each time, we use as many symbols $cs[i]$ corresponding to this value as possible, until the number $\textit{num}$ becomes $0$.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the number of symbols.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num"]) --> A["建立降序面额表 values 与符号表 symbols"]
    A --> B["依次遍历面额 v 与对应符号 sym"]
    B --> C{"当前剩余 num ≥ v?"}
    C -->|"是"| D["num -= v 并向结果拼接 sym"]
    D --> C
    C -->|"否"| E{"仍有剩余面额?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回罗马数字字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[12 Integer to Roman.js](./12%20Integer%20to%20Roman.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/integer-to-roman/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var intToRoman = function (num) {
  const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const symbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
  let result = '';
  for (let i = 0; i < values.length; i++) {
    while (num >= values[i]) {
      result += symbols[i];
      num -= values[i];
    }
  }
  return result;
};
```

### Go

> 源码：[12 Integer to Roman.go](./12%20Integer%20to%20Roman.go)

```go
// @desc see:https://leetcode.com/problems/integer-to-roman/description/

func intToRoman(num int) string {
	cs := []string{"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"}
	vs := []int{1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1}
	ans := &strings.Builder{}
	for i, v := range vs {
		for num >= v {
			num -= v
			ans.WriteString(cs[i])
		}
	}
	return ans.String()
}
```

### Rust

> 源码：[12 Integer to Roman.rs](./12%20Integer%20to%20Roman.rs)

```rust
// @desc see:https://leetcode.com/problems/integer-to-roman/description/

impl Solution {
    pub fn int_to_roman(num: i32) -> String {
        let cs = [
            "M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I",
        ];
        let vs = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
        let mut num = num;
        let mut ans = String::new();

        for (i, &v) in vs.iter().enumerate() {
            while num >= v {
                num -= v;
                ans.push_str(cs[i]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #12](https://leetcode.cn/problems/integer-to-roman/description/) · [LeetCode #12](https://leetcode.com/problems/integer-to-roman/description/)。
