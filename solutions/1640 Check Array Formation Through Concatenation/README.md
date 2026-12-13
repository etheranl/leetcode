# [1640. 能否连接形成数组 (Check Array Formation Through Concatenation)](https://leetcode.cn/problems/check-array-formation-through-concatenation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/check-array-formation-through-concatenation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-array-formation-through-concatenation/description/) | 源码：[JavaScript](./1640%20Check%20Array%20Formation%20Through%20Concatenation.js) · [Go](./1640%20Check%20Array%20Formation%20Through%20Concatenation.go) · [Rust](./1640%20Check%20Array%20Formation%20Through%20Concatenation.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> ，数组中的每个整数 <strong>互不相同</strong> 。另有一个由整数数组构成的数组 <code>pieces</code>，其中的整数也 <strong>互不相同</strong> 。请你以 <strong>任意顺序</strong> 连接 <code>pieces</code> 中的数组以形成 <code>arr</code> 。但是，<strong>不允许</strong> 对每个数组 <code>pieces[i]</code> 中的整数重新排序。</p>

<p>如果可以连接<em> </em><code>pieces</code> 中的数组形成 <code>arr</code> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [15,88], pieces = [[88],[15]]
<strong>输出：</strong>true
<strong>解释：</strong>依次连接 <code>[15]</code> 和 <code>[88]</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [49,18,16], pieces = [[16,18,49]]
<strong>输出：</strong>false
<strong>解释：</strong>即便数字相符，也不能重新排列 pieces[0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [91,4,64,78], pieces = [[78],[4,64],[91]]
<strong>输出：</strong>true
<strong>解释：</strong>依次连接 <code>[91]</code>、<code>[4,64]</code> 和 <code>[78]</code></pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pieces.length &lt;= arr.length &lt;= 100</code></li>
	<li><code>sum(pieces[i].length) == arr.length</code></li>
	<li><code>1 &lt;= pieces[i].length &lt;= arr.length</code></li>
	<li><code>1 &lt;= arr[i], pieces[i][j] &lt;= 100</code></li>
	<li><code>arr</code> 中的整数 <strong>互不相同</strong></li>
	<li><code>pieces</code> 中的整数 <strong>互不相同</strong>（也就是说，如果将 <code>pieces</code> 扁平化成一维数组，数组中的所有整数互不相同）</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 零件内部顺序固定且元素互异，只需沿 $\textit{arr}$ 依次找到以当前值为首的零件并核对整段。 $n \le 100$，每次线性查找零件即可。
>
> 指针 $i$ 扫描 $\textit{arr}$，在 $\textit{pieces}$ 中找首元素等于 $\textit{arr}[i]$ 的一段，匹配失败则无法拼接。

遍历 $\textit{arr}$，在 $\textit{pieces}$ 中找到首元素等于当前 `arr[i]` 的数组项，如果找不到，直接返回 `false`。

如果找到了，我们记数组项为 `pieces[k]`，然后继续往后遍历 `arr[i]` 和 `pieces[k]`，直至 `pieces[k]` 遍历完或者元素不等。

遍历结束，返回 `true`。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each piece is ordered and values are unique, so we walk $\textit{arr}$ and match the piece that starts with the current value. $n \le 100$ allows a linear search for that piece.
>
> Pointer $i$ scans $\textit{arr}$ and looks up the piece whose first element is $\textit{arr}[i]$; a failed match means we cannot form the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标数组 arr 与碎片 pieces"]) --> A["以各片段首元素为键存入哈希表 d"]
    A --> B["从 i = 0 扫描数组 arr"]
    B --> C{"哈希表 d 中存在 arr[i]?"}
    C -->|"否"| D(["返回 false"])
    C -->|"是"| E["取出对应片段 p 逐元素与 arr[i++] 比对"]
    E --> F{"片段内有元素不匹配?"}
    F -->|"是"| D
    F -->|"否"| G{"i 是否已到达 arr 末尾?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1640 Check Array Formation Through Concatenation.js](./1640%20Check%20Array%20Formation%20Through%20Concatenation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-array-formation-through-concatenation/description/
 */

/**
 * @param {number[]} arr
 * @param {number[][]} pieces
 * @return {boolean}
 */
var canFormArray = function (arr, pieces) {
    const d = new Map();
    for (const p of pieces) {
        d.set(p[0], p);
    }
    for (let i = 0; i < arr.length;) {
        if (!d.has(arr[i])) {
            return false;
        }
        const p = d.get(arr[i]);
        for (const v of p) {
            if (arr[i++] != v) {
                return false;
            }
        }
    }
    return true;
};
```

### Go

> 源码：[1640 Check Array Formation Through Concatenation.go](./1640%20Check%20Array%20Formation%20Through%20Concatenation.go)

```go
// @desc see:https://leetcode.com/problems/check-array-formation-through-concatenation/description/

func canFormArray(arr []int, pieces [][]int) bool {
	for i := 0; i < len(arr); {
		k := 0
		for k < len(pieces) && pieces[k][0] != arr[i] {
			k++
		}
		if k == len(pieces) {
			return false
		}
		j := 0
		for j < len(pieces[k]) && arr[i] == pieces[k][j] {
			i, j = i+1, j+1
		}
	}
	return true
}
```

### Rust

> 源码：[1640 Check Array Formation Through Concatenation.rs](./1640%20Check%20Array%20Formation%20Through%20Concatenation.rs)

```rust
// @desc see:https://leetcode.com/problems/check-array-formation-through-concatenation/description/

use std::collections::HashMap;
impl Solution {
    pub fn can_form_array(arr: Vec<i32>, pieces: Vec<Vec<i32>>) -> bool {
        let n = arr.len();
        let mut map = HashMap::new();
        for (i, v) in pieces.iter().enumerate() {
            map.insert(v[0], i);
        }
        let mut i = 0;
        while i < n {
            match map.get(&arr[i]) {
                None => {
                    return false;
                }
                Some(&j) => {
                    for &item in pieces[j].iter() {
                        if item != arr[i] {
                            return false;
                        }
                        i += 1;
                    }
                }
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1640](https://leetcode.cn/problems/check-array-formation-through-concatenation/description/) · [LeetCode #1640](https://leetcode.com/problems/check-array-formation-through-concatenation/description/)。
