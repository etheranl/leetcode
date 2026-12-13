# [3980. 变换二进制字符串的最少操作次数 (Minimum Operations to Transform Binary String)](https://leetcode.cn/problems/minimum-operations-to-transform-binary-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-transform-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/) | 源码：[JavaScript](./3980%20Minimum%20Operations%20to%20Transform%20Binary%20String.js) · [Go](./3980%20Minimum%20Operations%20to%20Transform%20Binary%20String.go) · [Rust](./3980%20Minimum%20Operations%20to%20Transform%20Binary%20String.rs)

## 题目描述

<p>给你两个长度同为 <code>n</code> 的二进制字符串 <code>s1</code> 和 <code>s2</code> 。</p>

<p>你可以对 <code>s1</code>&nbsp;以任意顺序执行以下操作&nbsp;<strong>任意&nbsp;</strong>次：</p>

<ul>
	<li>选择一个满足 <code>s1[i]</code> 为 <code>'0'</code> 的下标 <code>i</code> ，并将其更改为 <code>'1'</code> 。</li>
	<li>选择一个满足 <code>0 &lt;= i &lt; n - 1</code> 且 <code>s1[i]</code> 和 <code>s1[i + 1]</code> 均为 <code>'1'</code> 的下标 <code>i</code> 。将这两个字符都更改为 <code>'0'</code> 。</li>
</ul>

<p>返回使 <code>s1</code> <strong>等于</strong> <code>s2</code> 所需的&nbsp;<strong>最小&nbsp;</strong>操作次数。如果无法使 <code>s1</code> 等于 <code>s2</code> ，则返回 -1 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s1 = "11", s2 = "00"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>在一次操作中将下标 0 和 1 从 <code>'1'</code> 更改为 <code>'0'</code> ，这样 <code>"11"</code> 就变成了 <code>"00"</code> 。因此，答案为 1 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s1 = "01", s2 = "10"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将下标 0 从 <code>'0'</code> 更改为 <code>'1'</code> ，这样 <code>"01"</code> 就变成了 <code>"11"</code> 。</li>
	<li>将下标 0 和 1 从 <code>'1'</code> 更改为 <code>'0'</code> ，这样 <code>"11"</code> 就变成了 <code>"00"</code> 。</li>
	<li>将下标 0 从 <code>'0'</code> 更改为 <code>'1'</code> ，这样 <code>"00"</code> 就变成了 <code>"10"</code> 。</li>
	<li>因此，答案为 3 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s1 = "1", s2 = "0"</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>第一个操作不能将 <code>'1'</code> 更改为 <code>'0'</code> ，而第二个操作需要两个相邻的字符。因此，这是不可能的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s1.length == s2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s1</code> 和 <code>s2</code> 仅由 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 操作一把单个 $0$ 变 $1$，操作二把相邻 `11` 变 `00`，二者可逆地改写局部。 $n\le 10^5$，不能搜索操作序列。
>
> 从左到右贪心：若当前位已与目标相同则跳过；若为 $0$ 而目标为 $1$，执行操作一；若为 $1$ 而目标为 $0$，必须与下一位组成 `11` 再翻成 `00`，否则无解。
>
> 仓库中该题尚无实现代码，思考止于「按位贪心匹配两种操作」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Operation one turns a single $0$ into $1$; operation two turns adjacent `11` into `00`. $n\le 10^5$ forbids searching operation sequences.
>
> Greedy left to right: a bit that already matches is skipped; a $0$ that should be $1$ uses operation one; a $1$ that should be $0$ must pair with the next bit as `11` and flip both, otherwise it is impossible.
>
> This directory has no implemented solution yet; the walkthrough stops at that per-bit greedy.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入源串 s1 与目标串 s2"]) --> A["初始化进位翻转标记 changed=false"]
    A --> B["逐位计算当前有效字符 curr 并比对 s2[i]"]
    B --> C{"curr 与 s2[i] 比较?"}
    C -->|"相等"| B
    C -->|"curr=0 且目标=1"| D["单点 0→1 操作并计 1 次"]
    C -->|"curr=1 且目标=0"| E{"下一位是否为 1?"}
    E -->|"是"| F["执行相邻 11→00 并置 changed=true 计 1 次"]
    E -->|"否或越界"| G(["返回 -1 无解"])
    D --> B
    F --> B
    B -->|"匹配完成"| Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3980 Minimum Operations to Transform Binary String.js](./3980%20Minimum%20Operations%20to%20Transform%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minOperations = function(s1, s2) {
  const n = s1.length;
  if (n === 1 && s1[0] === '1' && s2[0] === '0') return -1;
  let result = 0;
  let changed = false;
  for (let i = 0; i < n; i++) {
    const curr = changed ? '0' : s1[i];
    changed = false;
    if (curr === s2[i]) continue;
    if (curr === '0') {
      result += 1;
    } else if (i + 1 < n) {
      result += s1[i + 1] === '1' ? 1 : 2;
      changed = true;
    } else {
      result += 2;
    }
  }
  return result;
};
```

### Go

> 源码：[3980 Minimum Operations to Transform Binary String.go](./3980%20Minimum%20Operations%20to%20Transform%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/

func minOperations(s1 string, s2 string) int {
	n := len(s1)
	if n == 1 && s1[0] == '1' && s2[0] == '0' {
		return -1
	}
	result := 0
	changed := false
	for i := 0; i < n; i++ {
		curr := s1[i]
		if changed {
			curr = '0'
		}
		changed = false
		if curr == s2[i] {
			continue
		}
		if curr == '0' {
			result++
		} else if i+1 < n {
			if s1[i+1] == '1' {
				result++
			} else {
				result += 2
			}
			changed = true
		} else {
			result += 2
		}
	}
	return result
}
```

### Rust

> 源码：[3980 Minimum Operations to Transform Binary String.rs](./3980%20Minimum%20Operations%20to%20Transform%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/

impl Solution {
    pub fn min_operations(s1: String, s2: String) -> i32 {
        let s1 = s1.as_bytes();
        let s2 = s2.as_bytes();
        let n = s1.len();
        if n == 1 && s1[0] == b'1' && s2[0] == b'0' {
            return -1;
        }
        let mut result = 0;
        let mut changed = false;
        for i in 0..n {
            let curr = if changed { b'0' } else { s1[i] };
            changed = false;
            if curr == s2[i] {
                continue;
            }
            if curr == b'0' {
                result += 1;
            } else if i + 1 < n {
                result += if s1[i + 1] == b'1' { 1 } else { 2 };
                changed = true;
            } else {
                result += 2;
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3980](https://leetcode.cn/problems/minimum-operations-to-transform-binary-string/description/) · [LeetCode #3980](https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/)。
