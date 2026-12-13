# [165. 比较版本号 (Compare Version Numbers)](https://leetcode.cn/problems/compare-version-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/compare-version-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compare-version-numbers/description/) | 源码：[JavaScript](./165%20Compare%20Version%20Numbers.js) · [Go](./165%20Compare%20Version%20Numbers.go) · [Rust](./165%20Compare%20Version%20Numbers.rs)

## 题目描述

<p>给你两个 <strong>版本号字符串</strong>&nbsp;<code>version1</code> 和 <code>version2</code> ，请你比较它们。版本号由被点&nbsp;<code>'.'</code> 分开的修订号组成。<strong>修订号的值</strong> 是它 <strong>转换为整数</strong> 并忽略前导零。</p>

<p>比较版本号时，请按 <strong>从左到右的顺序</strong> 依次比较它们的修订号。如果其中一个版本字符串的修订号较少，则将缺失的修订号视为 <code>0</code>。</p>

<p>返回规则如下：</p>

<ul>
	<li>如果&nbsp;<code><em>version1&nbsp;</em>&lt;&nbsp;<em>version2</em></code> 返回 <code>-1</code>，</li>
	<li>如果&nbsp;<code><em>version1&nbsp;</em>&gt;&nbsp;<em>version2</em></code>&nbsp;返回&nbsp;<code>1</code>，</li>
	<li>除此之外返回 <code>0</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">version1 = "1.2", version2 = "1.10"</span></p>

<p><strong>输出：</strong><span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>version1 的第二个修订号为&nbsp;"2"，version2 的第二个修订号为 "10"：2 &lt; 10，所以 version1 &lt; version2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">version1 = "1.01", version2 = "1.001"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>忽略前导零，"01" 和 "001" 都代表相同的整数 "1"。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">version1 = "1.0", version2 = "1.0.0.0"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>version1 有更少的修订号，每个缺失的修订号按 "0" 处理。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= version1.length, version2.length &lt;= 500</code></li>
	<li><code>version1</code> 和 <code>version2</code> 仅包含数字和 <code>'.'</code></li>
	<li><code>version1</code> 和 <code>version2</code> 都是 <strong>有效版本号</strong></li>
	<li><code>version1</code> 和 <code>version2</code> 的所有修订号都可以存储在 <strong>32 位整数</strong> 中</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 按修订号逐段比较，缺省段视为 $0$，前导零不影响数值。拆成整数数组再比较要额外空间。长度不超过 $500$，双指针同步扫，遇到点就结算当前段，较短的一侧用 $0$ 补齐，直到分出大小或两端结束。

同时遍历两个字符串，用两个指针 $i$ 和 $j$ 分别指向两个字符串的当前位置，初始时 $i = j = 0$。

每次取出两个字符串中对应的修订号，记为 $a$ 和 $b$，比较 $a$ 和 $b$ 的大小，如果 $a \lt b$，则返回 $-1$；如果 $a \gt b$，则返回 $1$；如果 $a = b$，则继续比较下一对修订号。

时间复杂度 $O(\max(m, n))$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是两个字符串的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Compare revision numbers; missing parts are $0$ and leading zeros do not count. Splitting into integer arrays uses extra space. Lengths are at most $500$. Two pointers scan together, finish a part at each dot, and treat a missing side as $0$ until they differ or both end.

Traverse both strings simultaneously using two pointers $i$ and $j$, which point to the current positions in each string, starting with $i = j = 0$.

Each time, extract the corresponding revision numbers from both strings, denoted as $a$ and $b$. Compare $a$ and $b$: if $a \lt b$, return $-1$; if $a \gt b$, return $1$; if $a = b$, continue to compare the next pair of revision numbers.

The time complexity is $O(\max(m, n))$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the two strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入版本号 version1, version2"]) --> A["按小数点逐段解析当前修订号整数 a, b"]
    A --> B["短串缺失段按 0 补齐"]
    B --> C{"比较 a 与 b 大小?"}
    C -->|"a 小于 b"| D(["返回 -1"])
    C -->|"a 大于 b"| E(["返回 1"])
    C -->|"相等"| F{"两串是否均已读完?"}
    F -->|"否"| A
    F -->|"是"| Z(["返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[165 Compare Version Numbers.js](./165%20Compare%20Version%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/compare-version-numbers/description/
 */

/**
 * @param {string} version1
 * @param {string} version2
 * @return {number}
 */
var compareVersion = function (version1, version2) {
  const a = version1.split('.'), b = version2.split('.');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = Number(a[i] || 0), y = Number(b[i] || 0);
    if (x !== y) return x < y ? -1 : 1;
  }
  return 0;
};
```

### Go

> 源码：[165 Compare Version Numbers.go](./165%20Compare%20Version%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/compare-version-numbers/description/

func compareVersion(version1 string, version2 string) int {
	m, n := len(version1), len(version2)
	for i, j := 0, 0; i < m || j < n; i, j = i+1, j+1 {
		var a, b int
		for i < m && version1[i] != '.' {
			a = a*10 + int(version1[i]-'0')
			i++
		}
		for j < n && version2[j] != '.' {
			b = b*10 + int(version2[j]-'0')
			j++
		}
		if a < b {
			return -1
		}
		if a > b {
			return 1
		}
	}
	return 0
}
```

### Rust

> 源码：[165 Compare Version Numbers.rs](./165%20Compare%20Version%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/compare-version-numbers/description/

impl Solution {
    pub fn compare_version(version1: String, version2: String) -> i32 {
        let (bytes1, bytes2) = (version1.as_bytes(), version2.as_bytes());
        let (m, n) = (bytes1.len(), bytes2.len());
        let (mut i, mut j) = (0, 0);

        while i < m || j < n {
            let mut a = 0;
            let mut b = 0;

            while i < m && bytes1[i] != b'.' {
                a = a * 10 + (bytes1[i] - b'0') as i32;
                i += 1;
            }
            while j < n && bytes2[j] != b'.' {
                b = b * 10 + (bytes2[j] - b'0') as i32;
                j += 1;
            }

            if a != b {
                return if a < b { -1 } else { 1 };
            }

            i += 1;
            j += 1;
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #165](https://leetcode.cn/problems/compare-version-numbers/description/) · [LeetCode #165](https://leetcode.com/problems/compare-version-numbers/description/)。
