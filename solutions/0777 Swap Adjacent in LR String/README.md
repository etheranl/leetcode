# [777. 在 LR 字符串中交换相邻字符 (Swap Adjacent in LR String)](https://leetcode.cn/problems/swap-adjacent-in-lr-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/swap-adjacent-in-lr-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/swap-adjacent-in-lr-string/description/) | 源码：[JavaScript](./777%20Swap%20Adjacent%20in%20LR%20String.js) · [Go](./777%20Swap%20Adjacent%20in%20LR%20String.go) · [Rust](./777%20Swap%20Adjacent%20in%20LR%20String.rs)

## 题目描述

<p>在一个由 <code>'L'</code> , <code>'R'</code> 和 <code>'X'</code> 三个字符组成的字符串（例如<code>"RXXLRXRXL"</code>）中进行移动操作。一次移动操作指用一个&nbsp;<code>"LX"</code>&nbsp;替换一个&nbsp;<code>"XL"</code>，或者用一个&nbsp;<code>"XR"</code>&nbsp;替换一个&nbsp;<code>"RX"</code>。现给定起始字符串&nbsp;<code>start</code>&nbsp;和结束字符串&nbsp;<code>result</code>，请编写代码，当且仅当存在一系列移动操作使得&nbsp;<code>start</code>&nbsp;可以转换成&nbsp;<code>result</code>&nbsp;时， 返回&nbsp;<code>True</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>start = "RXXLRXRXL", result = "XRLXXRRLX"
<strong>输出：</strong>true
<strong>解释：</strong>通过以下步骤我们可以将 start 转化为 result：
RXXLRXRXL -&gt;
XRXLRXRXL -&gt;
XRLXRXRXL -&gt;
XRLXXRRXL -&gt;
XRLXXRRLX
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>start = "X", result = "L"
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= start.length&nbsp;&lt;= 10<sup>4</sup></code></li>
	<li><code>start.length == result.length</code></li>
	<li><code>start</code> 和&nbsp;<code>result</code>&nbsp;都只包含&nbsp;<code>'L'</code>, <code>'R'</code>&nbsp;或&nbsp;<code>'X'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> `XL`→`LX`、`RX`→`XR` 相当于 `L` 左移、`R` 右移，且二者不能穿过对方。 $n\le 10^4$，去掉 `X` 后字母序列必须相同。
>
> 对齐非 `X` 字符后，每个 `L` 在 $\textit{start}$ 中的下标不能小于目标（不能右移），每个 `R` 不能大于目标（不能左移）。
>
> 双指针跳过 `X` 后逐对检验。

替换操作实际上是将 `L` 往左移动（`L` 左边为 `X` 时才能移动），`R` 往右移动（`R` 右边是 `X` 时才能移动），但 `L` 无法穿过 `R`。所以，如果去掉 $\textit{start}$ 和 `end` 中的所有 `X`，剩下的字符应该是相同的，否则返回 `false`。

双指针遍历 $\textit{start}$ 和 `end`：

- 如果当前字符为 `L` 且 $i\lt j$，那么这个 `L` 无法向右移动，返回 `false`；
- 如果当前字符为 `R` 且 $i\gt j$，那么这个 `R` 无法向左移动，返回 `false`。

如果双指针均遍历到末尾，返回 `true`。

时间复杂度 $O(n)$。其中 $n$ 表示字符串 $\textit{start}$ 或 $\textit{end}$ 的长度。

相似题目：

- [2337. 移动片段得到字符串](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2337.Move%20Pieces%20to%20Obtain%20a%20String/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> `XL`/`RX` swaps move `L` left and `R` right; they cannot pass. After dropping `X`, the letter sequences must match.
>
> Each aligned `L` cannot have moved right ($i\ge j$), each `R` cannot have moved left ($i\le j$).
>
> Two pointers skip `X` and test those inequalities.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 start 与 result"]) --> A{"去掉 X 后两串字符序列相等?"}
    A -->|"否"| Z1(["返回 false"])
    A -->|"是"| B["双指针 i, j 分别跳过 X 对齐字母"]
    B --> C{"L 满足 i ≥ j 且 R 满足 i ≤ j?"}
    C -->|"否"| Z1
    C -->|"是"| D{"双指针均到达末尾?"}
    D -->|"否"| B
    D -->|"是"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[777 Swap Adjacent in LR String.js](./777%20Swap%20Adjacent%20in%20LR%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/swap-adjacent-in-lr-string/description/
 */

/**
 * @param {string} start
 * @param {string} result
 * @return {boolean}
 */
var canTransform = function(start, result) {
  if (start.replace(/X/g, '') !== result.replace(/X/g, '')) {
    return false;
  }

  let i = 0;
  let j = 0;
  const n = start.length;

  while (i < n && j < n) {
    while (i < n && start[i] === 'X') i++;
    while (j < n && result[j] === 'X') j++;

    if (i === n && j === n) return true;
    if (i === n || j === n) return false;

    if (start[i] !== result[j]) return false;

    if (start[i] === 'L' && i < j) return false;
    if (start[i] === 'R' && i > j) return false;

    i++;
    j++;
  }

  return true;
};
```

### Go

> 源码：[777 Swap Adjacent in LR String.go](./777%20Swap%20Adjacent%20in%20LR%20String.go)

```go
// @desc see:https://leetcode.com/problems/swap-adjacent-in-lr-string/description/

func canTransform(start string, end string) bool {
	n := len(start)
	i, j := 0, 0
	for {
		for i < n && start[i] == 'X' {
			i++
		}
		for j < n && end[j] == 'X' {
			j++
		}
		if i == n && j == n {
			return true
		}
		if i == n || j == n || start[i] != end[j] {
			return false
		}
		if start[i] == 'L' && i < j {
			return false
		}
		if start[i] == 'R' && i > j {
			return false
		}
		i, j = i+1, j+1
	}
}
```

### Rust

> 源码：[777 Swap Adjacent in LR String.rs](./777%20Swap%20Adjacent%20in%20LR%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/swap-adjacent-in-lr-string/description/

impl Solution {
    pub fn can_transform(start: String, end: String) -> bool {
        let filter = |&(_, c): &(usize, u8)| c != b'X';
        let mut left_iter = start.bytes().enumerate().filter(filter);
        let mut right_iter = end.bytes().enumerate().filter(filter);

        loop {
            match (left_iter.next(), right_iter.next()) {
                (None, None) => return true,
                (Some((left_index, b'L')), Some((right_index, b'L'))) => {
                    if left_index < right_index {
                        return false;
                    }
                }
                (Some((left_index, b'R')), Some((right_index, b'R'))) => {
                    if right_index < left_index {
                        return false;
                    }
                }
                _ => return false,
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #777](https://leetcode.cn/problems/swap-adjacent-in-lr-string/description/) · [LeetCode #777](https://leetcode.com/problems/swap-adjacent-in-lr-string/description/)。
