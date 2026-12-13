# [3280. 将日期转换为二进制表示 (Convert Date to Binary)](https://leetcode.cn/problems/convert-date-to-binary/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-date-to-binary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-date-to-binary/description/) | 源码：[JavaScript](./3280%20Convert%20Date%20to%20Binary.js) · [Go](./3280%20Convert%20Date%20to%20Binary.go) · [Rust](./3280%20Convert%20Date%20to%20Binary.rs)

## 题目描述

<p>给你一个字符串 <code>date</code>，它的格式为 <code>yyyy-mm-dd</code>，表示一个公历日期。</p>

<p><code>date</code> 可以重写为二进制表示，只需要将年、月、日分别转换为对应的二进制表示（不带前导零）并遵循 <code>year-month-day</code> 的格式。</p>

<p>返回 <code>date</code> 的 <strong>二进制</strong> 表示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">date = "2080-02-29"</span></p>

<p><strong>输出：</strong> <span class="example-io">"100000100000-10-11101"</span></p>

<p><strong>解释：</strong></p>

<p><span class="example-io">100000100000, 10 和 11101 分别是 2080, 02 和 29 的二进制表示。</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">date = "1900-01-01"</span></p>

<p><strong>输出：</strong> <span class="example-io">"11101101100-1-1"</span></p>

<p><strong>解释：</strong></p>

<p><span class="example-io">11101101100, 1 和 1 分别是 1900, 1 和 1 的二进制表示。</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>date.length == 10</code></li>
	<li><code>date[4] == date[7] == '-'</code>，其余的 <code>date[i]</code> 都是数字。</li>
	<li>输入保证 <code>date</code> 代表一个有效的公历日期，日期范围从 1900 年 1 月 1 日到 2100 年 12 月 31 日（包括这两天）。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把 `yyyy-mm-dd` 三段改成二进制再拼回。日期合法且长度固定，按 `-` 切开后格式化即可。
>
> 每段 `int` 再以二进制写出，用 `-` 连接。无需处理前导零以外的历法。

我们先将字符串 $\textit{date}$ 按照 `-` 分割，然后将每个部分转换为二进制表示，最后将这三个部分用 `-` 连接起来即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{date}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Replace each of `yyyy-mm-dd` by its binary representation. The date is valid and fixed-width, so split on `-` and format.
>
> Convert each part to `int`, emit binary, and join with `-`. No calendar arithmetic beyond that.

We first split the string $\textit{date}$ by `-`, then convert each part to its binary representation, and finally join these three parts with `-`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{date}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入日期串 date (yyyy-mm-dd)"]) --> A["按连字符 '-' 拆分为年、月、日三段字符串"]
    A --> B["将每段转为整数后再格式化为二进制串"]
    B --> C["使用 '-' 重新拼接三段二进制表示"]
    C --> Z(["返回二进制日期字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3280 Convert Date to Binary.js](./3280%20Convert%20Date%20to%20Binary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-date-to-binary/description/
 */

/**
 * @param {string} date
 * @return {string}
 */
function convertDateToBinary(date) {
    return date.split('-').map((s)=>(+s).toString(2)).join('-');
}
```

### Go

> 源码：[3280 Convert Date to Binary.go](./3280%20Convert%20Date%20to%20Binary.go)

```go
// @desc see:https://leetcode.com/problems/convert-date-to-binary/description/

func convertDateToBinary(date string) string {
	ans := []string{}
	for _, s := range strings.Split(date, "-") {
		x, _ := strconv.Atoi(s)
		ans = append(ans, strconv.FormatUint(uint64(x), 2))
	}
	return strings.Join(ans, "-")
}
```

### Rust

> 源码：[3280 Convert Date to Binary.rs](./3280%20Convert%20Date%20to%20Binary.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-date-to-binary/description/

impl Solution {
    pub fn convert_date_to_binary(date: String) -> String {
        let [y0, y1, y2, y3, _, m0, m1, _, d0, d1] = date.into_bytes().try_into().ok().unwrap();

        format!(
            "{:b}-{:b}-{:b}",
            u16::from(y0) * 1000 + u16::from(y1) * 100 + u16::from(y2) * 10 + u16::from(y3) - u16::from(b'0') * 1111,
            u16::from(m0) * 10 + u16::from(m1) - u16::from(b'0') * 11,
            u16::from(d0) * 10 + u16::from(d1) - u16::from(b'0') * 11,
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3280](https://leetcode.cn/problems/convert-date-to-binary/description/) · [LeetCode #3280](https://leetcode.com/problems/convert-date-to-binary/description/)。
