# [3675. 转换字符串的最小操作次数 (Minimum Operations to Transform String)](https://leetcode.cn/problems/minimum-operations-to-transform-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-transform-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-transform-string/description/) | 源码：[JavaScript](./3675%20Minimum%20Operations%20to%20Transform%20String.js) · [Go](./3675%20Minimum%20Operations%20to%20Transform%20String.go) · [Rust](./3675%20Minimum%20Operations%20to%20Transform%20String.rs)

## 题目描述

<p>给你一个仅由小写英文字母组成的字符串 <code>s</code>。</p>

<p>你可以执行以下操作任意次（包括零次）：</p>

<ul>
	<li>
	<p>选择字符串中出现的一个字符 <code>c</code>，并将&nbsp;<strong>每个&nbsp;</strong>出现的 <code>c</code> 替换为英文字母表中&nbsp;<strong>下一个&nbsp;</strong>小写字母。</p>
	</li>
</ul>

<p>返回将 <code>s</code> 转换为仅由 <code>'a'</code> 组成的字符串所需的最小操作次数。</p>

<p><strong>注意：</strong>字母表是循环的，因此 <code>'z'</code> 的下一个字母是 <code>'a'</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "yz"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>'y'</code> 变为 <code>'z'</code>，得到 <code>"zz"</code>。</li>
	<li>将 <code>'z'</code> 变为 <code>'a'</code>，得到 <code>"aa"</code>。</li>
	<li>因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "a"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串 <code>"a"</code> 已经由 <code>'a'</code> 组成。因此，答案是 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 一次操作把某种字母同时变成其后继，目标是全 $a$。字母只能沿字母表前进并在 $z$ 后回到 $a$，因此每种非 $a$ 字符必须独立走到 $a$。
>
> 操作可并行作用在同一字母上，总次数由「离 $a$ 最远」的那个字符决定，即 $26-(c-\texttt{a})$ 的最大值。
>
> 全为 $a$ 时答案为 $0$。一次扫描取最大距离即可。

根据题目描述，我们一定是先从字符 'b' 开始，依次将每个字符变为下一个字符，直到变为 'a'。因此，我们只需要统计字符串中距离 'a' 最远的字符与 'a' 的距离，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> One operation advances every occurrence of a chosen letter. The target is the all-$a$ string, so each non-$a$ character must walk forward to $a$.
>
> Operations on the same letter apply in parallel, and the total is the farthest distance to $a$, i.e. the maximum of $26-(c-\texttt{a})$.
>
> An all-$a$ string needs $0$ operations. One scan records that maximum.

According to the problem description, we always start from the character 'b' and successively change each character to the next one until it becomes 'a'. Therefore, we only need to find the character in the string that is farthest from 'a' and calculate its distance to 'a' to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化最大步数 ans = 0"]
    A --> B["遍历每个字符 c"]
    B --> C{"c 不等于 a?"}
    C -->|"是"| D["计算到 a 步数 26 - (c - a) 并更新 ans 最大值"]
    C -->|"否"| E{"还有未扫描字符?"}
    D --> E
    E -->|"是"| B
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3675 Minimum Operations to Transform String.js](./3675%20Minimum%20Operations%20to%20Transform%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minOperations(s) {
    let ans = 0;
    for (const c of s){
        if (c !== 'a') {
            ans = Math.max(ans, 26 - (c.charCodeAt(0) - 97));
        }
    }
    return ans;
}
```

### Go

> 源码：[3675 Minimum Operations to Transform String.go](./3675%20Minimum%20Operations%20to%20Transform%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-string/description/

func minOperations(s string) (ans int) {
	for _, c := range s {
		if c != 'a' {
			ans = max(ans, 26-int(c-'a'))
		}
	}
	return
}
```

### Rust

> 源码：[3675 Minimum Operations to Transform String.rs](./3675%20Minimum%20Operations%20to%20Transform%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-string/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        u32::from(s.bytes().filter(|&c| c != b'a').min().map_or(0, |c| b'z' + 1 - c)).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3675](https://leetcode.cn/problems/minimum-operations-to-transform-string/description/) · [LeetCode #3675](https://leetcode.com/problems/minimum-operations-to-transform-string/description/)。
