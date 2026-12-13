# [2136. 全部开花的最早一天 (Earliest Possible Day of Full Bloom)](https://leetcode.cn/problems/earliest-possible-day-of-full-bloom/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/earliest-possible-day-of-full-bloom/description/) · [LeetCode 英文题面](https://leetcode.com/problems/earliest-possible-day-of-full-bloom/description/) | 源码：[JavaScript](./2136%20Earliest%20Possible%20Day%20of%20Full%20Bloom.js) · [Go](./2136%20Earliest%20Possible%20Day%20of%20Full%20Bloom.go) · [Rust](./2136%20Earliest%20Possible%20Day%20of%20Full%20Bloom.rs)

## 题目描述

<p>你有 <code>n</code> 枚花的种子。每枚种子必须先种下，才能开始生长、开花。播种需要时间，种子的生长也是如此。给你两个下标从 <strong>0</strong> 开始的整数数组 <code>plantTime</code> 和 <code>growTime</code> ，每个数组的长度都是 <code>n</code> ：</p>

<ul>
	<li><code>plantTime[i]</code> 是 <strong>播种</strong> 第 <code>i</code> 枚种子所需的 <strong>完整天数</strong> 。每天，你只能为播种某一枚种子而劳作。<strong>无须</strong> 连续几天都在种同一枚种子，但是种子播种必须在你工作的天数达到 <code>plantTime[i]</code> 之后才算完成。</li>
	<li><code>growTime[i]</code> 是第 <code>i</code> 枚种子完全种下后生长所需的 <strong>完整天数 </strong>。在它生长的最后一天 <strong>之后</strong> ，将会开花并且永远 <strong>绽放</strong> 。</li>
</ul>

<p>从第 <code>0</code> 开始，你可以按 <strong>任意</strong> 顺序播种种子。</p>

<p>返回所有种子都开花的 <strong>最早</strong> 一天是第几天。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1.png" style="width: 453px; height: 149px;">
<pre><strong>输入：</strong>plantTime = [1,4,3], growTime = [2,3,1]
<strong>输出：</strong>9
<strong>解释：</strong>灰色的花盆表示播种的日子，彩色的花盆表示生长的日子，花朵表示开花的日子。
一种最优方案是：
第 0 天，播种第 0 枚种子，种子生长 2 整天。并在第 3 天开花。
第 1、2、3、4 天，播种第 1 枚种子。种子生长 3 整天，并在第 8 天开花。
第 5、6、7 天，播种第 2 枚种子。种子生长 1 整天，并在第 9 天开花。
因此，在第 9 天，所有种子都开花。 
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/2.png" style="width: 454px; height: 184px;">
<pre><strong>输入：</strong>plantTime = [1,2,3,2], growTime = [2,1,2,1]
<strong>输出：</strong>9
<strong>解释：</strong>灰色的花盆表示播种的日子，彩色的花盆表示生长的日子，花朵表示开花的日子。 
一种最优方案是：
第 1 天，播种第 0 枚种子，种子生长 2 整天。并在第 4 天开花。
第 0、3 天，播种第 1 枚种子。种子生长 1 整天，并在第 5 天开花。
第 2、4、5 天，播种第 2 枚种子。种子生长 2 整天，并在第 8 天开花。
第 6、7 天，播种第 3 枚种子。种子生长 1 整天，并在第 9 天开花。
因此，在第 9 天，所有种子都开花。 
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>plantTime = [1], growTime = [1]
<strong>输出：</strong>2
<strong>解释：</strong>第 0 天，播种第 0 枚种子。种子需要生长 1 整天，然后在第 2 天开花。
因此，在第 2 天，所有种子都开花。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == plantTime.length == growTime.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= plantTime[i], growTime[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每天只能播种一枚种子，播种时间之和与顺序无关，开花日取决于「该种子播完时刻加上生长时间」的最大值。若先种生长短的，长生长者会更晚结束。
>
> 应尽早开始生长时间长的种子，按其 $\textit{growTime}$ 降序播种。前缀播种天数 $t$ 累加 $\textit{plantTime}$，该种子开花日为 $t+\textit{growTime}$，全程取最大。
>
> 按生长时间排序后一次扫描即可。

根据题目描述，我们知道，每一天只能为一枚种子进行播种，因此不管什么播种顺序，所有种子的播种时间之和总是等于 $\sum_{i=0}^{n-1} \textit{plantTime}[i]$。那么，为了让尽快让所有种子开花，我们应该尽快播种生长时间最长的种子。因此，我们可以对所有种子按照生长时间从大到小进行排序，然后依次进行播种。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是种子的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Only one seed can be planted per day, so the sum of planting times is independent of order. The bloom day is the maximum of “finish-planting time plus grow time”. Planting short growers first delays the long ones.
>
> Seeds with larger $\textit{growTime}$ should start earlier, so we plant in decreasing grow time. A prefix $t$ accumulates $\textit{plantTime}$, and that seed blooms at $t+\textit{growTime}$; the answer is the maximum.
>
> One sorted scan yields the earliest full-bloom day.

According to the problem description, we know that only one seed can be planted per day. Therefore, regardless of the planting order, the sum of the planting times for all seeds is always equal to $\sum_{i=0}^{n-1} \textit{plantTime}[i]$. To make all seeds bloom as soon as possible, we should prioritize planting the seeds with the longest growth time. Hence, we can sort all seeds by their growth time in descending order and then plant them in sequence.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of seeds.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 plantTime 与 growTime"]) --> A["生成下标数组 idx 并按 growTime 降序排序"]
    A --> B["初始化累计播种天数 t = 0, 最晚开花日 ans = 0"]
    B --> C["按排序顺序累加播种时间 t += plantTime[i]"]
    C --> D["更新最早全部开花日 ans = max(ans, t + growTime[i])"]
    D --> E{"全部种子处理完?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最早全部开花一天 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2136 Earliest Possible Day of Full Bloom.js](./2136%20Earliest%20Possible%20Day%20of%20Full%20Bloom.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/earliest-possible-day-of-full-bloom/description/
 */

/**
 * @param {number[]} plantTime
 * @param {number[]} growTime
 * @return {number}
 */
function earliestFullBloom(plantTime, growTime) {
    const n = plantTime.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>growTime[j] - growTime[i]);
    let [ans, t] = [
        0,
        0
    ];
    for (const i of idx){
        t += plantTime[i];
        ans = Math.max(ans, t + growTime[i]);
    }
    return ans;
}
```

### Go

> 源码：[2136 Earliest Possible Day of Full Bloom.go](./2136%20Earliest%20Possible%20Day%20of%20Full%20Bloom.go)

```go
// @desc see:https://leetcode.com/problems/earliest-possible-day-of-full-bloom/description/

func earliestFullBloom(plantTime []int, growTime []int) (ans int) {
	n := len(plantTime)
	idx := make([]int, n)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return growTime[idx[j]] < growTime[idx[i]] })
	t := 0
	for _, i := range idx {
		t += plantTime[i]
		ans = max(ans, t+growTime[i])
	}
	return
}
```

### Rust

> 源码：[2136 Earliest Possible Day of Full Bloom.rs](./2136%20Earliest%20Possible%20Day%20of%20Full%20Bloom.rs)

```rust
// @desc see:https://leetcode.com/problems/earliest-possible-day-of-full-bloom/description/

impl Solution {
    pub fn earliest_full_bloom(plant_time: Vec<i32>, grow_time: Vec<i32>) -> i32 {
        let mut idx: Vec<usize> = (0..plant_time.len()).collect();
        idx.sort_by_key(|&i| -&grow_time[i]);
        let mut ans = 0;
        let mut t = 0;
        for &i in &idx {
            t += plant_time[i];
            ans = ans.max(t + grow_time[i]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2136](https://leetcode.cn/problems/earliest-possible-day-of-full-bloom/description/) · [LeetCode #2136](https://leetcode.com/problems/earliest-possible-day-of-full-bloom/description/)。
