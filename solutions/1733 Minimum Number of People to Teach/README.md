# [1733. 需要教语言的最少人数 (Minimum Number of People to Teach)](https://leetcode.cn/problems/minimum-number-of-people-to-teach/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-people-to-teach/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-people-to-teach/description/) | 源码：[JavaScript](./1733%20Minimum%20Number%20of%20People%20to%20Teach.js) · [Go](./1733%20Minimum%20Number%20of%20People%20to%20Teach.go) · [Rust](./1733%20Minimum%20Number%20of%20People%20to%20Teach.rs)

## 题目描述

<p>在一个由 <code>m</code> 个用户组成的社交网络里，我们获取到一些用户之间的好友关系。两个用户之间可以相互沟通的条件是他们都掌握同一门语言。</p>

<p>给你一个整数 <code>n</code> ，数组 <code>languages</code> 和数组 <code>friendships</code> ，它们的含义如下：</p>

<ul>
	<li>总共有 <code>n</code> 种语言，编号从 <code>1</code> 到 <code>n</code> 。</li>
	<li><code>languages[i]</code> 是第 <code>i</code> 位用户掌握的语言集合。</li>
	<li><code>friendships[i] = [u<sub>​​​​​​i</sub>​​​, v<sub>​​​​​​i</sub>]</code> 表示 <code>u<sup>​​​​​</sup><sub>​​​​​​i</sub></code>​​​​​ 和 <code>v<sub>i</sub></code> 为好友关系。</li>
</ul>

<p>你可以选择 <strong>一门</strong> 语言并教会一些用户，使得所有好友之间都可以相互沟通。请返回你 <strong>最少</strong> 需要教会多少名用户。</p>
请注意，好友关系没有传递性，也就是说如果 <code>x</code> 和 <code>y</code> 是好友，且 <code>y</code> 和 <code>z</code> 是好友， <code>x</code> 和 <code>z</code> 不一定是好友。

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 2, languages = [[1],[2],[1,2]], friendships = [[1,2],[1,3],[2,3]]
<b>输出：</b>1
<b>解释：</b>你可以选择教用户 1 第二门语言，也可以选择教用户 2 第一门语言。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 3, languages = [[2],[1,3],[1,2],[3]], friendships = [[1,4],[1,2],[3,4],[2,3]]
<b>输出：</b>2
<b>解释：</b>教用户 1 和用户 3 第三门语言，需要教 2 名用户。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 500</code></li>
	<li><code>languages.length == m</code></li>
	<li><code>1 <= m <= 500</code></li>
	<li><code>1 <= languages[i].length <= n</code></li>
	<li><code>1 <= languages[i][j] <= n</code></li>
	<li><code>1 <= u<sub>​​​​​​i</sub> < v<sub>​​​​​​i</sub> <= languages.length</code></li>
	<li><code>1 <= friendships.length <= 500</code></li>
	<li>所有的好友关系 <code>(u<sub>​​​​​i, </sub>v<sub>​​​​​​i</sub>)</code> 都是唯一的。</li>
	<li><code>languages[i]</code> 中包含的值互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 统计

> **思考**
>
> 只能教一种语言，且只需让当前不能沟通的好友对变得能沟通。好友关系无跨对传递，不必考虑间接连通。
>
> 先收集所有「语言集合不相交」的好友两端，这些人构成必须被考虑的集合 $s$。
>
> 在 $s$ 中统计各语言的掌握人数，教掌握最多的那种，需教人数为 $|s|$ 减去该最大值。

对于每个好友关系，如果两个人掌握的语言集合不相交，则需要教一门语言，使得两个人可以相互沟通，我们将这些人放入一个哈希集合 $s$ 中。

然后在这个集合 $s$ 中，统计每种语言掌握的人数，获取最大的人数，我们记为 $mx$，那么答案就是 $|s| - mx$。其中 $|s|$ 表示集合 $s$ 的大小。

时间复杂度 $O(m^2k)$。其中 $m$ 为语言的数量，而 $k$ 为好友关系的数量。

## Solution Explanation (English)

### Solution 1: Simulation + Statistics

> **Thinking**
>
> We may teach one language, and only friend pairs that currently cannot talk need help. Friendship is not transitive, so indirect links do not matter.
>
> Collect both endpoints of pairs whose language sets are disjoint; those people form the set $s$ we must consider.
>
> Count how many people in $s$ already know each language. Teaching the most frequent one costs $|s|$ minus that maximum.

For each friendship, if the sets of languages known by the two people do not intersect, we need to teach one language so that they can communicate. We add these people to a hash set $s$.

Then, for each language, we count how many people in set $s$ know that language and find the maximum count, denoted as $mx$. The answer is $|s| - mx$, where $|s|$ is the size of set $s$.

The time complexity is $O(m^2k)$, where $m$ is the number of languages, and $k$ is the number of friendships.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入语言列表 languages 与好友关系 friendships"]) --> A["检查每对好友是否拥有共同语言"]
    A --> B["将无共同语言的好友两端用户加入集合 s"]
    B --> C["统计集合 s 内各类语言的已掌握人数"]
    C --> D["找出集合 s 中掌握人数最多的语言人数 mx"]
    D --> Z(["返回需教授的最少人数 |s| - mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1733 Minimum Number of People to Teach.js](./1733%20Minimum%20Number%20of%20People%20to%20Teach.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-people-to-teach/description/
 */

/**
 * @param {number} n
 * @param {number[][]} languages
 * @param {number[][]} friendships
 * @return {number}
 */
function minimumTeachings(n, languages, friendships) {
    function check(u, v) {
        for (const x of languages[u - 1]){
            for (const y of languages[v - 1]){
                if (x === y) {
                    return true;
                }
            }
        }
        return false;
    }
    const s = new Set();
    for (const [u, v] of friendships){
        if (!check(u, v)) {
            s.add(u);
            s.add(v);
        }
    }
    const cnt = new Map();
    for (const u of s){
        for (const l of languages[u - 1]){
            cnt.set(l, (cnt.get(l) || 0) + 1);
        }
    }
    return s.size - Math.max(0, ...cnt.values());
}
```

### Go

> 源码：[1733 Minimum Number of People to Teach.go](./1733%20Minimum%20Number%20of%20People%20to%20Teach.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-people-to-teach/description/

func minimumTeachings(n int, languages [][]int, friendships [][]int) int {
	check := func(u, v int) bool {
		for _, x := range languages[u-1] {
			for _, y := range languages[v-1] {
				if x == y {
					return true
				}
			}
		}
		return false
	}
	s := map[int]bool{}
	for _, e := range friendships {
		u, v := e[0], e[1]
		if !check(u, v) {
			s[u], s[v] = true, true
		}
	}
	if len(s) == 0 {
		return 0
	}
	cnt := make([]int, n+1)
	for u := range s {
		for _, l := range languages[u-1] {
			cnt[l]++
		}
	}
	return len(s) - slices.Max(cnt)
}
```

### Rust

> 源码：[1733 Minimum Number of People to Teach.rs](./1733%20Minimum%20Number%20of%20People%20to%20Teach.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-people-to-teach/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn minimum_teachings(n: i32, languages: Vec<Vec<i32>>, friendships: Vec<Vec<i32>>) -> i32 {
        fn check(u: usize, v: usize, languages: &Vec<Vec<i32>>) -> bool {
            for &x in &languages[u - 1] {
                for &y in &languages[v - 1] {
                    if x == y {
                        return true;
                    }
                }
            }
            false
        }

        let mut s: HashSet<usize> = HashSet::new();
        for edge in friendships.iter() {
            let u = edge[0] as usize;
            let v = edge[1] as usize;
            if !check(u, v, &languages) {
                s.insert(u);
                s.insert(v);
            }
        }

        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for &u in s.iter() {
            for &l in &languages[u - 1] {
                *cnt.entry(l).or_insert(0) += 1;
            }
        }

        let mx = cnt.values().cloned().max().unwrap_or(0);
        (s.len() as i32) - mx
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1733](https://leetcode.cn/problems/minimum-number-of-people-to-teach/description/) · [LeetCode #1733](https://leetcode.com/problems/minimum-number-of-people-to-teach/description/)。
