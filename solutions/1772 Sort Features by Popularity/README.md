# [1772. 按受欢迎程度排列功能 (Sort Features by Popularity) 🔒](https://leetcode.cn/problems/sort-features-by-popularity/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-features-by-popularity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-features-by-popularity/description/) | 源码：[JavaScript](./1772%20Sort%20Features%20by%20Popularity.js) · [Go](./1772%20Sort%20Features%20by%20Popularity.go) · [Rust](./1772%20Sort%20Features%20by%20Popularity.rs)

## 题目描述

<p>给定一个字符串数组 <code>features</code> ，其中 <code>features[i]</code> 是一个单词，描述你最近参与开发的项目中一个功能的名称。你调查了用户喜欢哪些功能。另给定一个字符串数组 <code>responses</code>，其中 <code>responses[i]</code> 是一个包含以空格分隔的一系列单词的字符串。</p>

<p>你想要按照受欢迎程度排列这些功能。 严格地说，令 <code>appearances(word)</code> 是满足 <code>responses[i]</code> 中包含单词 <code>word</code> 的 <code>i</code> 的个数，则当 <code>appearances(features[x]) > appearances(features[y])</code> 时，第 <code>x</code> 个功能比第 <code>y</code> 个功能更受欢迎。</p>

<p>返回一个数组 <code>sortedFeatures</code> ，包含按受欢迎程度排列的功能名称。当第 <code>x</code>  个功能和第 <code>y</code> 个功能的受欢迎程度相同且 <code>x < y</code> 时，你应当将第 <code>x</code> 个功能放在第 <code>y</code> 个功能之前。</p>

<p> </p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入</strong><b>：</b>features = ["cooler","lock","touch"], responses = ["i like cooler cooler","lock touch cool","locker like touch"]
<strong>输出</strong><b>：</b>["touch","cooler","lock"]
<strong>解释</strong><b>：</b>appearances("cooler") = 1，appearances("lock") = 1，appearances("touch") = 2。由于 "cooler" 和 "lock" 都出现了 1 次，且 "cooler" 在原数组的前面，所以 "cooler" 也应该在结果数组的前面。
</pre>

<p><b>示例 2：</b></p>

<pre>
<strong>输入</strong><b>：</b>features = ["a","aa","b","c"], responses = ["a","a aa","a a a a a","b a"]
<strong>输出</strong><b>：</b>["a","aa","b","c"]
</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 <= features.length <= 10<sup>4</sup></code></li>
	<li><code>1 <= features[i].length <= 10</code></li>
	<li><code>features</code> 不包含重复项。</li>
	<li><code>features[i]</code> 由小写字母构成。</li>
	<li><code>1 <= responses.length <= 10<sup>2</sup></code></li>
	<li><code>1 <= responses[i].length <= 10<sup>3</sup></code></li>
	<li><code>responses[i]</code> 由小写字母和空格组成。</li>
	<li><code>responses[i]</code> 不包含两个连续的空格。</li>
	<li><code>responses[i]</code> 没有前置或后置空格。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 自定义排序

> **思考**
>
> 流行度是出现在多少条回复中（同一回复内重复只计一次）。稳定地按流行度降序排 $\textit{features}$。
>
> 对每条回复用集合去重后累加计数；排序键取 $-\textit{cnt}[w]$，相同次数保持原相对次序。

我们遍历 `responses`，对于 `responses[i]` 中的每个单词，我们用一个哈希表 `vis` 暂存。接下来将 `vis` 中的单词记录到哈希表 $\textit{cnt}$ 中，记录每个单词出现的次数。

接下来，采用自定义排序，将 $\textit{features}$ 中的单词按照出现次数从大到小排序，如果出现次数相同，则按照出现的下标从小到大排序。

时间复杂度 $O(n \log n)$。其中 $n$ 为 $\textit{features}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Custom Sorting

> **Thinking**
>
> Popularity is the number of responses that mention a feature (once per response). Sort $\textit{features}$ by that count descending, stably.
>
> Dedup words in each response with a set, increment a counter, and sort by $-\textit{cnt}[w]$ so ties keep the original order.

We traverse `responses`, and for each word in `responses[i]`, we temporarily store it in a hash table `vis`. Next, we record the words in `vis` into the hash table $\textit{cnt}$, recording the number of times each word appears.

Next, we use custom sorting to sort the words in $\textit{features}$ in descending order of occurrence. If the number of occurrences is the same, we sort them in ascending order of the index where they appear.

The time complexity is $O(n \log n)$, where $n$ is the length of $\textit{features}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 features 与 responses"]) --> A["初始化全局词频表 cnt"]
    A --> B["遍历每条回复，按空格分词并用集合 vis 去重"]
    B --> C["将 vis 中每个词在 cnt 里的次数加 1"]
    C --> D["按 -cnt[w] 对 features 进行稳定排序"]
    D --> Z(["返回排序后的 features"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1772 Sort Features by Popularity.js](./1772%20Sort%20Features%20by%20Popularity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-features-by-popularity/description/
 */

function sortFeatures(features, responses) {
    const cnt = new Map();
    for (const s of responses){
        const vis = new Set();
        for (const w of s.split(' ')){
            if (vis.has(w)) {
                continue;
            }
            vis.add(w);
            cnt.set(w, (cnt.get(w) || 0) + 1);
        }
    }
    const n = features.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>{
        const x = cnt.get(features[i]) || 0;
        const y = cnt.get(features[j]) || 0;
        return x === y ? i - j : y - x;
    });
    return idx.map((i)=>features[i]);
}
```

### Go

> 源码：[1772 Sort Features by Popularity.go](./1772%20Sort%20Features%20by%20Popularity.go)

```go
// @desc see:https://leetcode.com/problems/sort-features-by-popularity/description/

func sortFeatures(features []string, responses []string) []string {
	cnt := map[string]int{}
	for _, s := range responses {
		vis := map[string]bool{}
		for _, w := range strings.Split(s, " ") {
			if !vis[w] {
				cnt[w]++
				vis[w] = true
			}
		}
	}
	sort.SliceStable(features, func(i, j int) bool { return cnt[features[i]] > cnt[features[j]] })
	return features
}
```

### Rust

> 源码：[1772 Sort Features by Popularity.rs](./1772%20Sort%20Features%20by%20Popularity.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-features-by-popularity/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn sort_features(mut features: Vec<String>, responses: Vec<String>) -> Vec<String> {
        let mut cnt: HashMap<&str, usize> = HashMap::new();
        for resp in &responses {
            let mut seen = HashSet::new();
            for word in resp.split(' ') {
                if seen.insert(word) {
                    *cnt.entry(word).or_insert(0) += 1;
                }
            }
        }
        features.sort_by(|a, b| {
            let ca = cnt.get(a.as_str()).copied().unwrap_or(0);
            let cb = cnt.get(b.as_str()).copied().unwrap_or(0);
            cb.cmp(&ca)
        });
        features
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1772](https://leetcode.cn/problems/sort-features-by-popularity/description/) · [LeetCode #1772](https://leetcode.com/problems/sort-features-by-popularity/description/)。
