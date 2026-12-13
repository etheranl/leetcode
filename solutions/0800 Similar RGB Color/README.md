# [800. 相似 RGB 颜色 (Similar RGB Color) 🔒](https://leetcode.cn/problems/similar-rgb-color/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/similar-rgb-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/similar-rgb-color/description/) | 源码：[JavaScript](./800%20Similar%20RGB%20Color.js) · [Go](./800%20Similar%20RGB%20Color.go) · [Rust](./800%20Similar%20RGB%20Color.rs)

## 题目描述

<p>RGB 颜色 <code>"#AABBCC"</code>&nbsp;可以简写成&nbsp;<code>"#ABC"</code> 。</p>

<ul>
	<li>例如，<code>"#15c"</code>&nbsp;其实是&nbsp;<code>"#1155cc"</code> 的简写。</li>
</ul>

<p>现在，假如我们分别定义两个颜色 <code>"#ABCDEF"</code>&nbsp;和&nbsp;<code>"#UVWXYZ"</code>，则他们的相似度可以通过这个表达式&nbsp;<code>-(AB - UV)^2 -&nbsp;(CD - WX)^2 -&nbsp;(EF - YZ)^2</code>&nbsp;来计算。</p>

<p>那么给你一个按 <code>"#ABCDEF"</code> 形式定义的字符串 <code>color</code> 表示 RGB 颜色，请你以字符串形式，返回一个与它相似度最大且可以简写的颜色。（比如，可以表示成类似 <code>"#XYZ"</code> 的形式）</p>

<p><strong>任何</strong> 具有相同的（最大）相似度的答案都会被视为正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>color = "#09f166"
<strong>输出：</strong>"#11ee66"
<strong>解释：</strong> 
因为相似度计算得出 -(0x09 - 0x11)^2 -(0xf1 - 0xee)^2 - (0x66 - 0x66)^2 = -64 -9 -0 = -73
这已经是所有可以简写的颜色中最相似的了
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>color = "#4e3fe1"
<strong>输出：</strong>"#5544dd"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>color.length == 7</code></li>
	<li><code>color[0] == '#'</code></li>
	<li>对于任何 <code>i &gt; 0</code>，<code>color[i]</code> 都是一个在范围 <code>['0', 'f']</code> 内的 16 进制数</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 可简写颜色的每个通道只能取 $00,11,\ldots,ff$，即 $17$ 的倍数。相似度按三个通道平方差之和衡量，而通道之间互不影响，因此不必在 $16^3$ 种简写色上穷举。
>
> 对单个通道 $q$，将其表示为 $17y+z$ 后，余数 $z>8$ 时向最近的下一档进位，否则取当前档。三个通道各自取最近简写值再拼接，即得到题目所求颜色。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A shorthand color uses only channel values $00,11,\ldots,ff$, i.e. multiples of $17$. Similarity is the sum of squared channel differences, and the three channels do not interact, so enumerating all $16^3$ shorthand colors is unnecessary.
>
> Write a channel $q$ as $17y+z$. If the remainder $z>8$, round up to the next multiple; otherwise keep the current one. Applying this independently to the three channels yields the closest shorthand color.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色串 color"]) --> A["拆分出 R, G, B 三个两位十六进制通道"]
    A --> B["将单通道转为十进制 q = 17y + z"]
    B --> C{"余数 z 大于 8?"}
    C -->|"是"| D["进位选取简写值 y + 1"]
    C -->|"否"| E["保留当前简写值 y"]
    D --> F["将三通道各自重复两位十六进制并拼接 #"]
    E --> F
    F --> Z(["返回最相似简写颜色"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[800 Similar RGB Color.js](./800%20Similar%20RGB%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/similar-rgb-color/description/
 */

/**
 * @param {string} color
 * @return {string}
 */
var similarRGB = function(color) {
  const shorthandValues = [
    '00', '11', '22', '33', '44', '55', '66', '77',
    '88', '99', 'aa', 'bb', 'cc', 'dd', 'ee', 'ff'
  ];

  const red = helper(color.slice(1, 3));
  const green = helper(color.slice(3, 5));
  const blue = helper(color.slice(5, 7));

  return `#${red}${green}${blue}`;

  function helper(hex) {
    const value = parseInt(hex, 16);
    let minDiff = Infinity;
    let closest = '';

    for (const shorthand of shorthandValues) {
      const shorthandValue = parseInt(shorthand, 16);
      const diff = Math.abs(value - shorthandValue);
      if (diff < minDiff) {
        minDiff = diff;
        closest = shorthand;
      }
    }

    return closest;
  }
};
```

### Go

> 源码：[800 Similar RGB Color.go](./800%20Similar%20RGB%20Color.go)

```go
// @desc see:https://leetcode.com/problems/similar-rgb-color/description/

func similarRGB(color string) string {
	f := func(x string) string {
		q, _ := strconv.ParseInt(x, 16, 64)
		if q%17 > 8 {
			q = q/17 + 1
		} else {
			q = q / 17
		}
		return fmt.Sprintf("%02x", 17*q)

	}
	a, b, c := color[1:3], color[3:5], color[5:7]
	return "#" + f(a) + f(b) + f(c)
}
```

### Rust

> 源码：[800 Similar RGB Color.rs](./800%20Similar%20RGB%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/similar-rgb-color/description/

use std::i32;

impl Solution {
    pub fn most_similar(x: i32) -> i32 {
        let mut min = i32::MAX;
        let mut res = 0;
        for i in 0..16 {
            if (x - i * 17).abs() < min {
                min = (x - i * 17).abs();
                res = i * 17;
            }
        }
        res
    }
    fn similar_rgb(color: String) -> String {
        let r = i32::from_str_radix(&color[1..3], 16).unwrap();
        let g = i32::from_str_radix(&color[3..5], 16).unwrap();
        let b = i32::from_str_radix(&color[5..7], 16).unwrap();
        format!(
            "#{:02x}{:02x}{:02x}",
            Self::most_similar(r),
            Self::most_similar(g),
            Self::most_similar(b)
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #800](https://leetcode.cn/problems/similar-rgb-color/description/) · [LeetCode #800](https://leetcode.com/problems/similar-rgb-color/description/)。
