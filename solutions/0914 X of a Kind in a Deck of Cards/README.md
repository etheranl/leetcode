# [914. 卡牌分组 (X of a Kind in a Deck of Cards)](https://leetcode.cn/problems/x-of-a-kind-in-a-deck-of-cards/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/x-of-a-kind-in-a-deck-of-cards/description/) · [LeetCode 英文题面](https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/description/) | 源码：[JavaScript](./914%20X%20of%20a%20Kind%20in%20a%20Deck%20of%20Cards.js) · [Go](./914%20X%20of%20a%20Kind%20in%20a%20Deck%20of%20Cards.go) · [Rust](./914%20X%20of%20a%20Kind%20in%20a%20Deck%20of%20Cards.rs)

## 题目描述

<p>给定一副牌，每张牌上都写着一个整数。</p>

<p>此时，你需要选定一个数字 <code>X</code>，使我们可以将整副牌按下述规则分成 1 组或更多组：</p>

<ul>
	<li>每组都有&nbsp;<code>X</code>&nbsp;张牌。</li>
	<li>组内所有的牌上都写着相同的整数。</li>
</ul>

<p>仅当你可选的 <code>X &gt;= 2</code> 时返回&nbsp;<code>true</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>deck = [1,2,3,4,4,3,2,1]
<strong>输出：</strong>true
<strong>解释：</strong>可行的分组是 [1,1]，[2,2]，[3,3]，[4,4]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>deck = [1,1,1,2,2,2,3,3]
<strong>输出：</strong>false
<strong>解释：</strong>没有满足要求的分组。
</pre>

<p><br />
<strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= deck.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= deck[i] &lt; 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：最大公约数

> **思考**
>
> 要把牌分成若干组，每组张数相同且组内牌面相同，组大小 $X\ge 2$。 $X$ 必须整除每一种牌的张数，故 $X$ 是所有频次的公约数。求这些频次的 $\gcd$，判断是否不小于 $2$。

我们先用数组或哈希表 `cnt` 统计每个数字出现的次数，只有当 $X$ 是所有数字出现次数的约数时，即 $X$ 是所有 `cnt[i]` 的最大公约数的约数时，才能满足题意。

因此，我们求出所有数字出现次数的最大公约数 $g$，然后判断其是否大于等于 $2$ 即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n + \log M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{deck}$ 的长度和数组 $\textit{deck}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Greatest Common Divisor

> **Thinking**
>
> The deck must split into groups of equal size $X\ge 2$, each group a single value. $X$ has to divide every frequency, so it is a common divisor of those counts. Compute their $\gcd$ and check that it is at least $2$.

First, we use an array or hash table `cnt` to count the occurrence of each number. Only when $X$ is a divisor of the greatest common divisor of all `cnt[i]`, can it satisfy the problem's requirement.

Therefore, we find the greatest common divisor $g$ of the occurrence of all numbers, and then check whether it is greater than or equal to $2$.

The time complexity is $O(n \log M)$, and the space complexity is $O(n + \log M)$, where $n$ and $M$ are the length of the array $\textit{deck}$ and the maximum value in the array $\textit{deck}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 deck"]) --> A["哈希表 cnt 统计各牌面频次"]
    A --> B["遍历频次计算所有 cnt[x] 的 gcd"]
    B --> C{"最大公约数 g ≥ 2?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[914 X of a Kind in a Deck of Cards.js](./914%20X%20of%20a%20Kind%20in%20a%20Deck%20of%20Cards.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/description/
 */

/**
 * @param {number[]} deck
 * @return {boolean}
 */
function hasGroupsSizeX(deck) {
    const cnt = {};
    for (const x of deck){
        cnt[x] = (cnt[x] || 0) + 1;
    }
    const gcd = (a, b)=>b === 0 ? a : gcd(b, a % b);
    let g = cnt[deck[0]];
    for (const [_, x] of Object.entries(cnt)){
        g = gcd(g, x);
    }
    return g >= 2;
}
```

### Go

> 源码：[914 X of a Kind in a Deck of Cards.go](./914%20X%20of%20a%20Kind%20in%20a%20Deck%20of%20Cards.go)

```go
// @desc see:https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/description/

func hasGroupsSizeX(deck []int) bool {
	cnt := map[int]int{}
	for _, x := range deck {
		cnt[x]++
	}
	g := cnt[deck[0]]
	for _, x := range cnt {
		g = gcd(g, x)
	}
	return g >= 2
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[914 X of a Kind in a Deck of Cards.rs](./914%20X%20of%20a%20Kind%20in%20a%20Deck%20of%20Cards.rs)

```rust
// @desc see:https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/description/

use std::collections::HashMap;
use std::num::NonZeroU16;

impl Solution {
    fn gcd(mut lhs: u16, mut rhs: NonZeroU16) -> NonZeroU16 {
        while let Some(new_rhs) = NonZeroU16::new(lhs % rhs) {
            lhs = rhs.get();
            rhs = new_rhs;
        }

        rhs
    }

    pub fn has_groups_size_x(deck: Vec<i32>) -> bool {
        let mut counts = HashMap::new();

        for &value in &deck {
            counts.entry(value).and_modify(|count| *count += 1).or_insert(1);
        }

        let mut iter = counts.values().copied();
        let mut gcd = iter.next().and_then(NonZeroU16::new).unwrap();

        for value in iter {
            gcd = Self::gcd(value, gcd);
        }

        gcd.get() != 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #914](https://leetcode.cn/problems/x-of-a-kind-in-a-deck-of-cards/description/) · [LeetCode #914](https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/description/)。
