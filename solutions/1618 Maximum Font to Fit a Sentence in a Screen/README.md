# [1618. 找出适应屏幕的最大字号 (Maximum Font to Fit a Sentence in a Screen) 🔒](https://leetcode.cn/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`二分查找`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/) | 源码：[JavaScript](./1618%20Maximum%20Font%20to%20Fit%20a%20Sentence%20in%20a%20Screen.js) · [Go](./1618%20Maximum%20Font%20to%20Fit%20a%20Sentence%20in%20a%20Screen.go) · [Rust](./1618%20Maximum%20Font%20to%20Fit%20a%20Sentence%20in%20a%20Screen.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>text</code>。并能够在 宽为 <code>w</code> 高为 <code>h</code> 的屏幕上显示该文本。</p>

<p>字体数组中包含按<strong>升序排列</strong>的可用字号，您可以从该数组中选择任何字体大小。</p>

<p>您可以使用<code>FontInfo</code>接口来获取任何<strong>可用字体大小</strong>的任何字符的宽度和高度。</p>

<p><code>FontInfo</code>接口定义如下：</p>

<pre>
interface FontInfo {
  // 返回 fontSize 大小的字符 ch 在屏幕上的宽度。
  // 每调用该函数复杂度为 O(1)
  public int getWidth(int fontSize, char ch);

  // 返回 fontSize 大小的任意字符在屏幕上的高度。
  // 每调用该函数复杂度为 O(1)
  public int getHeight(int fontSize);
}</pre>

<p>一串字符的文本宽度应该是 <strong>每一个字符 </strong>在对应字号<code>(fontSize)</code>下返回的宽度<code>getWidth(fontSize, text[i])</code>的 <strong>总和 </strong>。对应字号的文本高度可由 <code>getHeight(fontSize)</code> 计算得到。</p>

<p><strong>请注意：文本最多只能排放一排</strong></p>

<p>如果使用相同的参数调用 <code>getHeight</code>&nbsp;或&nbsp;<code>getWidth</code> ，则可以保证 <code>FontInfo</code> 将返回相同的值。</p>

<p>同时，对于任何字体大小的&nbsp;<code>fontSize</code> 和任何字符 <code>ch</code> ：</p>

<ul>
	<li><code>getHeight(fontSize) &lt;= getHeight(fontSize+1)</code></li>
	<li><code>getWidth(fontSize, ch) &lt;= getWidth(fontSize+1, ch)</code></li>
</ul>

<p>返回可用于在屏幕上显示文本的最大字体大小。<strong>如果文本不能以任何字体大小显示，则返回-1</strong>。</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> text = "helloworld", w = 80, h = 20, fonts = [6,8,10,12,14,16,18,24,36]
<strong>输出:</strong> 6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> text = "leetcode", w = 1000, h = 50, fonts = [1,2,4]
<strong>输出:</strong> 4
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入:</strong> text = "easyquestion", w = 100, h = 100, fonts = [10,15,20,25]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>注意:</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 50000</code></li>
	<li><code>text</code> 只包含小写字母</li>
	<li><code>1 &lt;= w &lt;= 10<sup>7</sup></code></li>
	<li><code>1 &lt;= h &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= fonts.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= fonts[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>fonts&nbsp;</code>已经按升序排序，且不包含重复项。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 字体数组升序，字号越大越难放下，可行性关于下标单调，适合二分最大可行字号。
>
> 判定时高度不能超过 $h$，各字符宽度之和不能超过 $w$，均通过 $\texttt{FontInfo}$ 查询。
>
> 在下标区间上二分，取中点字号做 $\texttt{check}$，可行则抬左端，否则收右端；最后再验证 $\textit{fonts}[\textit{left}]$。

根据题目描述，字体数组按升序排列。因此，我们可以二分枚举字体大小 `fontSize`，找到最大的并且能够在屏幕上显示文本字体大小即可。

时间复杂度 $O(m \log n)$。其中 $m$, $n$ 为文本 $\textit{text}$ 的长度以及字体大小 $\textit{fonts}$ 个数。

关于二分查找，见[整数二分算法模板 2](https://github.com/doocs/leetcode/blob/main/basic/searching/BinarySearch/README.md)。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Font sizes are sorted and larger sizes are harder to fit, so feasibility is monotone in the index and we can binary-search the largest feasible size.
>
> A size fits when its height is at most $h$ and the sum of character widths is at most $w$, both via $\texttt{FontInfo}$.
>
> Binary-search the index range, $\texttt{check}$ the midpoint, and raise the left end on success. Verify $\textit{fonts}[\textit{left}]$ at the end.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本 text、宽高 w/h 与升序 fonts"]) --> A["设二分边界 left = 0, right = len - 1"]
    A --> B{"left 小于 right?"}
    B -->|"是"| C["取上偏中点 mid 并用 FontInfo 检高宽"]
    C --> D{"高度 ≤ h 且总宽度 ≤ w?"}
    D -->|"是"| E["收缩左界 left = mid"]
    D -->|"否"| F["收缩右界 right = mid - 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["校验 fonts[left] 可行则返回字号否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1618 Maximum Font to Fit a Sentence in a Screen.js](./1618%20Maximum%20Font%20to%20Fit%20a%20Sentence%20in%20a%20Screen.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/
 */

/**
 * // This is the FontInfo's API interface.
 * // You should not implement it, or speculate about its implementation
 * function FontInfo() {
 *
 *		@param {number} fontSize
 *		@param {char} ch
 *     	@return {number}
 *     	this.getWidth = function(fontSize, ch) {
 *      	...
 *     	};
 *
 *		@param {number} fontSize
 *     	@return {number}
 *     	this.getHeight = function(fontSize) {
 *      	...
 *     	};
 * };
 */
var maxFont = function (text, w, h, fonts, fontInfo) {
    const check = function (size) {
        if (fontInfo.getHeight(size) > h) {
            return false;
        }
        let width = 0;
        for (const c of text) {
            width += fontInfo.getWidth(size, c);
        }
        return width <= w;
    };
    let left = 0;
    let right = fonts.length - 1;
    while (left < right) {
        const mid = (left + right + 1) >> 1;
        if (check(fonts[mid])) {
            left = mid;
        } else {
            right = mid - 1;
        }
    }
    return check(fonts[left]) ? fonts[left] : -1;
};
```

### Go

> 源码：[1618 Maximum Font to Fit a Sentence in a Screen.go](./1618%20Maximum%20Font%20to%20Fit%20a%20Sentence%20in%20a%20Screen.go)

```go
// @desc see:https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/

/**
 * // This is the FontInfo's API interface.
 * // You should not implement it, or speculate about its implementation
 * type FontInfo interface {
 *     GetWidth(fontSize int, ch byte) int
 *     GetHeight(fontSize int) int
 * }
 */

func maxFont(text string, w int, h int, fonts []int, fontInfo FontInfo) int {
	check := func(size int) bool {
		if fontInfo.GetHeight(size) > h {
			return false
		}
		width := 0
		for i := 0; i < len(text); i++ {
			width += fontInfo.GetWidth(size, text[i])
			if width > w {
				return false
			}
		}
		return true
	}

	left, right := 0, len(fonts)-1
	for left < right {
		mid := (left + right + 1) >> 1
		if check(fonts[mid]) {
			left = mid
		} else {
			right = mid - 1
		}
	}
	if check(fonts[left]) {
		return fonts[left]
	}
	return -1
}
```

### Rust

> 源码：[1618 Maximum Font to Fit a Sentence in a Screen.rs](./1618%20Maximum%20Font%20to%20Fit%20a%20Sentence%20in%20a%20Screen.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/

pub struct FontInfo;
impl FontInfo {
    pub fn get_width(&self, _font_size: i32, _ch: char) -> i32 {
        0
    }
    pub fn get_height(&self, _font_size: i32) -> i32 {
        0
    }
}

impl Solution {
    pub fn max_font(
        text: String,
        w: i32,
        h: i32,
        fonts: Vec<i32>,
        font_info: &FontInfo,
    ) -> i32 {
        if fonts.is_empty() {
            return -1;
        }
        let check = |size: i32| -> bool {
            if font_info.get_height(size) > h {
                return false;
            }
            let mut width: i64 = 0;
            for c in text.chars() {
                width += font_info.get_width(size, c) as i64;
                if width > w as i64 {
                    return false;
                }
            }
            width <= w as i64
        };

        let mut left = 0usize;
        let mut right = fonts.len() - 1;
        while left < right {
            let mid = (left + right + 1) / 2;
            if check(fonts[mid]) {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        if check(fonts[left]) { fonts[left] } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1618](https://leetcode.cn/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/) · [LeetCode #1618](https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/)。
