# [822. 翻转卡片游戏 (Card Flipping Game)](https://leetcode.cn/problems/card-flipping-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/card-flipping-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/card-flipping-game/description/) | 源码：[JavaScript](./822%20Card%20Flipping%20Game.js) · [Go](./822%20Card%20Flipping%20Game.go) · [Rust](./822%20Card%20Flipping%20Game.rs)

## 题目描述

<p>在桌子上有 <code>n</code> 张卡片，每张卡片的正面和背面都写着一个正数（正面与背面上的数有可能不一样）。</p>

<p>我们可以先翻转任意张卡片，然后选择其中一张卡片。</p>

<p>如果选中的那张卡片背面的数字 <code>x</code> 与任意一张卡片的正面的数字都不同，那么这个数字是我们想要的数字。</p>

<p>哪个数是这些想要的数字中最小的数（找到这些数中的最小值）呢？如果没有一个数字符合要求的，输出 <code>0</code> 。</p>

<p>其中, <code>fronts[i]</code>&nbsp;和&nbsp;<code>backs[i]</code>&nbsp;分别代表第&nbsp;<code>i</code>&nbsp;张卡片的正面和背面的数字。</p>

<p>如果我们通过翻转卡片来交换正面与背面上的数，那么当初在正面的数就变成背面的数，背面的数就变成正面的数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>fronts = [1,2,4,4,7], backs = [1,3,4,1,3]
<strong>输出：</strong><code>2</code>
<strong>解释：</strong>假设我们翻转第二张卡片，那么在正面的数变成了 <code>[1,3,4,4,7]</code> ， 背面的数变成了 <code>[1,2,4,1,3]。</code>
接着我们选择第二张卡片，因为现在该卡片的背面的数是 2，2 与任意卡片上正面的数都不同，所以 2 就是我们想要的数字。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>fronts = [1], backs = [1]
<strong>输出：</strong>0
<strong>解释：</strong>
无论如何翻转都无法得到想要的数字，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == fronts.length == backs.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= fronts[i], backs[i] &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 翻牌后正面朝上的数若在某张牌的正反面同时出现，则该数不可能成为答案。 $n\le 1000$，先找出所有正反相同的数，它们永远不能作为最终正面。
>
> 在其余出现过的数字中取最小者；若没有合法数字则返回 $0$。

我们注意到，对于位置 $i$，若 $\textit{fronts}[i]$ 与 $\textit{backs}[i]$ 元素相同，则一定不满足条件。

因此，我们先找出正面与背面相同的元素，记录在哈希表 $s$ 中。

接下来，遍历正面与背面的元素，若元素 $x$ 不在哈希表 $s$ 中，则更新答案的最小值。

最后，若找到一个满足条件的元素，返回答案，否则返回 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A number that appears on both sides of the same card can never be the good integer on front. $n\le 1000$, so first collect every value that is equal on front and back.
>
> The answer is the minimum among the remaining values, or $0$ if none exist.

We observe that for position $i$, if $\textit{fronts}[i]$ is equal to $\textit{backs}[i]$, then it certainly does not satisfy the condition.

Therefore, we first identify all elements that appear the same on both the front and back sides and record them in a hash set $s$.

Next, we iterate through all elements in both the front and back arrays. For any element $x$ that is **not** in the hash set $s$, we update the minimum value of the answer.

Finally, if we find any element that satisfies the condition, we return the minimum answer; otherwise, we return $0$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 fronts 与 backs"]) --> A["找出正反面数字相同的牌面值存入集合 bad"]
    A --> B["初始化最小结果 ans = +∞"]
    B --> C["遍历 fronts 与 backs 中所有数字 v"]
    C --> D{"v 不在集合 bad 中?"}
    D -->|"是"| E["更新 ans = min(ans, v)"]
    D -->|"否"| F["跳过不可行数字"]
    E --> Z(["若未更新返回 0，否则返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[822 Card Flipping Game.js](./822%20Card%20Flipping%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/card-flipping-game/description/
 */

/**
 * @param {number[]} fronts
 * @param {number[]} backs
 * @return {number}
 */
function flipgame(fronts, backs) {
    const s = new Set();
    const n = fronts.length;
    for(let i = 0; i < n; ++i){
        if (fronts[i] === backs[i]) {
            s.add(fronts[i]);
        }
    }
    let ans = 9999;
    for (const v of fronts){
        if (!s.has(v)) {
            ans = Math.min(ans, v);
        }
    }
    for (const v of backs){
        if (!s.has(v)) {
            ans = Math.min(ans, v);
        }
    }
    return ans % 9999;
}
```

### Go

> 源码：[822 Card Flipping Game.go](./822%20Card%20Flipping%20Game.go)

```go
// @desc see:https://leetcode.com/problems/card-flipping-game/description/

func flipgame(fronts []int, backs []int) int {
	s := map[int]struct{}{}
	for i, a := range fronts {
		if a == backs[i] {
			s[a] = struct{}{}
		}
	}
	ans := 9999
	for _, v := range fronts {
		if _, ok := s[v]; !ok {
			ans = min(ans, v)
		}
	}
	for _, v := range backs {
		if _, ok := s[v]; !ok {
			ans = min(ans, v)
		}
	}
	return ans % 9999
}
```

### Rust

> 源码：[822 Card Flipping Game.rs](./822%20Card%20Flipping%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/card-flipping-game/description/

use std::collections::HashSet;

impl Solution {
    pub fn flipgame(fronts: Vec<i32>, backs: Vec<i32>) -> i32 {
        let n = fronts.len();
        let mut s: HashSet<i32> = HashSet::new();

        for i in 0..n {
            if fronts[i] == backs[i] {
                s.insert(fronts[i]);
            }
        }

        let mut ans = 9999;
        for &v in fronts.iter() {
            if !s.contains(&v) {
                ans = ans.min(v);
            }
        }
        for &v in backs.iter() {
            if !s.contains(&v) {
                ans = ans.min(v);
            }
        }

        if ans == 9999 {
            0
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #822](https://leetcode.cn/problems/card-flipping-game/description/) · [LeetCode #822](https://leetcode.com/problems/card-flipping-game/description/)。
