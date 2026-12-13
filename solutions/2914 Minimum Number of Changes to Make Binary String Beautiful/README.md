# [2914. 使二进制字符串变美丽的最少修改次数 (Minimum Number of Changes to Make Binary String Beautiful)](https://leetcode.cn/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/) | 源码：[JavaScript](./2914%20Minimum%20Number%20of%20Changes%20to%20Make%20Binary%20String%20Beautiful.js) · [Go](./2914%20Minimum%20Number%20of%20Changes%20to%20Make%20Binary%20String%20Beautiful.go) · [Rust](./2914%20Minimum%20Number%20of%20Changes%20to%20Make%20Binary%20String%20Beautiful.rs)

## 题目描述

<p>给你一个长度为偶数下标从 <strong>0</strong>&nbsp;开始的二进制字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>如果可以将一个字符串分割成一个或者更多满足以下条件的子字符串，那么我们称这个字符串是 <strong>美丽的</strong>&nbsp;：</p>

<ul>
	<li>每个子字符串的长度都是 <strong>偶数</strong>&nbsp;。</li>
	<li>每个子字符串都 <strong>只</strong>&nbsp;包含 <code>1</code>&nbsp;或 <strong>只</strong>&nbsp;包含 <code>0</code>&nbsp;。</li>
</ul>

<p>你可以将 <code>s</code>&nbsp;中任一字符改成&nbsp;<code>0</code>&nbsp;或者&nbsp;<code>1</code>&nbsp;。</p>

<p>请你返回让字符串 <code>s</code>&nbsp;美丽的<strong>&nbsp;最少</strong>&nbsp;字符修改次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "1001"
<b>输出：</b>2
<b>解释：</b>我们将 s[1] 改为 1 ，且将 s[3] 改为 0 ，得到字符串 "1100" 。
字符串 "1100" 是美丽的，因为我们可以将它分割成 "11|00" 。
将字符串变美丽最少需要 2 次修改。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "10"
<b>输出：</b>1
<b>解释：</b>我们将 s[1] 改为 1 ，得到字符串 "11" 。
字符串 "11" 是美丽的，因为它已经是美丽的。
将字符串变美丽最少需要 1 次修改。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>s = "0000"
<b>输出：</b>0
<b>解释：</b>不需要进行任何修改，字符串 "0000" 已经是美丽字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;的长度为偶数。</li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'0'</code>&nbsp;，要么是&nbsp;<code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 美丽串须能分成若干长度为 $2$ 的相等片段，且划分是固定的： $(s[0],s[1])$、 $(s[2],s[3])$ 等互不影响。跨对修改不会减少某一对内部的代价。
>
> 因此只需检查每个奇数下标是否与前一字符相同，不同则改一次。 $n \le 10^5$，一次步长为 $2$ 的扫描即可。

我们只需要遍历字符串 $s$ 的所有奇数下标 $1, 3, 5, \cdots$，如果当前奇数下标与前一个下标的字符不同，即 $s[i] \ne s[i - 1]$，那么就需要修改当前字符，使得 $s[i] = s[i - 1]$。因此，此时答案需要加 $1$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A beautiful string splits into equal pairs, and the pairing is fixed: $(s[0],s[1])$, $(s[2],s[3])$, and so on never interact. Changing across pairs cannot reduce the cost inside a pair.
>
> It remains only to test each odd index against the previous character and count mismatches. $n \le 10^5$ admits a single stride-$2$ scan.

We only need to traverse all odd indices $1, 3, 5, \cdots$ of the string $s$. If the current odd index is different from the previous index, i.e., $s[i] \ne s[i - 1]$, we need to modify the current character so that $s[i] = s[i - 1]$. Therefore, the answer needs to be incremented by $1$.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度二进制串 s"]) --> A["初始化修改次数 ans=0, 下标 i=1"]
    A --> B{"i 小于 s.length?"}
    B -->|"否"| Z(["返回最少修改次数 ans"])
    B -->|"是"| C{"s[i] ≠ s[i - 1]?"}
    C -->|"是"| D["该长度为 2 块需改一次 ans 加 1"]
    C -->|"否"| E["下标步进 i += 2"]
    D --> E
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2914 Minimum Number of Changes to Make Binary String Beautiful.js](./2914%20Minimum%20Number%20of%20Changes%20to%20Make%20Binary%20String%20Beautiful.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minChanges = function (s) {
    let ans = 0;
    for (let i = 1; i < s.length; i += 2) {
        if (s[i] !== s[i - 1]) {
            ++ans;
        }
    }
    return ans;
};
```

### Go

> 源码：[2914 Minimum Number of Changes to Make Binary String Beautiful.go](./2914%20Minimum%20Number%20of%20Changes%20to%20Make%20Binary%20String%20Beautiful.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/

func minChanges(s string) (ans int) {
	for i := 1; i < len(s); i += 2 {
		if s[i] != s[i-1] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2914 Minimum Number of Changes to Make Binary String Beautiful.rs](./2914%20Minimum%20Number%20of%20Changes%20to%20Make%20Binary%20String%20Beautiful.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/

impl Solution {
    pub fn min_changes(s: String) -> i32 {
        let s = s.as_bytes();
        let mut ans = 0;
        let mut i = 1;
        while i < s.len() {
            if s[i] != s[i - 1] {
                ans += 1;
            }
            i += 2;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2914](https://leetcode.cn/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/) · [LeetCode #2914](https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/)。
