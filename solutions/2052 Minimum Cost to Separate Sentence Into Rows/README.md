# [2052. 将句子分隔成行的最低成本 (Minimum Cost to Separate Sentence Into Rows) 🔒](https://leetcode.cn/problems/minimum-cost-to-separate-sentence-into-rows/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-separate-sentence-into-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/description/) | 源码：[JavaScript](./2052%20Minimum%20Cost%20to%20Separate%20Sentence%20Into%20Rows.js) · [Go](./2052%20Minimum%20Cost%20to%20Separate%20Sentence%20Into%20Rows.go) · [Rust](./2052%20Minimum%20Cost%20to%20Separate%20Sentence%20Into%20Rows.rs)

## 题目描述

<p>给定一个由空格分隔的单词组成的字符串&nbsp;<code>sentence</code>&nbsp;和一个整数 <code>k</code>。你的任务是将&nbsp;<code>sentence</code> 分成<strong>多行</strong>，每行中的字符数<strong>最多</strong>为 <code>k</code>。你可以假设&nbsp;<code>sentence</code> 不以空格开头或结尾，并且&nbsp;<code>sentence</code> 中的单词由单个空格分隔。</p>

<p>你可以通过在&nbsp;<code>sentence</code>&nbsp;中的单词间插入换行来分隔&nbsp;<code>sentence</code> 。一个单词<strong>不能</strong>被分成两行。每个单词只能使用一次，并且单词顺序不能重排。同一行中的相邻单词应该由单个空格分隔，并且每行都不应该以空格开头或结尾。</p>

<p>一行长度为&nbsp;<code>n</code> 的字符串的<strong>分隔成本</strong>是&nbsp;<code>(k - n)<sup>2</sup></code> ，<strong>总成本</strong>就是<strong>除开</strong>最后一行以外的<strong>其它所有行的分隔成本</strong>之和。</p>

<ul>
	<li>以&nbsp;<code>sentence = "i love leetcode"</code> 和<code>k = 12</code>为例：
    <ul>
    	<li>将<code>sentence</code> 分成&nbsp;<code>"i"</code>, <code>"love"</code>, 和<code>"leetcode"</code> 的成本为&nbsp;<code>(12 - 1)<sup>2</sup> + (12 - 4)<sup>2</sup> = 185</code>。</li>
    	<li>将<code>sentence</code> 分成&nbsp;<code>"i love"</code>, 和<code>"leetcode"</code> 的成本为 <code>(12 - 6)<sup>2</sup> = 36</code>。</li>
    	<li>将<code>sentence</code> 分成&nbsp;<code>"i"</code>, 和<code>"love leetcode"</code>&nbsp;是不可能的，因为&nbsp;<code>"love leetcode"</code>&nbsp;的长度大于&nbsp;<code>k</code>。</li>
    </ul>
    </li>
</ul>

<p>返回<em>将</em><code>sentence</code><em>分隔成行的<strong>最低的</strong>可能总成本。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> sentence = "i love leetcode", k = 12
<strong>输出:</strong> 36
<strong>解释:</strong>
将 sentence 分成"i", "love", 和"leetcode" 的成本为 (12 - 1)<sup>2</sup> + (12 - 4)<sup>2</sup> = 185.
将 sentence 分成"i love", 和"leetcode" 的成本为 (12 - 6)<sup>2</sup> = 36.
将 sentence 分成"i", "love leetcode" 是不可能的，因为 "love leetcode" 的长度为 13.
36是最低的可能总成本，因此返回它
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> sentence = "apples and bananas taste great", k = 7
<strong>输出:</strong> 21
<strong>解释:</strong>
将 sentence 分成"apples", "and", "bananas", "taste", 和"great" 的成本为 (7 - 6)<sup>2</sup> + (7 - 3)<sup>2</sup> + (7 - 7)<sup>2</sup> + (7 - 5)<sup>2 </sup>= 21.
21是最低的可能总成本，因此返回它
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> sentence = "a", k = 5
<strong>输出:</strong> 0
<strong>解释:</strong>
最后一行的成本不包括在总成本中，而sentence只有一行，所以返回0</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= sentence.length &lt;= 5000</code></li>
	<li><code>1 &lt;= k &lt;= 5000</code></li>
	<li><code>sentence</code>&nbsp;中每个单词长度最大为&nbsp;<code>k</code>.</li>
	<li><code>sentence</code> 只包含小写字母和空格.</li>
	<li><code>sentence</code> 不会以空格开头或结尾.</li>
	<li><code>sentence</code>&nbsp;中的单词以单个空格分隔.</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 记忆化搜索

> **思考**
>
> 把单词序列拆成多行，除末行外代价为 $(k-\text{行宽})^2$。单词数不大，但拆法指数级。从第 $i$ 个词起的最小代价只依赖后缀。
>
> 前缀和 $s$ 使区间词长与空格数可 $O(1)$ 求得。若剩余整段落进末行则代价 $0$；否则枚举下一行终点 $j$，加上 $(k-m)^2$ 与 $\textit{dfs}(j)$。
>
> 记忆化后状态 $n$、转移 $O(n)$。

我们用一个数组 $\textit{nums}$ 记录每个单词的长度，数组的长度记为 $n$。然后我们定义一个长度为 $n + 1$ 的前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 个单词的长度之和。

接下来，我们设计一个函数 $\textit{dfs}(i)$，表示从第 $i$ 个单词开始分隔句子的最小成本。那么答案为 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的执行过程如下：

- 如果从第 $i$ 个单词开始到最后一个单词的长度之和加上单词之间的空格数小于等于 $k$，那么这些单词可以放在最后一行，成本为 $0$。
- 否则，我们枚举下一个开始分隔的单词的位置 $j$，使得从第 $i$ 个单词到第 $j-1$ 个单词的长度之和加上单词之间的空格数小于等于 $k$。那么 $\textit{dfs}(j)$ 表示从第 $j$ 个单词开始分隔句子的最小成本，而 $(k - m)^2$ 表示将第 $i$ 个单词到第 $j-1$ 个单词放在一行的成本，其中 $m$ 表示从第 $i$ 个单词到第 $j-1$ 个单词的长度之和加上单词之间的空格数。我们枚举所有的 $j$，取最小值即可。

答案即为 $\textit{dfs}(0)$。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为单词的个数。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Memoized Search

> **Thinking**
>
> Words are wrapped into lines; every line but the last costs $(k-\textit{width})^2$. Breaks are exponential, yet the minimum from word $i$ depends only on the suffix.
>
> Prefix sums give a range length in $O(1)$. If the rest fits the last line, cost $0$; otherwise try the next break $j$ and add $(k-m)^2+\textit{dfs}(j)$.
>
> Memoization yields $n$ states and $O(n)$ transitions each.

We use an array $\textit{nums}$ to record the length of each word, and let the length of the array be $n$. Then we define a prefix sum array $s$ of length $n + 1$, where $s[i]$ represents the sum of the lengths of the first $i$ words.

Next, we design a function $\textit{dfs}(i)$, which represents the minimum cost of splitting the sentence starting from the $i$-th word. The answer is $\textit{dfs}(0)$.

The execution process of the function $\textit{dfs}(i)$ is as follows:

- If the sum of the lengths of the words from the $i$-th word to the last word plus the number of spaces between the words is less than or equal to $k$, then these words can be placed on the last line, and the cost is $0$.
- Otherwise, we enumerate the position $j$ of the next word to start splitting, such that the sum of the lengths of the words from the $i$-th word to the $(j-1)$-th word plus the number of spaces between the words is less than or equal to $k$. Then $\textit{dfs}(j)$ represents the minimum cost of splitting the sentence starting from the $j$-th word, and $(k - m)^2$ represents the cost of placing the words from the $i$-th word to the $(j-1)$-th word on one line, where $m$ represents the sum of the lengths of the words from the $i$-th word to the $(j-1)$-th word plus the number of spaces between the words. We enumerate all $j$ and take the minimum value.

The answer is $\textit{dfs}(0)$.

To avoid repeated calculations, we can use memoized search.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 sentence 与行宽 k"]) --> A["拆分单词构建长度前缀和 s, 初始化记忆数组 f"]
    A --> B["计算从第 i 词起最小代价 dfs(i)"]
    B --> C{"剩余词可一次放入末行 (总宽 ≤ k)?"}
    C -->|"是"| D["末行无额外惩罚, 代价记为 0"]
    C -->|"否"| E["枚举换行点 j, 取 (k - w)² + dfs(j) 最小值存入 f[i]"]
    D --> Z(["输出最低排版成本 dfs(0)"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2052 Minimum Cost to Separate Sentence Into Rows.js](./2052%20Minimum%20Cost%20to%20Separate%20Sentence%20Into%20Rows.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/description/
 */

function minimumCost(sentence, k) {
    const s = [
        0
    ];
    for (const w of sentence.split(' ')){
        s.push(s.at(-1) + w.length);
    }
    const n = s.length - 1;
    const f = Array(n).fill(-1);
    const dfs = (i)=>{
        if (s[n] - s[i] + n - i - 1 <= k) {
            return 0;
        }
        if (f[i] !== -1) {
            return f[i];
        }
        let ans = Infinity;
        for(let j = i + 1; j < n && s[j] - s[i] + j - i - 1 <= k; ++j){
            const m = s[j] - s[i] + j - i - 1;
            ans = Math.min(ans, dfs(j) + (k - m) ** 2);
        }
        return f[i] = ans;
    };
    return dfs(0);
}
```

### Go

> 源码：[2052 Minimum Cost to Separate Sentence Into Rows.go](./2052%20Minimum%20Cost%20to%20Separate%20Sentence%20Into%20Rows.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/description/

func minimumCost(sentence string, k int) int {
	s := []int{0}
	for _, w := range strings.Split(sentence, " ") {
		s = append(s, s[len(s)-1]+len(w))
	}
	n := len(s) - 1
	f := make([]int, n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if s[n]-s[i]+n-i-1 <= k {
			return 0
		}
		if f[i] != -1 {
			return f[i]
		}
		ans := math.MaxInt32
		for j := i + 1; j < n && s[j]-s[i]+j-i-1 <= k; j++ {
			m := s[j] - s[i] + j - i - 1
			ans = min(ans, dfs(j)+(k-m)*(k-m))
		}
		f[i] = ans
		return ans
	}
	return dfs(0)
}
```

### Rust

> 源码：[2052 Minimum Cost to Separate Sentence Into Rows.rs](./2052%20Minimum%20Cost%20to%20Separate%20Sentence%20Into%20Rows.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/description/

impl Solution {
    pub fn minimum_cost(sentence: String, k: i32) -> i32 {
        let k = k as usize;
        let mut s = vec![0usize];
        for w in sentence.split(' ') {
            s.push(s.last().unwrap() + w.len());
        }
        let n = s.len() - 1;
        let mut f = vec![-1i32; n];

        fn dfs(i: usize, n: usize, k: usize, s: &[usize], f: &mut [i32]) -> i32 {
            if s[n] - s[i] + (n - i - 1) <= k {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            let mut ans = i32::MAX;
            for j in (i + 1)..n {
                let m = s[j] - s[i] + (j - i - 1);
                if m > k {
                    break;
                }
                let diff = (k - m) as i32;
                ans = ans.min(dfs(j, n, k, s, f) + diff * diff);
            }
            f[i] = ans;
            ans
        }

        dfs(0, n, k, &s, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2052](https://leetcode.cn/problems/minimum-cost-to-separate-sentence-into-rows/description/) · [LeetCode #2052](https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/description/)。
