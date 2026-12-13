# [1688. 比赛中的配对次数 (Count of Matches in Tournament)](https://leetcode.cn/problems/count-of-matches-in-tournament/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-matches-in-tournament/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-matches-in-tournament/description/) | 源码：[JavaScript](./1688%20Count%20of%20Matches%20in%20Tournament.js) · [Go](./1688%20Count%20of%20Matches%20in%20Tournament.go) · [Rust](./1688%20Count%20of%20Matches%20in%20Tournament.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，表示比赛中的队伍数。比赛遵循一种独特的赛制：</p>

<ul>
	<li>如果当前队伍数是 <strong>偶数</strong> ，那么每支队伍都会与另一支队伍配对。总共进行 <code>n / 2</code> 场比赛，且产生 <code>n / 2</code> 支队伍进入下一轮。</li>
	<li>如果当前队伍数为 <strong>奇数</strong> ，那么将会随机轮空并晋级一支队伍，其余的队伍配对。总共进行 <code>(n - 1) / 2</code> 场比赛，且产生 <code>(n - 1) / 2 + 1</code> 支队伍进入下一轮。</li>
</ul>

<p>返回在比赛中进行的配对次数，直到决出获胜队伍为止。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 7
<strong>输出：</strong>6
<strong>解释：</strong>比赛详情：
- 第 1 轮：队伍数 = 7 ，配对次数 = 3 ，4 支队伍晋级。
- 第 2 轮：队伍数 = 4 ，配对次数 = 2 ，2 支队伍晋级。
- 第 3 轮：队伍数 = 2 ，配对次数 = 1 ，决出 1 支获胜队伍。
总配对次数 = 3 + 2 + 1 = 6
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 14
<strong>输出：</strong>13
<strong>解释：</strong>比赛详情：
- 第 1 轮：队伍数 = 14 ，配对次数 = 7 ，7 支队伍晋级。
- 第 2 轮：队伍数 = 7 ，配对次数 = 3 ，4 支队伍晋级。 
- 第 3 轮：队伍数 = 4 ，配对次数 = 2 ，2 支队伍晋级。
- 第 4 轮：队伍数 = 2 ，配对次数 = 1 ，决出 1 支获胜队伍。
总配对次数 = 7 + 3 + 2 + 1 = 13
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每场比赛淘汰一支队伍，产生一名冠军需要淘汰 $n-1$ 支，因此比赛场数恒为 $n-1$，不必按奇偶模拟。

根据题目描述我们知道，一共有 $n$ 支队伍，每一次的配对，都会淘汰一支队伍，所以配对次数就是淘汰的队伍数，即 $n - 1$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> Each match eliminates one team. Crowning a champion eliminates $n-1$ teams, so the number of matches is always $n-1$; we need not simulate even/odd rounds.

From the problem description, we know that there are $n$ teams in total. Each pairing will eliminate one team. Therefore, the number of pairings is equal to the number of teams eliminated, which is $n - 1$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入队伍数 n"]) --> A["分析每场配对淘汰 1 支队伍"]
    A --> B["产生唯一冠军需淘汰 n - 1 支队伍"]
    B --> C["总配对次数恒等于淘汰人数"]
    C --> Z(["直接返回 n - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1688 Count of Matches in Tournament.js](./1688%20Count%20of%20Matches%20in%20Tournament.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-matches-in-tournament/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var numberOfMatches = function (n) {
    return n - 1;
};
```

### Go

> 源码：[1688 Count of Matches in Tournament.go](./1688%20Count%20of%20Matches%20in%20Tournament.go)

```go
// @desc see:https://leetcode.com/problems/count-of-matches-in-tournament/description/

func numberOfMatches(n int) int {
	return n - 1
}
```

### Rust

> 源码：[1688 Count of Matches in Tournament.rs](./1688%20Count%20of%20Matches%20in%20Tournament.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-matches-in-tournament/description/

impl Solution {
    pub fn number_of_matches(n: i32) -> i32 {
        n - 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1688](https://leetcode.cn/problems/count-of-matches-in-tournament/description/) · [LeetCode #1688](https://leetcode.com/problems/count-of-matches-in-tournament/description/)。
