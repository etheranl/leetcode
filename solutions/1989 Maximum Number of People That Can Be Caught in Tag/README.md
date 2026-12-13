# [1989. 捉迷藏中可捕获的最大人数 (Maximum Number of People That Can Be Caught in Tag) 🔒](https://leetcode.cn/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/) | 源码：[JavaScript](./1989%20Maximum%20Number%20of%20People%20That%20Can%20Be%20Caught%20in%20Tag.js) · [Go](./1989%20Maximum%20Number%20of%20People%20That%20Can%20Be%20Caught%20in%20Tag.go) · [Rust](./1989%20Maximum%20Number%20of%20People%20That%20Can%20Be%20Caught%20in%20Tag.rs)

## 题目描述

<p>你正在和你的朋友玩捉迷藏游戏。在捉迷藏比赛中，人们被分成两组：是 “鬼” 的人，和不是 “鬼” 的人。是 “鬼” 的人想要抓住尽可能多的不是 “鬼” 的人。</p>

<p>给定一个 <strong>从 0 开始建立索引</strong> 的整数数组 <code>team</code>，其中只包含 0 (表示&nbsp;<strong>不是</strong> “鬼” 的人) 和 1 (表示是 “鬼” 的人)，以及一个整数 <code>dist</code>。索引 <code>i</code> 为 “鬼” 的人可以捕获索引在 <code>[i - dist, i + dist]</code>(<strong>包括</strong>) 范围内且 <strong>不是</strong> “鬼” 的任何<strong>一个</strong>人。</p>

<p>返回 <em>“鬼” 所能捕获的最大人数</em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> team = [0,1,0,1,0], dist = 3
<strong>输出:</strong> 2
<strong>解释:</strong>
在索引 1 的 “鬼” 可以捕获范围 [i-dist, i+dist] = [1-3, 1+3] = [-2, 4] 内的人。
他们可以抓住索引 2 中不是 “鬼” 的人。
在索引 3 的 “鬼” 可以捕获范围 [i-dist, i+dist] = [3-3, 3+3] = [0, 6] 内的人。
他们可以抓住索引 0 中不是 “鬼” 的人。
在索引 4 上不是 “鬼” 的人不会被抓住，因为在索引 1 和 3 上的人已经抓住了一个人。</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> team = [1], dist = 1
<strong>输出:</strong> 0
<strong>解释:</strong>
没有 “鬼" 要抓的人。
</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入:</strong> team = [0], dist = 1
<strong>输出:</strong> 0
<strong>解释:
</strong>没有 “鬼” 来抓人。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= team.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= team[i] &lt;= 1</code></li>
	<li><code>1 &lt;= dist &lt;= team.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 每个鬼最多抓距离 $\textit{dist}$ 内一个未被抓的人，求最多抓多少。一对多匹配可用双指针从左扫描。
>
> $i$ 指向鬼， $j$ 指向下一个可抓的人； $j$ 落后过多或仍是鬼则右移。匹配成功则双方前进。
>
> 每人至多被考虑一次。

我们可以用两个指针 $i$ 和 $j$ 指向鬼和非鬼的人，初始时 $i=0$, $j=0$。

然后我们从左到右遍历数组，当遇到鬼时，即 $\textit{team}[i]=1$ 时，如果此时 $j \lt n$ 并且 $\textit{team}[j]=1$ 或者 $i - j \gt \textit{dist}$，则指针 $j$ 循环右移，也即是说，我们要找到第一个不是鬼的人，且 $i$ 和 $j$ 之间的距离不超过 $\textit{dist}$。如果找到了这样的人，则将指针 $j$ 右移一位，表示我们已经抓住了这个人，同时答案加一。继续遍历数组，直到遍历完整个数组。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{team}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Each ghost catches at most one uncaught person within $\textit{dist}$. A left-to-right two-pointer matching is optimal.
>
> $i$ walks ghosts and $j$ walks the next catchable person, advancing $j$ while it is a ghost or too far left. A legal pair increments the answer.
>
> Each index is considered once.

We can use two pointers $i$ and $j$ to point to the ghost and non-ghost people, initially $i=0$, $j=0$.

Then we traverse the array from left to right. When we encounter a ghost, i.e., $\textit{team}[i]=1$, if $j \lt n$ and $\textit{team}[j]=1$ or $i - j \gt \textit{dist}$, then move pointer $j$ to the right in a loop. This means we need to find the first non-ghost person such that the distance between $i$ and $j$ does not exceed $\textit{dist}$. If such a person is found, move pointer $j$ one step to the right, indicating that we have caught this person, and increment the answer by one. Continue traversing the array until the entire array is processed.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{team}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入团队数组 team 与距离 dist"]) --> A["初始化鬼指针 i 与人指针 j，捕获数 ans = 0"]
    A --> B["右移 i 定位下一只鬼（team[i] == 1）"]
    B --> C["跳过距离过小（j 小于 i - dist）或非目标的人，右移 j"]
    C --> D{"j 未越界且 j ≤ i + dist?"}
    D -->|"是"| E["成功捕获：ans 加 1，j 右移一位"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回最大捕获人数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1989 Maximum Number of People That Can Be Caught in Tag.js](./1989%20Maximum%20Number%20of%20People%20That%20Can%20Be%20Caught%20in%20Tag.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/
 */

/**
 * @param {number[]} team
 * @param {number} dist
 * @return {number}
 */
var catchMaximumAmountofPeople = function(team, dist) {
  const catchers = [];
  const targets = [];

  for (let i = 0; i < team.length; i++) {
    if (team[i] === 1) {
      catchers.push(i);
    } else {
      targets.push(i);
    }
  }

  let result = 0;
  let targetIndex = 0;
  for (const catcherPos of catchers) {
    while (targetIndex < targets.length && targets[targetIndex] < catcherPos - dist) {
      targetIndex++;
    }

    if (targetIndex < targets.length && targets[targetIndex] <= catcherPos + dist) {
      result++;
      targetIndex++;
    }
  }

  return result;
};
```

### Go

> 源码：[1989 Maximum Number of People That Can Be Caught in Tag.go](./1989%20Maximum%20Number%20of%20People%20That%20Can%20Be%20Caught%20in%20Tag.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/

func catchMaximumAmountofPeople(team []int, dist int) (ans int) {
	n := len(team)
	for i, j := 0, 0; i < n; i++ {
		if team[i] == 1 {
			for j < n && (team[j] == 1 || i-j > dist) {
				j++
			}
			if j < n && abs(i-j) <= dist {
				ans++
				j++
			}
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1989 Maximum Number of People That Can Be Caught in Tag.rs](./1989%20Maximum%20Number%20of%20People%20That%20Can%20Be%20Caught%20in%20Tag.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/

impl Solution {
    pub fn catch_maximum_amountof_people(team: Vec<i32>, dist: i32) -> i32 {
        let n = team.len();
        let dist = dist as isize;
        let mut j = 0usize;
        let mut ans = 0;
        for (i, &t) in team.iter().enumerate() {
            if t == 1 {
                let ii = i as isize;
                while j < n && (team[j] == 1 || ii - j as isize > dist) {
                    j += 1;
                }
                if j < n && (ii - j as isize).abs() <= dist {
                    ans += 1;
                    j += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1989](https://leetcode.cn/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/) · [LeetCode #1989](https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/)。
