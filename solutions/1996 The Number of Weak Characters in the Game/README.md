# [1996. 游戏中弱角色的数量 (The Number of Weak Characters in the Game)](https://leetcode.cn/problems/the-number-of-weak-characters-in-the-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-weak-characters-in-the-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/description/) | 源码：[JavaScript](./1996%20The%20Number%20of%20Weak%20Characters%20in%20the%20Game.js) · [Go](./1996%20The%20Number%20of%20Weak%20Characters%20in%20the%20Game.go) · [Rust](./1996%20The%20Number%20of%20Weak%20Characters%20in%20the%20Game.rs)

## 题目描述

<p>你正在参加一个多角色游戏，每个角色都有两个主要属性：<strong>攻击</strong> 和 <strong>防御</strong> 。给你一个二维整数数组 <code>properties</code> ，其中 <code>properties[i] = [attack<sub>i</sub>, defense<sub>i</sub>]</code> 表示游戏中第 <code>i</code> 个角色的属性。</p>

<p>如果存在一个其他角色的攻击和防御等级 <strong>都严格高于</strong> 该角色的攻击和防御等级，则认为该角色为 <strong>弱角色</strong> 。更正式地，如果认为角色 <code>i</code> <strong>弱于</strong> 存在的另一个角色 <code>j</code> ，那么 <code>attack<sub>j</sub> &gt; attack<sub>i</sub></code> 且 <code>defense<sub>j</sub> &gt; defense<sub>i</sub></code> 。</p>

<p>返回 <strong>弱角色</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>properties = [[5,5],[6,3],[3,6]]
<strong>输出：</strong>0
<strong>解释：</strong>不存在攻击和防御都严格高于其他角色的角色。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>properties = [[2,2],[3,3]]
<strong>输出：</strong>1
<strong>解释：</strong>第一个角色是弱角色，因为第二个角色的攻击和防御严格大于该角色。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>properties = [[1,5],[10,4],[4,3]]
<strong>输出：</strong>1
<strong>解释：</strong>第三个角色是弱角色，因为第二个角色的攻击和防御严格大于该角色。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= properties.length &lt;= 10<sup>5</sup></code></li>
	<li><code>properties[i].length == 2</code></li>
	<li><code>1 &lt;= attack<sub>i</sub>, defense<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 遍历

> **思考**
>
> 弱角色存在另一人攻防都严格更大。二维偏序若对每人对扫描为平方。按攻击降序、同攻击按防御升序排序后，扫描时左侧攻击已更大（或相同但防御更小，无法构成严格双优）。
>
> 维护已见最大防御，当前防御更小则为弱角色。

我们可以将所有角色按照攻击力降序排序，防御力升序排序。

然后遍历所有角色，对于当前角色，如果其防御力小于之前的最大防御力，则说明其为弱角色，答案加一，否则更新最大防御力。

遍历结束后，即可得到答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为角色数量。

## Solution Explanation (English)

### Solution 1: Sorting + Traversal

> **Thinking**
>
> A character is weak if another beats it in both attack and defense. Pairwise checks are quadratic. Sort by attack descending and defense ascending so earlier characters have strictly larger attack, or equal attack that cannot be a strict win.
>
> Track the maximum defense seen; a smaller current defense is weak.

We can sort all characters in descending order of attack power and ascending order of defense power.

Then, traverse all characters. For the current character, if its defense power is less than the previous maximum defense power, it is a weak character, and we increment the answer by one. Otherwise, update the maximum defense power.

After the traversal, we get the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of characters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入角色属性数组 properties"]) --> A["按攻击力降序排序；攻击相同按防御力升序排序"]
    A --> B["初始化弱角色数 ans = 0 与已见最大防御 mx = 0"]
    B --> C["顺序遍历每个角色的防御力 def"]
    C --> D{"def 小于 mx?"}
    D -->|"是"| E["存在攻防严格更大角色，ans 加 1"]
    D -->|"否"| F["更新最大防御 mx = def"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回弱角色数量 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1996 The Number of Weak Characters in the Game.js](./1996%20The%20Number%20of%20Weak%20Characters%20in%20the%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/description/
 */

/**
 * @param {number[][]} properties
 * @return {number}
 */
var numberOfWeakCharacters = function (properties) {
    properties.sort((a, b) => (a[0] == b[0] ? a[1] - b[1] : b[0] - a[0]));
    let ans = 0;
    let mx = 0;
    for (const [, x] of properties) {
        if (x < mx) {
            ans++;
        } else {
            mx = x;
        }
    }
    return ans;
};
```

### Go

> 源码：[1996 The Number of Weak Characters in the Game.go](./1996%20The%20Number%20of%20Weak%20Characters%20in%20the%20Game.go)

```go
// @desc see:https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/description/

func numberOfWeakCharacters(properties [][]int) (ans int) {
	sort.Slice(properties, func(i, j int) bool {
		a, b := properties[i], properties[j]
		if a[0] == b[0] {
			return a[1] < b[1]
		}
		return a[0] > b[0]
	})
	mx := 0
	for _, x := range properties {
		if x[1] < mx {
			ans++
		} else {
			mx = x[1]
		}
	}
	return
}
```

### Rust

> 源码：[1996 The Number of Weak Characters in the Game.rs](./1996%20The%20Number%20of%20Weak%20Characters%20in%20the%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/description/

use std::cmp::Reverse;

impl Solution {
    pub fn number_of_weak_characters(properties: Vec<Vec<i32>>) -> i32 {
        let mut properties = properties
            .into_iter()
            .map(|property| {
                let [attack, defense] = property.try_into().ok().unwrap();

                (attack.cast_unsigned(), defense.cast_unsigned())
            })
            .collect::<Box<_>>();

        properties.sort_unstable_by_key(|&(attack, defense)| (Reverse(attack), defense));

        let mut result = 0;
        let mut max_defense = 0;

        for &(_, defense) in &*properties {
            if defense < max_defense {
                result += 1;
            }

            max_defense = max_defense.max(defense);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1996](https://leetcode.cn/problems/the-number-of-weak-characters-in-the-game/description/) · [LeetCode #1996](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/description/)。
