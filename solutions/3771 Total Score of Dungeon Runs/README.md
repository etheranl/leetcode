# [3771. 探索地牢的得分 (Total Score of Dungeon Runs)](https://leetcode.cn/problems/total-score-of-dungeon-runs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/total-score-of-dungeon-runs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-score-of-dungeon-runs/description/) | 源码：[JavaScript](./3771%20Total%20Score%20of%20Dungeon%20Runs.js) · [Go](./3771%20Total%20Score%20of%20Dungeon%20Runs.go) · [Rust](./3771%20Total%20Score%20of%20Dungeon%20Runs.rs)

## 题目描述

<p>给你一个 <strong>正整数</strong> <code>hp</code> 和两个 <strong>正整数 </strong>数组 <code>damage</code> 和 <code>requirement</code>，数组下标从 <strong>1</strong> 开始。</p>

<p>有一个地牢，里面有 <code>n</code> 个陷阱房间，编号从 1 到 <code>n</code>。进入编号为 <code>i</code> 的房间会使你的生命值减少 <code>damage[i]</code>。减少后，如果你的剩余生命值<strong>至少</strong>为 <code>requirement[i]</code>，你可以从该房间获得 <strong>1 分</strong>。</p>

<p>定义 <code>score(j)</code> 为从房间 <code>j</code> 开始，依次进入房间 <code>j</code>, <code>j + 1</code>, ..., <code>n</code> 时可以获得的<strong>总分</strong>。</p>

<p>返回整数 <code>score(1) + score(2) + ... + score(n)</code>，即从所有起始房间计算的分数总和。</p>

<p><strong>注意：</strong> 你不能跳过房间。即使你的生命值降为非正数，你仍然可以继续进入房间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">hp = 11, damage = [3,6,7], requirement = [4,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>score(1) = 2</code>, <code>score(2) = 1</code>, <code>score(3) = 0</code>。总分为 <code>2 + 1 + 0 = 3</code>。</p>

<p>例如，<code>score(1) = 2</code>，因为从房间 1 开始可以获得 2 分：</p>

<ul>
	<li>你从 11 点生命值开始。</li>
	<li>进入房间 1，生命值变为 <code>11 - 3 = 8</code>。因为 <code>8 &gt;= 4</code>，你获得 1 分。</li>
	<li>进入房间 2，生命值变为 <code>8 - 6 = 2</code>。因为 <code>2 &gt;= 2</code>，你获得 1 分。</li>
	<li>进入房间 3，生命值变为 <code>2 - 7 = -5</code>。因为 <code>-5 &lt; 5</code>，你没有获得分数。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">hp = 2, damage = [10000,1], requirement = [1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>score(1) = 0</code>, <code>score(2) = 1</code>。总分为 <code>0 + 1 = 1</code>。</p>

<p><code>score(1) = 0</code>，因为从房间 1 开始无法获得任何分数：</p>

<ul>
	<li>你从 2 点生命值开始。</li>
	<li>进入房间 1，生命值变为 <code>2 - 10000 = -9998</code>。因为 <code>-9998 &lt; 1</code>，你没有获得分数。</li>
	<li>进入房间 2，生命值变为 <code>-9998 - 1 = -9999</code>。因为 <code>-9999 &lt; 1</code>，你没有获得分数。</li>
</ul>

<p><code>score(2) = 1</code>，因为从房间 2 开始可以获得 1 分：</p>

<ul>
	<li>你从 2 点生命值开始。</li>
	<li>进入房间 2，生命值变为 <code>2 - 1 = 1</code>。因为 <code>1 &gt;= 1</code>，你获得 1 分。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hp &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= n == damage.length == requirement.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= damage[i], requirement[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{score}(j)$ 是从房间 $j$ 走到 $n$ 的得分之和，所求是全部起点的 $\textit{score}$ 之和。生命值沿途递减，得 $1$ 分当且仅当到达后剩余生命 $\ge \textit{requirement}[i]$。从右往左维护到达各房间时的生命下界，统计有多少个起点能在该房间得分。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{score}(j)$ is the total collected from room $j$ through $n$, and we want the sum of $\textit{score}$ over all starts. HP decreases along the path, and a room scores iff the remaining HP is at least $\textit{requirement}[i]$. Walking from the right, we maintain the HP threshold needed at each room and count how many starts still score there.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始生命 hp、damage 与 requirement"]) --> A["计算伤害前缀和数组 prefix"]
    A --> B{"枚举房间 i = 0..n-1?"}
    B -->|"是"| C["计算到达房间 i 后至少需留的血量门槛"]
    C --> D["在 prefix[0..i] 中二分最早满足剩余血量 ≥ req[i] 的起点 j"]
    D --> E["将有效起点数 (i - j + 1) 累加到总得分"]
    E --> B
    B -->|"否"| Z(["返回全部起点总得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3771 Total Score of Dungeon Runs.js](./3771%20Total%20Score%20of%20Dungeon%20Runs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-score-of-dungeon-runs/description/
 */

/**
 * @param {number} hp
 * @param {number[]} damage
 * @param {number[]} requirement
 * @return {number}
 */
var totalScore = function(hp, damage, requirement) {
  const n = damage.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + damage[i];
  }
  let result = 0;
  for (let i = 0; i < n; i++) {
    const target = prefix[i + 1] + requirement[i] - hp;
    let l = 0, r = i + 1;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (prefix[mid] >= target) {
        r = mid;
      } else {
        l = mid + 1;
      }
    }
    if (l <= i) {
      result += i - l + 1;
    }
  }
  return result;
};
```

### Go

> 源码：[3771 Total Score of Dungeon Runs.go](./3771%20Total%20Score%20of%20Dungeon%20Runs.go)

```go
// @desc see:https://leetcode.com/problems/total-score-of-dungeon-runs/description/

import "sort"
func totalScore1(hp int, damage []int, requirement []int) (ans int64) {
	sum := make([]int, len(damage)+1)
	for i, req := range requirement {
		sum[i+1] = sum[i] + damage[i]
		low := sum[i+1] + req - hp
		j := sort.SearchInts(sum[:i+1], low)
		ans += int64(i - j + 1)
	}
	return
}

func totalScore(hp int, damage, requirement []int) int64 {
	n := len(damage)
	sum := make([]int, n+1)
	ans := n * (n + 1) / 2
	for i, req := range requirement {
		sum[i+1] = sum[i] + damage[i]
		low := sum[i+1] + req - hp
		if low > 0 {
			ans -= sort.SearchInts(sum[:i+1], low)
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[3771 Total Score of Dungeon Runs.rs](./3771%20Total%20Score%20of%20Dungeon%20Runs.rs)

```rust
// @desc see:https://leetcode.com/problems/total-score-of-dungeon-runs/description/

impl Solution {
    pub fn total_score(hp: i32, damage: Vec<i32>, requirement: Vec<i32>) -> i64 {
        let n = damage.len();
        let hp = hp as i64;
        let mut sum = Vec::with_capacity(n + 1);
        sum.push(0i64);
        let mut ans = (n as i64) * (n as i64 + 1) / 2;
        for i in 0..n {
            let cur = sum[i] + damage[i] as i64;
            sum.push(cur);
            let low = cur + requirement[i] as i64 - hp;
            if low > 0 {
                ans -= sum[..=i].partition_point(|&x| x < low) as i64;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3771](https://leetcode.cn/problems/total-score-of-dungeon-runs/description/) · [LeetCode #3771](https://leetcode.com/problems/total-score-of-dungeon-runs/description/)。
