# [721. 账户合并 (Accounts Merge)](https://leetcode.cn/problems/accounts-merge/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/accounts-merge/description/) · [LeetCode 英文题面](https://leetcode.com/problems/accounts-merge/description/) | 源码：[JavaScript](./721%20Accounts%20Merge.js) · [Go](./721%20Accounts%20Merge.go) · [Rust](./721%20Accounts%20Merge.rs)

## 题目描述

<p>给定一个列表 <code>accounts</code>，每个元素 <code>accounts[i]</code>&nbsp;是一个字符串列表，其中第一个元素 <code>accounts[i][0]</code>&nbsp;是&nbsp;<em>名称 (name)</em>，其余元素是 <em><strong>emails</strong> </em>表示该账户的邮箱地址。</p>

<p>现在，我们想合并这些账户。如果两个账户都有一些共同的邮箱地址，则两个账户必定属于同一个人。请注意，即使两个账户具有相同的名称，它们也可能属于不同的人，因为人们可能具有相同的名称。一个人最初可以拥有任意数量的账户，但其所有账户都具有相同的名称。</p>

<p>合并账户后，按以下格式返回账户：每个账户的第一个元素是名称，其余元素是 <strong>按字符 ASCII 顺序排列</strong> 的邮箱地址。账户本身可以以 <strong>任意顺序</strong> 返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>accounts = [["John", "johnsmith@mail.com", "john00@mail.com"], ["John", "johnnybravo@mail.com"], ["John", "johnsmith@mail.com", "john_newyork@mail.com"], ["Mary", "mary@mail.com"]]
<b>输出：</b>[["John", 'john00@mail.com', 'john_newyork@mail.com', 'johnsmith@mail.com'],  ["John", "johnnybravo@mail.com"], ["Mary", "mary@mail.com"]]
<b>解释：</b>
第一个和第三个 John 是同一个人，因为他们有共同的邮箱地址 "johnsmith@mail.com"。 
第二个 John 和 Mary 是不同的人，因为他们的邮箱地址没有被其他帐户使用。
可以以任何顺序返回这些列表，例如答案 [['Mary'，'mary@mail.com']，['John'，'johnnybravo@mail.com']，
['John'，'john00@mail.com'，'john_newyork@mail.com'，'johnsmith@mail.com']] 也是正确的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>accounts = [["Gabe","Gabe0@m.co","Gabe3@m.co","Gabe1@m.co"],["Kevin","Kevin3@m.co","Kevin5@m.co","Kevin0@m.co"],["Ethan","Ethan5@m.co","Ethan4@m.co","Ethan0@m.co"],["Hanzo","Hanzo3@m.co","Hanzo1@m.co","Hanzo0@m.co"],["Fern","Fern5@m.co","Fern1@m.co","Fern0@m.co"]]
<strong>输出：</strong>[["Ethan","Ethan0@m.co","Ethan4@m.co","Ethan5@m.co"],["Gabe","Gabe0@m.co","Gabe1@m.co","Gabe3@m.co"],["Hanzo","Hanzo0@m.co","Hanzo1@m.co","Hanzo3@m.co"],["Kevin","Kevin0@m.co","Kevin3@m.co","Kevin5@m.co"],["Fern","Fern0@m.co","Fern1@m.co","Fern5@m.co"]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= accounts.length &lt;= 1000</code></li>
	<li><code>2 &lt;= accounts[i].length &lt;= 10</code></li>
	<li><code>1 &lt;= accounts[i][j].length &lt;= 30</code></li>
	<li><code>accounts[i][0]</code> 由英文字母组成</li>
	<li><code>accounts[i][j] (for j &gt; 0)</code> 是有效的邮箱地址</li>
</ul>

## 解题思路（中文）

### 方法一：并查集 + 哈希表

> **思考**
>
> 同一人的多个账户会通过共享邮箱连通，需要按人合并邮箱并排序。账户数约 $1000$，若两两比较邮箱集合，既慢也难维护姓名。
>
> 连通关系发生在「账户」这一层：两个账户只要出现同一个邮箱就应合并。并查集按账户下标连边，邮箱到首次出现账户的映射用来发现这条边。
>
> 合并后再按根下标把邮箱收入集合，姓名取该根账户的名字，最后对邮箱排序输出。查找带路径压缩，总代价接近线性对数。

根据题目描述，我们可以使用并查集，将具有相同邮箱地址的账户合并在一起。

我们首先遍历所有的账户，对于第 $i$ 个账户，我们遍历其所有的邮箱地址，如果该邮箱地址在哈希表 $d$ 中出现过，则使用并查集，将该账户的编号 $i$ 与之前出现过的邮箱地址所属的账户编号进行合并；否则，将该邮箱地址与账户的编号 $i$ 进行映射。

接下来，我们遍历所有的账户，对于第 $i$ 个账户，我们使用并查集找到其根节点，然后将该账户的所有邮箱地址添加到哈希表 $g$ 中，其中键为根节点，值为该账户的所有邮箱地址。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为账户的数量。

## Solution Explanation (English)

### Solution 1: Union-Find + Hash Table

> **Thinking**
>
> Accounts of the same person share emails and must be merged, then sorted. About $1000$ accounts makes pairwise set comparison awkward, and names must stay attached.
>
> The connectivity is among accounts: two indices join if they share an email. Union-find on account ids, plus a map from email to the first account that used it, finds those edges.
>
> Group emails by root, take the root account's name, and sort. Path compression keeps the cost near linearithmic.

Based on the problem description, we can use a union-find data structure to merge accounts with the same email address. The specific steps are as follows:

First, we iterate through all the accounts. For the $i$th account, we iterate through all its email addresses. If an email address appears in the hash table $d$, we use the union-find to merge the account's index $i$ with the previously appeared account's index; otherwise, we map this email address to the account's index $i$.

Next, we iterate through all the accounts again. For the $i$th account, we use the union-find to find its root node, and then add all the email addresses of that account to the hash table $g$, where the key is the root node, and the value is the account's email addresses.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of accounts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入账户列表 accounts"]) --> A["初始化并查集与邮箱到首次账户下标的映射"]
    A --> B["遍历账户邮箱，遇已出现邮箱则合并两账户"]
    B --> C["按并查集根节点聚合各连通分量的邮箱集合"]
    C --> D["对每组邮箱去重排序并冠以对应账户名"]
    D --> Z(["返回合并后的账户列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[721 Accounts Merge.js](./721%20Accounts%20Merge.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/accounts-merge/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = new Array(n);
        this.size = new Array(n);
        for(let i = 0; i < n; ++i){
            this.p[i] = i;
            this.size[i] = 1;
        }
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        let pa = this.find(a), pb = this.find(b);
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
}
/**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
function accountsMerge(accounts) {
    const n = accounts.length;
    const uf = new UnionFind(n);
    const d = new Map();
    for(let i = 0; i < n; ++i){
        for(let j = 1; j < accounts[i].length; ++j){
            const email = accounts[i][j];
            if (d.has(email)) {
                uf.union(i, d.get(email));
            } else {
                d.set(email, i);
            }
        }
    }
    const g = new Map();
    for(let i = 0; i < n; ++i){
        const root = uf.find(i);
        if (!g.has(root)) {
            g.set(root, new Set());
        }
        const emailSet = g.get(root);
        for(let j = 1; j < accounts[i].length; ++j){
            emailSet.add(accounts[i][j]);
        }
    }
    const ans = [];
    for (const [root, emails] of g.entries()){
        const emailList = Array.from(emails).sort();
        const mergedAccount = [
            accounts[root][0],
            ...emailList
        ];
        ans.push(mergedAccount);
    }
    return ans;
}
```

### Go

> 源码：[721 Accounts Merge.go](./721%20Accounts%20Merge.go)

```go
// @desc see:https://leetcode.com/problems/accounts-merge/description/

type unionFind struct {
	p, size []int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func accountsMerge(accounts [][]string) (ans [][]string) {
	n := len(accounts)
	uf := newUnionFind(n)
	d := make(map[string]int)
	for i := 0; i < n; i++ {
		for _, email := range accounts[i][1:] {
			if j, ok := d[email]; ok {
				uf.union(i, j)
			} else {
				d[email] = i
			}
		}
	}
	g := make(map[int]map[string]struct{})
	for i := 0; i < n; i++ {
		root := uf.find(i)
		if _, ok := g[root]; !ok {
			g[root] = make(map[string]struct{})
		}
		for _, email := range accounts[i][1:] {
			g[root][email] = struct{}{}
		}
	}
	for root, s := range g {
		emails := []string{}
		for email := range s {
			emails = append(emails, email)
		}
		sort.Strings(emails)
		account := append([]string{accounts[root][0]}, emails...)
		ans = append(ans, account)
	}
	return
}
```

### Rust

> 源码：[721 Accounts Merge.rs](./721%20Accounts%20Merge.rs)

```rust
// @desc see:https://leetcode.com/problems/accounts-merge/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn accounts_merge(accounts: Vec<Vec<String>>) -> Vec<Vec<String>> {
        // Group accounts by user name.

        let mut user_names: HashMap<_, Vec<_>> = HashMap::new();

        for user in &accounts {
            let (name, emails) = user.split_first().unwrap();

            user_names
                .entry(name.as_str())
                .and_modify(|accounts| accounts.push(emails))
                .or_insert_with(|| vec![emails]);
        }

        // Get connected components in each group.

        let mut result = Vec::new();
        let mut graph = HashMap::<&str, Vec<&str>>::new();
        let mut visited = HashSet::new();
        let mut stack = Vec::new();

        for (name, accounts) in user_names {
            // Build connection graph.

            for emails in accounts {
                let (first_email, rest) = emails.split_first().unwrap();
                let mut first_email_connections = graph.remove(first_email.as_str()).unwrap_or_default();

                for email in rest {
                    first_email_connections.push(email.as_str());

                    graph
                        .entry(email)
                        .and_modify(|nexts| nexts.push(first_email))
                        .or_insert_with(|| vec![first_email]);
                }

                graph.insert(first_email, first_email_connections);
            }

            // Find connected components.

            for mut node in graph.keys().copied() {
                if visited.insert(node) {
                    let mut account = vec![name.to_string()];

                    loop {
                        account.push(node.to_string());

                        for &next in &graph[node] {
                            if visited.insert(next) {
                                stack.push(next);
                            }
                        }

                        if let Some(new_node) = stack.pop() {
                            node = new_node;
                        } else {
                            break;
                        }
                    }

                    account[1..].sort_unstable();

                    result.push(account);
                }
            }

            visited.clear();
            graph.clear();
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #721](https://leetcode.cn/problems/accounts-merge/description/) · [LeetCode #721](https://leetcode.com/problems/accounts-merge/description/)。
