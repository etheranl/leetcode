# [1817. 查找用户活跃分钟数 (Finding the Users Active Minutes)](https://leetcode.cn/problems/finding-the-users-active-minutes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/finding-the-users-active-minutes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finding-the-users-active-minutes/description/) | 源码：[JavaScript](./1817%20Finding%20the%20Users%20Active%20Minutes.js) · [Go](./1817%20Finding%20the%20Users%20Active%20Minutes.go) · [Rust](./1817%20Finding%20the%20Users%20Active%20Minutes.rs)

## 题目描述

<p>给你用户在 LeetCode 的操作日志，和一个整数 <code>k</code> 。日志用一个二维整数数组 <code>logs</code> 表示，其中每个 <code>logs[i] = [ID<sub>i</sub>, time<sub>i</sub>]</code> 表示 ID 为 <code>ID<sub>i</sub></code> 的用户在 <code>time<sub>i</sub></code> 分钟时执行了某个操作。</p>

<p><strong>多个用户 </strong>可以同时执行操作，单个用户可以在同一分钟内执行 <strong>多个操作</strong> 。</p>

<p>指定用户的<strong> 用户活跃分钟数（user active minutes，UAM）</strong> 定义为用户对 LeetCode 执行操作的 <strong>唯一分钟数</strong> 。 即使一分钟内执行多个操作，也只能按一分钟计数。</p>

<p>请你统计用户活跃分钟数的分布情况，统计结果是一个长度为 <code>k</code> 且 <strong>下标从 1 开始计数</strong> 的数组 <code>answer</code> ，对于每个 <code>j</code>（<code>1 <= j <= k</code>），<code>answer[j]</code> 表示 <strong>用户活跃分钟数</strong> 等于 <code>j</code> 的用户数。</p>

<p>返回上面描述的答案数组<i> </i><code>answer</code><i> </i>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>logs = [[0,5],[1,2],[0,2],[0,5],[1,3]], k = 5
<strong>输出：</strong>[0,2,0,0,0]
<strong>解释：</strong>
ID=0 的用户执行操作的分钟分别是：5 、2 和 5 。因此，该用户的用户活跃分钟数为 2（分钟 5 只计数一次）
ID=1 的用户执行操作的分钟分别是：2 和 3 。因此，该用户的用户活跃分钟数为 2
2 个用户的用户活跃分钟数都是 2 ，answer[2] 为 2 ，其余 answer[j] 的值都是 0
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>logs = [[1,1],[2,2],[2,3]], k = 4
<strong>输出：</strong>[1,1,0,0]
<strong>解释：</strong>
ID=1 的用户仅在分钟 1 执行单个操作。因此，该用户的用户活跃分钟数为 1
ID=2 的用户执行操作的分钟分别是：2 和 3 。因此，该用户的用户活跃分钟数为 2
1 个用户的用户活跃分钟数是 1 ，1 个用户的用户活跃分钟数是 2 
因此，answer[1] = 1 ，answer[2] = 1 ，其余的值都是 0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= logs.length <= 10<sup>4</sup></code></li>
	<li><code>0 <= ID<sub>i</sub> <= 10<sup>9</sup></code></li>
	<li><code>1 <= time<sub>i</sub> <= 10<sup>5</sup></code></li>
	<li><code>k</code> 的取值范围是 <code>[用户的最大用户活跃分钟数, 10<sup>5</sup>]</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> UAM 是用户在不同分钟上操作的去重次数，要按该次数统计有多少用户。同一用户同一分钟可能多次出现，若不去重会把次数算大。
>
> 用哈希表把每个用户映射到操作时间的集合，集合大小即其 UAM。再按 $\textit{UAM}-1$ 下标写入长度为 $k$ 的答案数组。日志扫描一遍即可。

我们用哈希表 $d$ 记录每个用户的所有去重操作时间，然后遍历哈希表，统计每个用户的用户活跃分钟数，最后统计每个用户活跃分钟数的分布情况。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{logs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A user's UAM is the number of distinct minutes they were active; we must count how many users have each UAM. Duplicate $(\textit{user},\textit{time})$ pairs must not inflate the count.
>
> Map each user to a set of timestamps; the set size is that user's UAM. Increment $\textit{ans}[\textit{UAM}-1]$ in a length-$k$ array. One pass over the logs is enough.

We use a hash table $d$ to record all the unique operation times of each user, and then traverse the hash table to count the number of active minutes for each user. Finally, we count the distribution of the number of active minutes for each user.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{logs}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入日志 logs 与上限 k"]) --> A["初始化映射表 d: user → 活跃时间集合 Set"]
    A --> B["遍历每条日志 [id, t]，将 t 加入 d[id] 去重"]
    B --> C["初始化长度为 k 的分布数组 ans 全 0"]
    C --> D["遍历 d 中每个用户的去重分钟数 uam = ts.size"]
    D --> E["将 ans[uam - 1] 加 1"]
    E --> Z(["返回用户活跃分钟数分布数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1817 Finding the Users Active Minutes.js](./1817%20Finding%20the%20Users%20Active%20Minutes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/finding-the-users-active-minutes/description/
 */

/**
 * @param {number[][]} logs
 * @param {number} k
 * @return {number[]}
 */
function findingUsersActiveMinutes(logs, k) {
    const d = new Map();
    for (const [i, t] of logs){
        if (!d.has(i)) {
            d.set(i, new Set());
        }
        d.get(i).add(t);
    }
    const ans = Array(k).fill(0);
    for (const [_, ts] of d){
        ++ans[ts.size - 1];
    }
    return ans;
}
```

### Go

> 源码：[1817 Finding the Users Active Minutes.go](./1817%20Finding%20the%20Users%20Active%20Minutes.go)

```go
// @desc see:https://leetcode.com/problems/finding-the-users-active-minutes/description/

func findingUsersActiveMinutes(logs [][]int, k int) []int {
	d := map[int]map[int]bool{}
	for _, log := range logs {
		i, t := log[0], log[1]
		if _, ok := d[i]; !ok {
			d[i] = make(map[int]bool)
		}
		d[i][t] = true
	}
	ans := make([]int, k)
	for _, ts := range d {
		ans[len(ts)-1]++
	}
	return ans
}
```

### Rust

> 源码：[1817 Finding the Users Active Minutes.rs](./1817%20Finding%20the%20Users%20Active%20Minutes.rs)

```rust
// @desc see:https://leetcode.com/problems/finding-the-users-active-minutes/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn finding_users_active_minutes(logs: Vec<Vec<i32>>, k: i32) -> Vec<i32> {
        let mut users = HashMap::<i32, HashSet<_>>::new();

        for log in logs {
            let [id, time] = log.try_into().ok().unwrap();

            match users.entry(id) {
                Entry::Occupied(entry) => {
                    entry.into_mut().insert(time);
                }
                Entry::Vacant(entry) => {
                    entry.insert(HashSet::from([time]));
                }
            }
        }

        let mut result = vec![0; k.cast_unsigned() as usize];

        for (_, times) in users {
            result[times.len() - 1] += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1817](https://leetcode.cn/problems/finding-the-users-active-minutes/description/) · [LeetCode #1817](https://leetcode.com/problems/finding-the-users-active-minutes/description/)。
