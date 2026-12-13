# [771. 宝石与石头 (Jewels and Stones)](https://leetcode.cn/problems/jewels-and-stones/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/jewels-and-stones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jewels-and-stones/description/) | 源码：[JavaScript](./771%20Jewels%20and%20Stones.js) · [Go](./771%20Jewels%20and%20Stones.go) · [Rust](./771%20Jewels%20and%20Stones.rs)

## 题目描述

<p>&nbsp;给你一个字符串 <code>jewels</code>&nbsp;代表石头中宝石的类型，另有一个字符串 <code>stones</code> 代表你拥有的石头。&nbsp;<code>stones</code>&nbsp;中每个字符代表了一种你拥有的石头的类型，你想知道你拥有的石头中有多少是宝石。</p>

<p>字母区分大小写，因此 <code>"a"</code> 和 <code>"A"</code> 是不同类型的石头。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>jewels = "aA", stones = "aAAbbbb"
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>jewels = "z", stones = "ZZ"
<strong>输出：</strong>0<strong>
</strong></pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;jewels.length, stones.length &lt;= 50</code></li>
	<li><code>jewels</code> 和 <code>stones</code> 仅由英文字母组成</li>
	<li><code>jewels</code> 中的所有字符都是 <strong>唯一的</strong></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 统计石头里有多少属于宝石。长度 $50$，把宝石放进集合后对每块石头查询。大小写视为不同。

我们可以先用一个哈希表或数组 $s$ 记录所有宝石的类型。然后遍历所有石头，如果当前石头是宝石，就将答案加一。

时间复杂度 $O(m+n)$，空间复杂度 $O(|\Sigma|)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{jewels}$ 和 $\textit{stones}$ 的长度，而 $\Sigma$ 是字符集，本题中字符集为所有大小写英文字母的集合。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Count how many stones are jewels. Length $50$: put jewels in a set and test each stone. Case matters.

We can first use a hash table or array $s$ to record all types of jewels. Then traverse all the stones, and if the current stone is a jewel, increment the answer by one.

The time complexity is $O(m+n)$, and the space complexity is $O(|\Sigma|)$, where $m$ and $n$ are the lengths of the strings $\textit{jewels}$ and $\textit{stones}$ respectively, and $\Sigma$ is the character set, which in this problem is the set of all uppercase and lowercase English letters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 jewels 与 stones"]) --> A["将 jewels 字符存入集合 set"]
    A --> B["初始化计数 ans = 0，遍历 stones 中字符 c"]
    B --> C{"c 是否在 set 中?"}
    C -->|"是"| D["ans + 1"]
    C -->|"否"| E["跳过当前石头"]
    D --> F{"还有未检查的石头?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回宝石总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[771 Jewels and Stones.js](./771%20Jewels%20and%20Stones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jewels-and-stones/description/
 */

/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function (jewels, stones) {
    const s = new Set(jewels.split(''));
    return stones.split('').reduce((prev, val) => prev + s.has(val), 0);
};
```

### Go

> 源码：[771 Jewels and Stones.go](./771%20Jewels%20and%20Stones.go)

```go
// @desc see:https://leetcode.com/problems/jewels-and-stones/description/

func numJewelsInStones(jewels string, stones string) (ans int) {
	s := [128]int{}
	for _, c := range jewels {
		s[c] = 1
	}
	for _, c := range stones {
		ans += s[c]
	}
	return
}
```

### Rust

> 源码：[771 Jewels and Stones.rs](./771%20Jewels%20and%20Stones.rs)

```rust
// @desc see:https://leetcode.com/problems/jewels-and-stones/description/

use std::collections::HashSet;
impl Solution {
    pub fn num_jewels_in_stones(jewels: String, stones: String) -> i32 {
        let mut s = jewels.as_bytes().iter().collect::<HashSet<&u8>>();
        let mut ans = 0;
        for c in stones.as_bytes() {
            if s.contains(c) {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #771](https://leetcode.cn/problems/jewels-and-stones/description/) · [LeetCode #771](https://leetcode.com/problems/jewels-and-stones/description/)。
