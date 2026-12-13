# [2838. 英雄可以获得的最大金币数 (Maximum Coins Heroes Can Collect) 🔒](https://leetcode.cn/problems/maximum-coins-heroes-can-collect/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-coins-heroes-can-collect/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/) | 源码：[JavaScript](./2838%20Maximum%20Coins%20Heroes%20Can%20Collect.js) · [Go](./2838%20Maximum%20Coins%20Heroes%20Can%20Collect.go) · [Rust](./2838%20Maximum%20Coins%20Heroes%20Can%20Collect.rs)

## 题目描述

<p>在一场战斗中，<code>n</code> 位英雄正在试图击败 <code>m</code> 个怪物。你将得到两个下标从 <strong>1</strong> 开始的<strong> 正整数 </strong>数组 <code><font face="monospace">heroes</font></code> 和 <code><font face="monospace">monsters</font></code>，长度分别为 <code>n</code> 和 <code>m</code>。数组 <code><font face="monospace">heroes</font>[i]</code> 代表第 <code>i</code> 位英雄的力量，而 <code><font face="monospace">monsters</font>[i]</code> 代表第 <code>i</code> 个怪物的力量。</p>

<p>如果 <code>monsters[j] &lt;= heroes[i]</code>，则第 <code>i</code> 位英雄可以击败第 <code>j</code> 个怪物。</p>

<p>你还将获得一个下标从 <strong>1</strong> 开始的&nbsp;<strong>正整数</strong> 数组 <code>coins</code>，长度为 <code>m</code> 。数组 <code>coins[i]</code> 表示每位英雄在击败第 <code>i</code> 个怪物后可以获得的金币数。</p>

<p>返回一个长度为 <code>n</code> 的数组 <code>ans</code>，其中 <code>ans[i]</code> 是第 <code>i</code> 位英雄从这场战斗中能收集到的 <strong>最大 </strong>金币数。</p>

<p><strong>注意</strong></p>

<ul>
	<li>击败怪物后，英雄的生命值不会减少。</li>
	<li>多位英雄可以击败同一个怪物，但每个怪物只能被同一位英雄击败一次。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>heroes = [1,4,2], monsters = [1,1,5,2,3], coins = [2,3,4,5,6]
<strong>输出：</strong>[5,16,10]
<strong>解释：</strong>对于每位英雄，我们列出了所有他可以击败的怪物的下标：
第 1 位英雄：[1,2]，因为这位英雄的力量为 1，且 monsters[1], monsters[2] &lt;= 1。因此这位英雄收集的金币为 coins[1] + coins[2] = 5 金币。
第 2 位英雄：[1,2,4,5]，因为这位英雄的力量为 4，且 monsters[1], monsters[2], monsters[4], monsters[5] &lt;= 4。因此这位英雄收集的金币为 coins[1] + coins[2] + coins[4] + coins[5] = 16 金币。
第 3 位英雄：[1,2,4]，因为这位英雄的力量为 2，且 monsters[1], monsters[2], monsters[4] &lt;= 2。因此这位英雄收集的金币为 coins[1] + coins[2] + coins[4] = 10 金币。
因此答案为 [5,16,10]。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>heroes = [5], monsters = [2,3,1,2], coins = [10,6,5,2]
<strong>输出：</strong>[23]
<strong>解释：</strong>这位英雄可以击败所有怪物，因为 monsters[i] &lt;= 5。所以他收集了所有的金币：coins[1] + coins[2] + coins[3] + coins[4] = 23，因此答案为 [23]。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>heroes = [4,4], monsters = [5,7,8], coins = [1,1,1]
<strong>输出：</strong>[0,0]
<strong>解释：</strong>在这个例子中，没有英雄可以击败怪物。因此答案为 [0,0] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == heroes.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m == monsters.length &lt;= 10<sup>5</sup></code></li>
	<li><code>coins.length == m</code></li>
	<li><code>1 &lt;= heroes[i], monsters[i], coins[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和 + 二分查找

> **思考**
>
> 英雄可击败所有战力不超过自身的怪物并取其金币。将怪物按战力排序并做金币前缀和后，对每个英雄二分最大可击败下标，前缀和即为其收益。

我们可以将怪物和金币按照怪物的战斗力从小到大排序，然后使用前缀和计算每个英雄打败前 $i$ 个怪物可以获得的金币总数。

接下来，对于每个英雄，我们可以使用二分查找找到他可以打败的最大的怪物，然后使用前缀和计算他可以获得的金币总数即可。

时间复杂度 $O((m + n) \log n)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是怪物和英雄的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Prefix Sum + Binary Search

> **Thinking**
>
> A hero collects coins from every monster whose power is at most the hero's. Sort monsters by power, prefix-sum their coins, and binary-search the last monster each hero can beat.

We can sort the monsters and coins in ascending order of the monsters' combat power, and then use prefix sum to calculate the total number of coins each hero can get by defeating the first $i$ monsters.

Next, for each hero, we can use binary search to find the strongest monster he can defeat, and then use prefix sum to calculate the total number of coins he can get.

The time complexity is $O((m + n) \log n)$, and the space complexity is $O(m)$, where $m$ and $n$ are the number of monsters and heroes, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 heroes, monsters, coins"]) --> A["将怪物下标按战斗力 monsters[i] 升序排序"]
    A --> B["依序计算金币前缀和数组 s"]
    B --> C["遍历每个英雄战力 h"]
    C --> D["二分查找战力 ≤ h 的怪物数量 pos"]
    D --> E["该英雄收益即为前缀和 s[pos]"]
    E --> C
    C -->|"遍历结束"| Z(["返回所有英雄的最大金币列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2838 Maximum Coins Heroes Can Collect.js](./2838%20Maximum%20Coins%20Heroes%20Can%20Collect.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/
 */

function maximumCoins(heroes, monsters, coins) {
    const m = monsters.length;
    const idx = Array.from({
        length: m
    }, (_, i)=>i);
    idx.sort((i, j)=>monsters[i] - monsters[j]);
    const s = Array(m + 1).fill(0);
    for(let i = 0; i < m; ++i){
        s[i + 1] = s[i] + coins[idx[i]];
    }
    const search = (x)=>{
        let l = 0;
        let r = m;
        while(l < r){
            const mid = l + r >> 1;
            if (monsters[idx[mid]] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    return heroes.map((h)=>s[search(h)]);
}
```

### Go

> 源码：[2838 Maximum Coins Heroes Can Collect.go](./2838%20Maximum%20Coins%20Heroes%20Can%20Collect.go)

```go
// @desc see:https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/

func maximumCoins(heroes []int, monsters []int, coins []int) (ans []int64) {
	m := len(monsters)
	idx := make([]int, m)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return monsters[idx[i]] < monsters[idx[j]] })
	s := make([]int64, m+1)
	for i, j := range idx {
		s[i+1] = s[i] + int64(coins[j])
	}
	for _, h := range heroes {
		i := sort.Search(m, func(i int) bool { return monsters[idx[i]] > h })
		ans = append(ans, s[i])
	}
	return
}
```

### Rust

> 源码：[2838 Maximum Coins Heroes Can Collect.rs](./2838%20Maximum%20Coins%20Heroes%20Can%20Collect.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/

impl Solution {
    pub fn maximum_coins(heroes: Vec<i32>, monsters: Vec<i32>, coins: Vec<i32>) -> Vec<i64> {
        let m = monsters.len();
        let mut idx: Vec<usize> = (0..m).collect();
        idx.sort_unstable_by_key(|&i| monsters[i]);
        let mut s = vec![0i64; m + 1];
        for (i, &j) in idx.iter().enumerate() {
            s[i + 1] = s[i] + coins[j] as i64;
        }
        heroes
            .into_iter()
            .map(|h| {
                let i = idx.partition_point(|&j| monsters[j] <= h);
                s[i]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2838](https://leetcode.cn/problems/maximum-coins-heroes-can-collect/description/) · [LeetCode #2838](https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/)。
