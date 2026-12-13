# [2491. 划分技能点相等的团队 (Divide Players Into Teams of Equal Skill)](https://leetcode.cn/problems/divide-players-into-teams-of-equal-skill/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-players-into-teams-of-equal-skill/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/description/) | 源码：[JavaScript](./2491%20Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.js) · [Go](./2491%20Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.go) · [Rust](./2491%20Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.rs)

## 题目描述

<p>给你一个正整数数组 <code>skill</code> ，数组长度为 <strong>偶数</strong> <code>n</code> ，其中 <code>skill[i]</code> 表示第 <code>i</code> 个玩家的技能点。将所有玩家分成 <code>n / 2</code> 个 <code>2</code> 人团队，使每一个团队的技能点之和 <strong>相等</strong> 。</p>

<p>团队的 <strong>化学反应</strong> 等于团队中玩家的技能点 <strong>乘积</strong> 。</p>

<p>返回所有团队的 <strong>化学反应</strong> 之和，如果无法使每个团队的技能点之和相等，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>skill = [3,2,5,1,3,4]
<strong>输出：</strong>22
<strong>解释：</strong>
将玩家分成 3 个团队 (1, 5), (2, 4), (3, 3) ，每个团队的技能点之和都是 6 。
所有团队的化学反应之和是 1 * 5 + 2 * 4 + 3 * 3 = 5 + 8 + 9 = 22 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>skill = [3,4]
<strong>输出：</strong>12
<strong>解释：</strong>
两个玩家形成一个团队，技能点之和是 7 。
团队的化学反应是 3 * 4 = 12 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>skill = [1,1,2,3]
<strong>输出：</strong>-1
<strong>解释：</strong>
无法将玩家分成每个团队技能点都相等的若干个 2 人团队。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= skill.length &lt;= 10<sup>5</sup></code></li>
	<li><code>skill.length</code> 是偶数</li>
	<li><code>1 &lt;= skill[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每队两人技能和必须相同，故和只能是全局最小加最大。 $n \le 10^5$，排序后双指针配对，和不同则无解，否则累加乘积。

要使得所有 $2$ 人团队的技能点相等，最小值一定需要跟最大值匹配。因此，我们将数组 `skill` 排序，然后用双指针 $i$ 和 $j$ 分别指向数组的首位，两两匹配，判断其和是否均为同一个数。

若不是，说明技能点无法相等，直接返回 $-1$，否则，将化学反应累加到答案中。

遍历结束，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{skill}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Every pair must share the same skill sum, which can only be global min plus max. At $n\le 10^5$, sort and pair ends; a mismatched sum fails, otherwise add products.

To make all 2-person teams have equal skill points, the minimum value must match the maximum value. Therefore, we sort the `skill` array, and then use two pointers $i$ and $j$ to point to the beginning and end of the array respectively, match them in pairs, and judge whether their sum is the same number.

If not, it means that the skill points cannot be equal, and we directly return $-1$. Otherwise, we add the chemical reaction to the answer.

At the end of the traversal, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the $\textit{skill}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入技能数组 skill"]) --> A["升序排序 skill 并计算目标和 sum = skill[0] + skill[n-1]"]
    A --> B["双指针从首尾向中间扫描配对"]
    B --> C{"当前两数之和等于 sum?"}
    C -->|"否"| D(["无法平均分组，返回 -1"])
    C -->|"是"| E["累加两数乘积 skill[i] × skill[n-1-i]"]
    E -->|"继续配对"| B
    B -->|"配对完成"| Z(["返回化学反应总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2491 Divide Players Into Teams of Equal Skill.js](./2491%20Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/description/
 */

/**
 * @param {number[]} skill
 * @return {number}
 */
var dividePlayers = function (skill) {
    const n = skill.length,
        m = n / 2;
    skill.sort((a, b) => a - b);
    const sum = skill[0] + skill[n - 1];
    let ans = 0;
    for (let i = 0; i < m; i++) {
        const x = skill[i],
            y = skill[n - 1 - i];
        if (x + y != sum) return -1;
        ans += x * y;
    }
    return ans;
};
```

### Go

> 源码：[2491 Divide Players Into Teams of Equal Skill.go](./2491%20Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.go)

```go
// @desc see:https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/description/

func dividePlayers(skill []int) (ans int64) {
	sort.Ints(skill)
	n := len(skill)
	t := skill[0] + skill[n-1]
	for i, j := 0, n-1; i < j; i, j = i+1, j-1 {
		if skill[i]+skill[j] != t {
			return -1
		}
		ans += int64(skill[i] * skill[j])
	}
	return
}
```

### Rust

> 源码：[2491 Divide Players Into Teams of Equal Skill.rs](./2491%20Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/description/

impl Solution {
    pub fn divide_players(mut skill: Vec<i32>) -> i64 {
        let n = skill.len();
        skill.sort();
        let target = skill[0] + skill[n - 1];
        let mut ans = 0;
        for i in 0..n >> 1 {
            if skill[i] + skill[n - 1 - i] != target {
                return -1;
            }
            ans += (skill[i] * skill[n - 1 - i]) as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2491](https://leetcode.cn/problems/divide-players-into-teams-of-equal-skill/description/) · [LeetCode #2491](https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/description/)。
