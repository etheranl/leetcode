# [1153. 字符串转化 (String Transforms Into Another String) 🔒](https://leetcode.cn/problems/string-transforms-into-another-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/string-transforms-into-another-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-transforms-into-another-string/description/) | 源码：[JavaScript](./1153%20String%20Transforms%20Into%20Another%20String.js) · [Go](./1153%20String%20Transforms%20Into%20Another%20String.go) · [Rust](./1153%20String%20Transforms%20Into%20Another%20String.rs)

## 题目描述

<p>给出两个长度相同的字符串&nbsp;<code>str1</code>&nbsp;和 <code>str2</code>。请你帮忙判断字符串 <code>str1</code> 能不能在 <strong>零次</strong>&nbsp;或 <strong>多次</strong>&nbsp;<em>转化</em>&nbsp;后变成字符串 <code>str2</code>。</p>

<p>每一次转化时，你可以将 <code>str1</code> 中出现的&nbsp;<strong>所有</strong>&nbsp;相同字母变成其他&nbsp;<strong>任何</strong>&nbsp;小写英文字母。</p>

<p>只有在字符串 <code>str1</code>&nbsp;能够通过上述方式顺利转化为字符串 <code>str2</code>&nbsp;时才能返回 <code>true</code>&nbsp;。​​</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>str1 = "aabcc", str2 = "ccdee"
<strong>输出：</strong>true
<strong>解释：</strong>将 'c' 变成 'e'，然后把 'b' 变成 'd'，接着再把 'a' 变成 'c'。注意，转化的顺序也很重要。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>str1 = "leetcode", str2 = "codeleet"
<strong>输出：</strong>false
<strong>解释：</strong>我们没有办法能够把 str1 转化为 str2。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= str1.length == str2.length &lt;= 10<sup>4</sup></code></li>
	<li><code>str1</code>&nbsp;和 <code>str2</code> 中都只会出现小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每次把某字符的全部出现改成另一字符，映射必须是函数：同一源字符不能指向两个目标。若 `str1=str2` 则已完成。
>
> 否则还须有空闲字符作「临时桶」，否则成环时无处中转；`str2` 用满 $26$ 个字母即无空闲，无法转换。哈希表记录并校验映射即可。

我们可以先判断 `str1` 和 `str2` 是否相等，若相等，直接返回 `true`。

然后我们统计 `str2` 中每个字母出现的次数，若出现的次数等于 $26$，说明 `str2` 包含了所有的小写字母，那么无论 `str1` 如何转换，都无法得到 `str2`，直接返回 `false`。

否则，我们用数组或哈希表 `d` 记录 `str1` 中每个字母转换后的字母。遍历字符串 `str1` 和 `str2`，若 `str1` 中的某个字母已经转换过，那么其转换后的字母必须与 `str2` 中对应位置的字母相同，否则返回 `false`。

遍历结束后，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $\textit{str1}$ 的长度，而 $C$ 为字符集大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each move rewrites every occurrence of a character, so the mapping must be a function: one source cannot send two targets. Equal strings are already done.
>
> Otherwise a free character is needed as a temporary bucket when the mapping contains a cycle; if `str2` uses all $26$ letters, none remains. A map records and checks the mapping.

First, we can check if `str1` and `str2` are equal. If they are, return `true` directly.

Then we count the occurrence of each letter in `str2`. If the occurrence equals $26$, it means `str2` contains all lowercase letters. In this case, no matter how `str1` is transformed, it cannot become `str2`, so return `false` directly.

Otherwise, we use an array or hash table `d` to record the letter each letter in `str1` is transformed to. We traverse the strings `str1` and `str2`. If a letter in `str1` has been transformed, the transformed letter must be the same as the corresponding letter in `str2`, otherwise return `false`.

After the traversal, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{str1}$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长串 str1 与 str2"]) --> A{"str1 = str2?"}
    A -->|"是"| B(["无需转化, 返回 true"])
    A -->|"否"| C{"str2 是否用满 26 个字母?"}
    C -->|"是"| D(["无临时中转字母, 返回 false"])
    C -->|"否"| E["哈希表遍历校验 str1[i] → str2[i] 映射唯一"]
    E --> F{"存在一对多冲突?"}
    F -->|"是"| D
    F -->|"否"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1153 String Transforms Into Another String.js](./1153%20String%20Transforms%20Into%20Another%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-transforms-into-another-string/description/
 */

function canConvert(str1, str2) {
    if (str1 === str2) {
        return true;
    }
    if (new Set(str2).size === 26) {
        return false;
    }
    const d = new Map();
    for (const [i, c] of str1.split('').entries()){
        if (!d.has(c)) {
            d.set(c, str2[i]);
        } else if (d.get(c) !== str2[i]) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[1153 String Transforms Into Another String.go](./1153%20String%20Transforms%20Into%20Another%20String.go)

```go
// @desc see:https://leetcode.com/problems/string-transforms-into-another-string/description/

func canConvert(str1 string, str2 string) bool {
	if str1 == str2 {
		return true
	}
	s := map[rune]bool{}
	for _, c := range str2 {
		s[c] = true
		if len(s) == 26 {
			return false
		}
	}
	d := [26]int{}
	for i, c := range str1 {
		a, b := int(c-'a'), int(str2[i]-'a')
		if d[a] == 0 {
			d[a] = b + 1
		} else if d[a] != b+1 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1153 String Transforms Into Another String.rs](./1153%20String%20Transforms%20Into%20Another%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/string-transforms-into-another-string/description/

impl Solution {
    pub fn can_convert(str1: String, str2: String) -> bool {
        if str1 == str2 {
            return true;
        }
        let mut seen = [false; 26];
        let mut distinct = 0;
        for b in str2.bytes() {
            let idx = (b - b'a') as usize;
            if !seen[idx] {
                seen[idx] = true;
                distinct += 1;
                if distinct == 26 {
                    return false;
                }
            }
        }
        let mut map = [None; 26];
        for (a, b) in str1.bytes().zip(str2.bytes()) {
            let idx = (a - b'a') as usize;
            match map[idx] {
                None => map[idx] = Some(b),
                Some(prev) if prev != b => return false,
                _ => {}
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1153](https://leetcode.cn/problems/string-transforms-into-another-string/description/) · [LeetCode #1153](https://leetcode.com/problems/string-transforms-into-another-string/description/)。
