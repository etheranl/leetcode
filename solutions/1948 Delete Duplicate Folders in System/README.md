# [1948. 删除系统中的重复文件夹 (Delete Duplicate Folders in System)](https://leetcode.cn/problems/delete-duplicate-folders-in-system/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`字典树`、`数组`、`哈希表`、`字符串`、`排序`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-duplicate-folders-in-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-duplicate-folders-in-system/description/) | 源码：[JavaScript](./1948%20Delete%20Duplicate%20Folders%20in%20System.js) · [Go](./1948%20Delete%20Duplicate%20Folders%20in%20System.go) · [Rust](./1948%20Delete%20Duplicate%20Folders%20in%20System.rs)

## 题目描述

<p>由于一个漏洞，文件系统中存在许多重复文件夹。给你一个二维数组 <code>paths</code>，其中 <code>paths[i]</code> 是一个表示文件系统中第 <code>i</code> 个文件夹的绝对路径的数组。</p>

<ul>
	<li>例如，<code>["one", "two", "three"]</code> 表示路径 <code>"/one/two/three"</code> 。</li>
</ul>

<p>如果两个文件夹（不需要在同一层级）包含 <strong>非空且</strong><b>相同的&nbsp;</b>子文件夹&nbsp;<strong>集合</strong> 并具有相同的子文件夹结构，则认为这两个文件夹是相同文件夹。相同文件夹的根层级 <strong>不</strong> 需要相同。如果存在两个（或两个以上）<strong>相同</strong> 文件夹，则需要将这些文件夹和所有它们的子文件夹 <strong>标记</strong> 为待删除。</p>

<ul>
	<li>例如，下面文件结构中的文件夹 <code>"/a"</code> 和 <code>"/b"</code> 相同。它们（以及它们的子文件夹）应该被 <strong>全部</strong> 标记为待删除：
    <ul>
    	<li><code>/a</code></li>
    	<li><code>/a/x</code></li>
    	<li><code>/a/x/y</code></li>
    	<li><code>/a/z</code></li>
    	<li><code>/b</code></li>
    	<li><code>/b/x</code></li>
    	<li><code>/b/x/y</code></li>
    	<li><code>/b/z</code></li>
    </ul>
    </li>
    <li>然而，如果文件结构中还包含路径 <code>"/b/w"</code> ，那么文件夹 <code>"/a"</code> 和 <code>"/b"</code> 就不相同。注意，即便添加了新的文件夹 <code>"/b/w"</code> ，仍然认为 <code>"/a/x"</code> 和 <code>"/b/x"</code> 相同。</li>

</ul>

<p>一旦所有的相同文件夹和它们的子文件夹都被标记为待删除，文件系统将会 <strong>删除</strong> 所有上述文件夹。文件系统只会执行一次删除操作。执行完这一次删除操作后，不会删除新出现的相同文件夹。</p>

<p>返回二维数组<em> </em><code>ans</code> ，该数组包含删除所有标记文件夹之后剩余文件夹的路径。路径可以按 <strong>任意顺序</strong> 返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/lc-dupfolder1.jpg" style="width: 200px; height: 218px;" />
<pre>
<strong>输入：</strong>paths = [["a"],["c"],["d"],["a","b"],["c","b"],["d","a"]]
<strong>输出：</strong>[["d"],["d","a"]]
<strong>解释：</strong>文件结构如上所示。
文件夹 "/a" 和 "/c"（以及它们的子文件夹）都会被标记为待删除，因为它们都包含名为 "b" 的空文件夹。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/lc-dupfolder2.jpg" style="width: 200px; height: 355px;" />
<pre>
<strong>输入：</strong>paths = [["a"],["c"],["a","b"],["c","b"],["a","b","x"],["a","b","x","y"],["w"],["w","y"]]
<strong>输出：</strong>[["c"],["c","b"],["a"],["a","b"]]
<strong>解释：</strong>文件结构如上所示。
文件夹 "/a/b/x" 和 "/w"（以及它们的子文件夹）都会被标记为待删除，因为它们都包含名为 "y" 的空文件夹。
注意，文件夹 "/a" 和 "/c" 在删除后变为相同文件夹，但这两个文件夹不会被删除，因为删除只会进行一次，且它们没有在删除前被标记。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/lc-dupfolder3.jpg" style="width: 200px; height: 201px;" />
<pre>
<strong>输入：</strong>paths = [["a","b"],["c","d"],["c"],["a"]]
<strong>输出：</strong>[["c"],["c","d"],["a"],["a","b"]]
<strong>解释：</strong>文件系统中所有文件夹互不相同。
注意，返回的数组可以按不同顺序返回文件夹路径，因为题目对顺序没有要求。
</pre>

<p><strong>示例 4：</strong></p>
<img alt="" src="./images/lc-dupfolder4_.jpg" style="width: 300px; height: 290px;" />
<pre>
<strong>输入：</strong>paths = [["a"],["a","x"],["a","x","y"],["a","z"],["b"],["b","x"],["b","x","y"],["b","z"]]
<strong>输出：</strong>[]
<strong>解释：</strong>文件结构如上所示。
文件夹 "/a/x" 和 "/b/x"（以及它们的子文件夹）都会被标记为待删除，因为它们都包含名为 "y" 的空文件夹。
文件夹 "/a" 和 "/b"（以及它们的子文件夹）都会被标记为待删除，因为它们都包含一个名为 "z" 的空文件夹以及上面提到的文件夹 "x" 。
</pre>

<p><strong>示例 5：</strong></p>
<img alt="" src="./images/lc-dupfolder5_.jpg" style="width: 300px; height: 282px;" />
<pre>
<strong>输入：</strong>paths = [["a"],["a","x"],["a","x","y"],["a","z"],["b"],["b","x"],["b","x","y"],["b","z"],["b","w"]]
<strong>输出：</strong>[["b"],["b","w"],["b","z"],["a"],["a","z"]]
<strong>解释：</strong>本例与上例的结构基本相同，除了新增 "/b/w" 文件夹。
文件夹 "/a/x" 和 "/b/x" 仍然会被标记，但 "/a" 和 "/b" 不再被标记，因为 "/b" 中有名为 "w" 的空文件夹而 "/a" 没有。
注意，"/a/z" 和 "/b/z" 不会被标记，因为相同子文件夹的集合必须是非空集合，但这两个文件夹都是空的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= paths.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= paths[i].length &lt;= 500</code></li>
	<li><code>1 &lt;= paths[i][j].length &lt;= 10</code></li>
	<li><code>1 &lt;= sum(paths[i][j].length) &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>path[i][j]</code> 由小写英文字母组成</li>
	<li>不会存在两个路径都指向同一个文件夹的情况</li>
	<li>对于不在根层级的任意文件夹，其父文件夹也会包含在输入中</li>
</ul>

## 解题思路（中文）

### 方法一：字典树 + DFS

> **思考**
>
> 两棵子树结构（含子文件夹名）相同则整棵删除。路径条数与深度较大，不能两两序列化比较所有子树对。
>
> 先把路径插入字典树，再 DFS 把每个结点的子树编码为排序后的字符串。相同编码的结点互相标记删除。
>
> 第二次 DFS 跳过已删结点，收集仍存在的根到叶路径。

我们可以使用字典树来存储文件夹的结构，字典树的每个节点数据如下：

- `children`：一个字典，键为子文件夹的名称，值为对应的子节点。
- `deleted`：一个布尔值，表示该节点是否被标记为待删除。

我们将所有路径插入到字典树中，然后使用 DFS 遍历字典树，构建每个子树的字符串表示。对于每个子树，如果它的字符串表示已经存在于一个全局字典中，则将该节点和全局字典中的对应节点都标记为待删除。最后，再次使用 DFS 遍历字典树，将未被标记的节点的路径添加到结果列表中。

## Solution Explanation (English)

### Solution 1: Trie + DFS

> **Thinking**
>
> Identical folder subtrees (including names) must all be deleted. Comparing every pair of serializations is too slow.
>
> Insert every path into a trie, then DFS-encode each node as the sorted concatenation of child names and encodings. Nodes that share an encoding mark each other deleted.
>
> A second DFS skips deleted nodes and emits surviving root-to-node paths.

We can use a trie to store the folder structure, where each node in the trie contains the following data:

- `children`: A dictionary where the key is the name of the subfolder and the value is the corresponding child node.
- `deleted`: A boolean value indicating whether the node is marked for deletion.

We insert all paths into the trie, then use DFS to traverse the trie and build a string representation for each subtree. For each subtree, if its string representation already exists in a global dictionary, we mark both the current node and the corresponding node in the global dictionary for deletion. Finally, we use DFS again to traverse the trie and add the paths of unmarked nodes to the result list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文件夹路径列表 paths"]) --> A["将所有路径插入字典树 Trie"]
    A --> B["首次 DFS 自底向上对每个子结点列表排序并序列化为串"]
    B --> C["哈希统计各子树序列化串出现次数，重复出现者均标 deleted"]
    C --> D["二次 DFS 跳过 deleted 结点收集仍存在的路径"]
    D --> Z(["返回去重后的文件夹路径列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1948 Delete Duplicate Folders in System.js](./1948%20Delete%20Duplicate%20Folders%20in%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-duplicate-folders-in-system/description/
 */

/**
 * @param {string[][]} paths
 * @return {string[][]}
 */
function deleteDuplicateFolder(paths) {
    class Trie {
        children = {};
        deleted = false;
    }
    const root = new Trie();
    for (const path of paths){
        let cur = root;
        for (const name of path){
            if (!cur.children[name]) {
                cur.children[name] = new Trie();
            }
            cur = cur.children[name];
        }
    }
    const g = {};
    const dfs = (node)=>{
        if (Object.keys(node.children).length === 0) return '';
        const subs = [];
        for (const [name, child] of Object.entries(node.children)){
            subs.push(`${name}(${dfs(child)})`);
        }
        subs.sort();
        const s = subs.join('');
        if (g[s]) {
            node.deleted = true;
            g[s].deleted = true;
        } else {
            g[s] = node;
        }
        return s;
    };
    dfs(root);
    const ans = [];
    const path = [];
    const dfs2 = (node)=>{
        if (node.deleted) return;
        if (path.length > 0) {
            ans.push([
                ...path
            ]);
        }
        for (const [name, child] of Object.entries(node.children)){
            path.push(name);
            dfs2(child);
            path.pop();
        }
    };
    dfs2(root);
    return ans;
}
```

### Go

> 源码：[1948 Delete Duplicate Folders in System.go](./1948%20Delete%20Duplicate%20Folders%20in%20System.go)

```go
// @desc see:https://leetcode.com/problems/delete-duplicate-folders-in-system/description/

type Trie struct {
	children map[string]*Trie
	deleted  bool
}

func NewTrie() *Trie {
	return &Trie{
		children: make(map[string]*Trie),
	}
}

func deleteDuplicateFolder(paths [][]string) (ans [][]string) {
	root := NewTrie()
	for _, path := range paths {
		cur := root
		for _, name := range path {
			if _, exists := cur.children[name]; !exists {
				cur.children[name] = NewTrie()
			}
			cur = cur.children[name]
		}
	}

	g := make(map[string]*Trie)

	var dfs func(*Trie) string
	dfs = func(node *Trie) string {
		if len(node.children) == 0 {
			return ""
		}
		var subs []string
		for name, child := range node.children {
			subs = append(subs, name+"("+dfs(child)+")")
		}
		sort.Strings(subs)
		s := strings.Join(subs, "")
		if existingNode, exists := g[s]; exists {
			node.deleted = true
			existingNode.deleted = true
		} else {
			g[s] = node
		}
		return s
	}

	var dfs2 func(*Trie, []string)
	dfs2 = func(node *Trie, path []string) {
		if node.deleted {
			return
		}
		if len(path) > 0 {
			ans = append(ans, append([]string{}, path...))
		}
		for name, child := range node.children {
			dfs2(child, append(path, name))
		}
	}

	dfs(root)
	dfs2(root, []string{})
	return ans
}
```

### Rust

> 源码：[1948 Delete Duplicate Folders in System.rs](./1948%20Delete%20Duplicate%20Folders%20in%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-duplicate-folders-in-system/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::{convert, str};

type Name = [u8; 10];

#[derive(Default)]
struct Node {
    children: HashMap<Name, Self>,
    signature_id: u32,
}

struct Context1 {
    signature_to_id: HashMap<Box<[(Name, u32)]>, u32>,
    id_to_duplication: Vec<bool>,
}

struct Context2<'a> {
    is_duplicated: Vec<bool>,
    path: Vec<&'a str>,
    result: Vec<Vec<String>>,
}

impl<'a> Context2<'a> {
    fn enter_path(&mut self, name: &'a Name, f: impl FnOnce(&mut Self)) {
        let length = name.iter().position(|&c| c == 0).unwrap_or(name.len());
        let name = str::from_utf8(&name[..length]).unwrap();

        self.path.push(name);

        f(self);

        self.path.pop();
    }

    fn add_path_to_result(&mut self) {
        self.result
            .push(self.path.iter().copied().map(str::to_string).collect());
    }
}

impl Solution {
    fn find_duplicates(context: &mut Context1, node: &mut Node) -> u32 {
        let signature_id = if node.children.is_empty() {
            u32::MAX
        } else {
            let mut signature = node
                .children
                .iter_mut()
                .map(|(&name, node)| (name, Self::find_duplicates(context, node)))
                .collect::<Box<_>>();

            signature.sort_unstable_by_key(|&(name, _)| name);

            match context.signature_to_id.entry(signature) {
                Entry::Occupied(entry) => {
                    let id = *entry.get();

                    context.id_to_duplication[id as usize] = true;

                    id
                }
                Entry::Vacant(entry) => {
                    let id = context.id_to_duplication.len() as _;

                    entry.insert(id);
                    context.id_to_duplication.push(false);

                    id
                }
            }
        };

        node.signature_id = signature_id;

        signature_id
    }

    fn collect_results<'a>(context: &mut Context2<'a>, nodes: &'a HashMap<Name, Node>) {
        for (name, child) in nodes {
            if let Some(&is_duplicated) = context.is_duplicated.get(child.signature_id as usize) {
                if !is_duplicated {
                    context.enter_path(name, |context| {
                        context.add_path_to_result();

                        Self::collect_results(context, &child.children);
                    });
                }
            } else {
                context.enter_path(name, Context2::add_path_to_result);
            }
        }
    }

    pub fn delete_duplicate_folder(paths: Vec<Vec<String>>) -> Vec<Vec<String>> {
        let mut root = Node::default();

        for path in &paths {
            let mut node = &mut root;

            for component in path {
                let mut new_component = [0_u8; 10];

                new_component[..component.len()].copy_from_slice(component.as_bytes());

                node = node.children.entry(new_component).or_insert_with(Node::default);
            }
        }

        let mut cx1 = Context1 {
            signature_to_id: HashMap::new(),
            id_to_duplication: Vec::new(),
        };

        Self::find_duplicates(&mut cx1, &mut root);

        let mut cx2 = Context2 {
            is_duplicated: convert::identity(cx1).id_to_duplication,
            path: Vec::new(),
            result: Vec::new(),
        };

        Self::collect_results(&mut cx2, &root.children);

        cx2.result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1948](https://leetcode.cn/problems/delete-duplicate-folders-in-system/description/) · [LeetCode #1948](https://leetcode.com/problems/delete-duplicate-folders-in-system/description/)。
