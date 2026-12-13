# [2244. 完成所有任务需要的最少轮数 (Minimum Rounds to Complete All Tasks)](https://leetcode.cn/problems/minimum-rounds-to-complete-all-tasks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-rounds-to-complete-all-tasks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/description/) | 源码：[JavaScript](./2244%20Minimum%20Rounds%20to%20Complete%20All%20Tasks.js) · [Go](./2244%20Minimum%20Rounds%20to%20Complete%20All%20Tasks.go) · [Rust](./2244%20Minimum%20Rounds%20to%20Complete%20All%20Tasks.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>tasks</code> ，其中 <code>tasks[i]</code> 表示任务的难度级别。在每一轮中，你可以完成 2 个或者 3 个 <strong>相同难度级别</strong> 的任务。</p>

<p>返回完成所有任务需要的 <strong>最少</strong> 轮数，如果无法完成所有任务，返回<em> </em><code>-1</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>tasks = [2,2,3,3,2,4,4,4,4,4]
<strong>输出：</strong>4
<strong>解释：</strong>要想完成所有任务，一个可能的计划是：
- 第一轮，完成难度级别为 2 的 3 个任务。 
- 第二轮，完成难度级别为 3 的 2 个任务。 
- 第三轮，完成难度级别为 4 的 3 个任务。 
- 第四轮，完成难度级别为 4 的 2 个任务。 
可以证明，无法在少于 4 轮的情况下完成所有任务，所以答案为 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>tasks = [2,3,3]
<strong>输出：</strong>-1
<strong>解释：</strong>难度级别为 2 的任务只有 1 个，但每一轮执行中，只能选择完成 2 个或者 3 个相同难度级别的任务。因此，无法完成所有任务，答案为 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= tasks[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每轮只能完成 $2$ 或 $3$ 个相同难度的任务，求最少轮数。不同难度互不影响，先按难度计数。某个难度出现 $1$ 次则无法完成。
>
> 出现 $v \ge 2$ 次时，应尽量每轮做 $3$ 个： $\lfloor v/3 \rfloor$ 轮，若有余数再加一轮（余 $1$ 时把一组 $3$ 拆成两个 $2$）。对各难度求和。

我们用哈希表统计每个难度级别的任务数量，然后遍历哈希表，对于每个难度级别的任务数量，如果数量为 $1$，则无法完成所有任务，返回 $-1$；否则，计算完成该难度级别的任务需要的轮数，累加到答案中。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{tasks}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A round finishes $2$ or $3$ tasks of one difficulty. Difficulties are independent, so we count frequencies. A count of $1$ is impossible.
>
> For $v \ge 2$, prefer rounds of $3$: $\lfloor v/3 \rfloor$ full rounds, plus one more if a remainder exists (a remainder of $1$ is realized as two rounds of $2$). Sum over difficulties.

We use a hash table to count the number of tasks for each difficulty level. Then we traverse the hash table. For each difficulty level, if the number of tasks is $1$, then it is impossible to complete all tasks, so we return $-1$. Otherwise, we calculate the number of rounds needed to complete tasks of this difficulty level and add it to the answer.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{tasks}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务数组 tasks"]) --> A["哈希表统计各难度次数 v"]
    A --> B["遍历每个难度的计数 v"]
    B --> C{"存在 v 等于 1?"}
    C -->|"是"| Z1(["返回 -1"])
    C -->|"否"| D["累加 ceil(v / 3) 轮数"]
    D --> B
    B -->|"遍历结束"| Z2(["返回最少总轮数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2244 Minimum Rounds to Complete All Tasks.js](./2244%20Minimum%20Rounds%20to%20Complete%20All%20Tasks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/description/
 */

/**
 * @param {number[]} tasks
 * @return {number}
 */
function minimumRounds(tasks) {
    const cnt = new Map();
    for (const t of tasks){
        cnt.set(t, (cnt.get(t) || 0) + 1);
    }
    let ans = 0;
    for (const v of cnt.values()){
        if (v == 1) {
            return -1;
        }
        ans += Math.floor(v / 3) + (v % 3 === 0 ? 0 : 1);
    }
    return ans;
}
```

### Go

> 源码：[2244 Minimum Rounds to Complete All Tasks.go](./2244%20Minimum%20Rounds%20to%20Complete%20All%20Tasks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/description/

func minimumRounds(tasks []int) int {
	cnt := map[int]int{}
	for _, t := range tasks {
		cnt[t]++
	}
	ans := 0
	for _, v := range cnt {
		if v == 1 {
			return -1
		}
		ans += v / 3
		if v%3 != 0 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[2244 Minimum Rounds to Complete All Tasks.rs](./2244%20Minimum%20Rounds%20to%20Complete%20All%20Tasks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_rounds(tasks: Vec<i32>) -> i32 {
        let mut cnt = HashMap::new();
        for &t in tasks.iter() {
            let count = cnt.entry(t).or_insert(0);
            *count += 1;
        }
        let mut ans = 0;
        for &v in cnt.values() {
            if v == 1 {
                return -1;
            }
            ans += v / 3 + (if v % 3 == 0 { 0 } else { 1 });
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2244](https://leetcode.cn/problems/minimum-rounds-to-complete-all-tasks/description/) · [LeetCode #2244](https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/description/)。
