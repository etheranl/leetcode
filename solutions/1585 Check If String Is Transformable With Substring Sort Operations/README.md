# [1585. 检查字符串是否可以通过排序子字符串得到另一个字符串 (Check If String Is Transformable With Substring Sort Operations)](https://leetcode.cn/problems/check-if-string-is-transformable-with-substring-sort-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-string-is-transformable-with-substring-sort-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/description/) | 源码：[JavaScript](./1585%20Check%20If%20String%20Is%20Transformable%20With%20Substring%20Sort%20Operations.js) · [Go](./1585%20Check%20If%20String%20Is%20Transformable%20With%20Substring%20Sort%20Operations.go) · [Rust](./1585%20Check%20If%20String%20Is%20Transformable%20With%20Substring%20Sort%20Operations.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;，请你通过若干次以下操作将字符串&nbsp;<code>s</code>&nbsp;转化成字符串&nbsp;<code>t</code>&nbsp;：</p>

<ul>
	<li>选择 <code>s</code>&nbsp;中一个 <strong>非空</strong>&nbsp;子字符串并将它包含的字符就地 <strong>升序</strong>&nbsp;排序。</li>
</ul>

<p>比方说，对下划线所示的子字符串进行操作可以由&nbsp;<code>&quot;1<strong>4234</strong>&quot;</code>&nbsp;得到&nbsp;<code>&quot;1<strong>2344</strong>&quot;</code>&nbsp;。</p>

<p>如果可以将字符串 <code>s</code>&nbsp;变成 <code>t</code>&nbsp;，返回 <code>true</code>&nbsp;。否则，返回 <code>false</code>&nbsp;。</p>

<p>一个 <strong>子字符串</strong>&nbsp;定义为一个字符串中连续的若干字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;84532&quot;, t = &quot;34852&quot;
<strong>输出：</strong>true
<strong>解释：</strong>你可以按以下操作将 s 转变为 t ：
&quot;84<strong>53</strong>2&quot; （从下标 2 到下标 3）-&gt; &quot;84<strong>35</strong>2&quot;
&quot;<strong>843</strong>52&quot; （从下标 0 到下标 2） -&gt; &quot;<strong>348</strong>52&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;34521&quot;, t = &quot;23415&quot;
<strong>输出：</strong>true
<strong>解释：</strong>你可以按以下操作将 s 转变为 t ：
&quot;<strong>3452</strong>1&quot; -&gt; &quot;<strong>2345</strong>1&quot;
&quot;234<strong>51</strong>&quot; -&gt; &quot;234<strong>15</strong>&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;12345&quot;, t = &quot;12435&quot;
<strong>输出：</strong>false
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;1&quot;, t = &quot;2&quot;
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s.length == t.length</code></li>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只包含数字字符，即&nbsp;<code>&#39;0&#39;</code>&nbsp;到&nbsp;<code>&#39;9&#39;</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：冒泡排序

> **思考**
>
> 对任意子串排序若干次，问 $s$ 能否变成 $t$。子串排序等价于相邻逆序对的冒泡：较大数字不能越过左侧更小的数字。 $n\le 10^5$，不能模拟每一次排序。
>
> 记下 $s$ 中每个数字的下标队列。按 $t$ 的顺序取出数字 $x$ 的最左出现：若存在更小数字仍停在它左边，则无法把它换到当前位。否则弹出该下标继续。频次不足也失败。

题目实际上等价于判断：将字符串 $s$ 中任意长度为 $2$ 的子字符串采用冒泡排序交换，是否能得到 $t$。

因此我们用一个长度为 $10$ 的数组 $\textit{pos}$ 记录字符串 $s$ 中每个字符数字的下标，其中 $\textit{pos}[i]$ 表示数字 $i$ 出现的下标列表，按从小到大排序。

接下来，我们遍历字符串 $t$，对于 $t$ 中的每个字符 $t[i]$，我们转为数字 $x$，我们判断 $\textit{pos}[x]$ 是否为空，若是，说明字符串 $s$ 中不存在 $t$ 中的数字，直接返回 `false`。否则，若要将 $\textit{pos}[x]$ 的第一个位置下标的字符交换到下标 $i$ 的位置，需要满足小于 $x$ 的所有数字的下标均不小于 $\textit{pos}[x]$ 的第一个位置下标，若不满足，返回 `false`。否则，我们将 $\textit{pos}[x]$ 的第一个位置下标弹出，然后继续遍历字符串 $t$。

遍历结束，返回 `true`。

时间复杂度 $O(n \times C)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 是数字集的大小，本题中 $C=10$。

## Solution Explanation (English)

### Solution 1: Bubble Sort

> **Thinking**
>
> Sorting arbitrary substrings of $s$ should produce $t$. Each sort is bubble-sort on adjacent pairs: a larger digit cannot pass a smaller one on its left. $n\le 10^5$, so we cannot simulate the sorts.
>
> Store index queues per digit of $s$. To place the next digit $x$ of $t$, take its leftmost leftover index; if any smaller digit still sits to its left, $x$ cannot move here. Otherwise pop that index. Missing frequency also fails.

The problem is essentially equivalent to determining whether any substring of length 2 in string $s$ can be swapped using bubble sort to obtain $t$.

Therefore, we use an array $\textit{pos}$ of length 10 to record the indices of each digit in string $s$, where $\textit{pos}[i]$ represents the list of indices where digit $i$ appears, sorted in ascending order.

Next, we iterate through string $t$. For each character $t[i]$ in $t$, we convert it to the digit $x$. We check if $\textit{pos}[x]$ is empty. If it is, it means that the digit in $t$ does not exist in $s$, so we return `false`. Otherwise, to swap the character at the first index of $\textit{pos}[x]$ to index $i$, all indices of digits less than $x$ must be greater than or equal to the first index of $\textit{pos}[x]$. If this condition is not met, we return `false`. Otherwise, we pop the first index from $\textit{pos}[x]$ and continue iterating through string $t$.

After the iteration, we return `true`.

The time complexity is $O(n \times C)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$, and $C$ is the size of the digit set, which is 10 in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s 与目标串 t"]) --> A["记录 s 中数字 0..9 各自的出现下标队列 pos"]
    A --> B["按顺序遍历 t 中的数字 x"]
    B --> C{"pos[x] 队列为空?"}
    C -->|"是"| D(["频次不足，返回 false"])
    C -->|"否"| E{"存在比 x 小的数字 d 其队首下标在 pos[x] 之前?"}
    E -->|"是"| F(["无法越过更小数字，返回 false"])
    E -->|"否"| G["弹出 pos[x] 队首下标，继续下一字符"]
    G --> B
    B -->|"遍历完成"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1585 Check If String Is Transformable With Substring Sort Operations.js](./1585%20Check%20If%20String%20Is%20Transformable%20With%20Substring%20Sort%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isTransformable = function(source, target) {
  const digitPositions = Array.from({ length: 10 }, () => []);
  for (let index = 0; index < source.length; index++) {
    digitPositions[source[index]].push(index);
  }

  const currentIndices = new Array(10).fill(0);

  for (const digit of target) {
    const digitValue = parseInt(digit, 10);
    if (currentIndices[digitValue] >= digitPositions[digitValue].length) {
      return false;
    }

    const position = digitPositions[digitValue][currentIndices[digitValue]];
    for (let smallerDigit = 0; smallerDigit < digitValue; smallerDigit++) {
      if (currentIndices[smallerDigit] < digitPositions[smallerDigit].length
          && digitPositions[smallerDigit][currentIndices[smallerDigit]] < position) {
        return false;
      }
    }

    currentIndices[digitValue]++;
  }

  return true;
};
```

### Go

> 源码：[1585 Check If String Is Transformable With Substring Sort Operations.go](./1585%20Check%20If%20String%20Is%20Transformable%20With%20Substring%20Sort%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/description/

func isTransformable(s string, t string) bool {
	pos := [10][]int{}
	for i, c := range s {
		pos[c-'0'] = append(pos[c-'0'], i)
	}
	for _, c := range t {
		x := int(c - '0')
		if len(pos[x]) == 0 {
			return false
		}
		for j := 0; j < x; j++ {
			if len(pos[j]) > 0 && pos[j][0] < pos[x][0] {
				return false
			}
		}
		pos[x] = pos[x][1:]
	}
	return true
}
```

### Rust

> 源码：[1585 Check If String Is Transformable With Substring Sort Operations.rs](./1585%20Check%20If%20String%20Is%20Transformable%20With%20Substring%20Sort%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/description/

use std::collections::VecDeque;

impl Solution {
    pub fn is_transformable(s: String, t: String) -> bool {
        let mut indices = [(); 10].map(|()| VecDeque::new());

        for (i, digit) in (0_u32..).zip(s.into_bytes()) {
            indices[usize::from(digit) - usize::from(b'0')].push_back(i);
        }

        for digit in t.into_bytes() {
            let digit = usize::from(digit) - usize::from(b'0');

            if let Some(index) = indices[digit].pop_front() {
                if indices[..digit]
                    .iter()
                    .any(|indices| indices.front().is_some_and(|&index_2| index_2 < index))
                {
                    return false;
                }
            } else {
                return false;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1585](https://leetcode.cn/problems/check-if-string-is-transformable-with-substring-sort-operations/description/) · [LeetCode #1585](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/description/)。
