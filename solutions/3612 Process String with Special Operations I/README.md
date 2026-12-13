# [3612. 用特殊操作处理字符串 I (Process String with Special Operations I)](https://leetcode.cn/problems/process-string-with-special-operations-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/process-string-with-special-operations-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/process-string-with-special-operations-i/description/) | 源码：[JavaScript](./3612%20Process%20String%20with%20Special%20Operations%20I.js) · [Go](./3612%20Process%20String%20with%20Special%20Operations%20I.go) · [Rust](./3612%20Process%20String%20with%20Special%20Operations%20I.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，它由小写英文字母和特殊字符：<code>*</code>、<code>#</code> 和 <code>%</code> 组成。</p>

<p>请根据以下规则从左到右处理 <code>s</code>&nbsp;中的字符，构造一个新的字符串 <code>result</code>：</p>

<ul>
	<li>如果字符是 <strong>小写</strong> 英文字母，则将其添加到 <code>result</code> 中。</li>
	<li>字符 <code>'*'</code> 会&nbsp;<strong>删除</strong> <code>result</code> 中的最后一个字符（如果存在）。</li>
	<li>字符 <code>'#'</code> 会&nbsp;<strong>复制&nbsp;</strong>当前的 <code>result</code> 并&nbsp;<strong>追加&nbsp;</strong>到其自身后面。</li>
	<li>字符 <code>'%'</code> 会&nbsp;<strong>反转&nbsp;</strong>当前的 <code>result</code>。</li>
</ul>

<p>在处理完 <code>s</code> 中的所有字符后，返回最终的字符串 <code>result</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "a#b%*"</span></p>

<p><strong>输出：</strong> <span class="example-io">"ba"</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>s[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">当前 <code>result</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>'a'</code></td>
			<td style="border: 1px solid black;">添加 <code>'a'</code></td>
			<td style="border: 1px solid black;"><code>"a"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>'#'</code></td>
			<td style="border: 1px solid black;">复制 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"aa"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>'b'</code></td>
			<td style="border: 1px solid black;">添加 <code>'b'</code></td>
			<td style="border: 1px solid black;"><code>"aab"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>'%'</code></td>
			<td style="border: 1px solid black;">反转 <code>result</code></td>
			<td style="border: 1px solid black;"><code>"baa"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;"><code>'*'</code></td>
			<td style="border: 1px solid black;">删除最后一个字符</td>
			<td style="border: 1px solid black;"><code>"ba"</code></td>
		</tr>
	</tbody>
</table>

<p>因此，最终的 <code>result</code> 是 <code>"ba"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "z*#"</span></p>

<p><strong>输出：</strong> <span class="example-io">""</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>s[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">当前 <code>result</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>'z'</code></td>
			<td style="border: 1px solid black;">添加 <code>'z'</code></td>
			<td style="border: 1px solid black;"><code>"z"</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>'*'</code></td>
			<td style="border: 1px solid black;">删除最后一个字符</td>
			<td style="border: 1px solid black;"><code>""</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>'#'</code></td>
			<td style="border: 1px solid black;">复制字符串</td>
			<td style="border: 1px solid black;"><code>""</code></td>
		</tr>
	</tbody>
</table>

<p>因此，最终的 <code>result</code> 是 <code>""</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 20</code></li>
	<li><code>s</code> 只包含小写英文字母和特殊字符 <code>*</code>、<code>#</code> 和 <code>%</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 操作定义在当前结果串上，字母追加、`*` 删末位、`#` 复制、`%` 反转。 $n$ 不大，直接用列表模拟即可。
>
> `#` 可能使长度倍增，最坏达指数级，但仍是题目允许的物化方式。`*` 在空串上应忽略，避免越界。
>
> 按字符顺序执行后拼接列表。同一结构同时支持尾部删除、整段复制与原地反转。

我们直接模拟题目中的操作即可。我们使用一个列表 $\textit{result}$ 来存储当前的结果字符串。遍历输入字符串 $s$ 中的每个字符，根据字符的类型执行相应的操作：

- 如果字符是小写英文字母，则将其添加到 $\textit{result}$ 中。
- 如果字符是 `*`，则删除 $\textit{result}$ 中的最后一个字符（如果存在）。
- 如果字符是 `#`，则将 $\textit{result}$ 复制一遍并追加到其自身后面。
- 如果字符是 `%`，则反转 $\textit{result}$。

最后，我们将 $\textit{result}$ 转换为字符串并返回。

时间复杂度 $O(2^n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。最坏情况下，可能会因为 `#` 操作导致 $\textit{result}$ 的长度每次翻倍，因此时间复杂度是指数级的。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Operations act on the current result: append a letter, pop on `*`, duplicate on `#`, reverse on `%`. $n$ is small enough to simulate with a list.
>
> `#` may double the length, which is worst-case exponential yet the intended materialization. Ignore `*` on an empty result so the list is never popped past the start.
>
> Apply characters in order and join. One list supports a tail delete, a full copy, and an in-place reverse.

We can directly simulate the operations described in the problem. We use a list $\textit{result}$ to store the current result string. For each character in the input string $s$, we perform the corresponding operation based on the character type:

- If the character is a lowercase English letter, add it to $\textit{result}$.
- If the character is `*`, delete the last character in $\textit{result}$ (if it exists).
- If the character is `#`, copy $\textit{result}$ and append it to itself.
- If the character is `%`, reverse $\textit{result}$.

Finally, we convert $\textit{result}$ to a string and return it.

The time complexity is $O(2^n)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$. In the worst case, the `#` operation may cause the length of $\textit{result}$ to double each time, resulting in exponential time complexity.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入操作字符串 s"]) --> A["初始化字符数组 result"]
    A --> B["依次遍历字符串中的字符 c"]
    B --> C{"判断 c 的操作类型"}
    C -->|"字母"| D["将字母追加到 result 末尾"]
    C -->|"星号"| E["若 result 非空则弹出末位"]
    C -->|"井号"| F["复制 result 并追加到自身末尾"]
    C -->|"百分号"| G["原地反转 result 数组"]
    D --> Z(["遍历结束拼接数组返回字符串"])
    E --> Z
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3612 Process String with Special Operations I.js](./3612%20Process%20String%20with%20Special%20Operations%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/process-string-with-special-operations-i/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function processStr(s) {
    const result = [];
    for (const c of s){
        if (/[a-zA-Z]/.test(c)) {
            result.push(c);
        } else if (c === '*') {
            if (result.length > 0) {
                result.pop();
            }
        } else if (c === '#') {
            result.push(...result);
        } else if (c === '%') {
            result.reverse();
        }
    }
    return result.join('');
}
```

### Go

> 源码：[3612 Process String with Special Operations I.go](./3612%20Process%20String%20with%20Special%20Operations%20I.go)

```go
// @desc see:https://leetcode.com/problems/process-string-with-special-operations-i/description/

func processStr(s string) string {
	var result []rune
	for _, c := range s {
		if unicode.IsLetter(c) {
			result = append(result, c)
		} else if c == '*' {
			if len(result) > 0 {
				result = result[:len(result)-1]
			}
		} else if c == '#' {
			result = append(result, result...)
		} else if c == '%' {
			slices.Reverse(result)
		}
	}
	return string(result)
}
```

### Rust

> 源码：[3612 Process String with Special Operations I.rs](./3612%20Process%20String%20with%20Special%20Operations%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/process-string-with-special-operations-i/description/

use std::collections::VecDeque;

impl Solution {
    pub fn process_str(s: String) -> String {
        let mut queue = VecDeque::<u8>::new();
        let mut reversed = false;

        for c in s.bytes() {
            match (c, reversed) {
                (b'*', false) => {
                    queue.pop_back();
                }
                (b'*', true) => {
                    queue.pop_front();
                }
                (b'#', false) => {
                    for i in 0..queue.len() {
                        queue.push_back(queue[i]);
                    }
                }
                (b'#', true) => {
                    let i = queue.len().wrapping_sub(1);

                    for _ in 0..queue.len() {
                        queue.push_front(queue[i]);
                    }
                }
                (b'%', _) => reversed = !reversed,
                (c, false) => queue.push_back(c),
                (c, true) => queue.push_front(c),
            }
        }

        let s = s.into_bytes();
        let mut result = s;

        result.clear();

        if reversed {
            result.extend(queue.into_iter().rev());
        } else {
            result.extend(queue);
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3612](https://leetcode.cn/problems/process-string-with-special-operations-i/description/) · [LeetCode #3612](https://leetcode.com/problems/process-string-with-special-operations-i/description/)。
