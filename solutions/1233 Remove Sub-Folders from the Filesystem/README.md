# [1233. 删除子文件夹 (Remove Sub-Folders from the Filesystem)](https://leetcode.cn/problems/remove-sub-folders-from-the-filesystem/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-sub-folders-from-the-filesystem/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/description/) | 源码：[JavaScript](./1233%20Remove%20Sub-Folders%20from%20the%20Filesystem.js) · [Go](./1233%20Remove%20Sub-Folders%20from%20the%20Filesystem.go) · [Rust](./1233%20Remove%20Sub-Folders%20from%20the%20Filesystem.rs)

## 题目描述

<p>你是一位系统管理员，手里有一份文件夹列表 <code>folder</code>，你的任务是要删除该列表中的所有 <strong>子文件夹</strong>，并以 <strong>任意顺序</strong> 返回剩下的文件夹。</p>

<p>如果文件夹&nbsp;<code>folder[i]</code>&nbsp;位于另一个文件夹&nbsp;<code>folder[j]</code>&nbsp;下，那么&nbsp;<code>folder[i]</code>&nbsp;就是&nbsp;<code>folder[j]</code>&nbsp;的 <strong>子文件夹</strong> 。<code>folder[j]</code>&nbsp;的子文件夹必须以&nbsp;<code>folder[j]</code> 开头，后跟一个 <code>"/"</code>。例如，<code>"/a/b"</code> 是&nbsp;<code>"/a"</code>&nbsp;的一个子文件夹，但&nbsp;<code>"/b"</code> 不是&nbsp;<code>"/a/b/c"</code> 的一个子文件夹。</p>

<p>文件夹的「路径」是由一个或多个按以下格式串联形成的字符串：<font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'/'</span></span></font></font>&nbsp;后跟一个或者多个小写英文字母。</p>

<ul>
	<li>例如，<code>"/leetcode"</code>&nbsp;和&nbsp;<code>"/leetcode/problems"</code>&nbsp;都是有效的路径，而空字符串和&nbsp;<code>"/"</code>&nbsp;不是。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>folder = ["/a","/a/b","/c/d","/c/d/e","/c/f"]
<strong>输出：</strong>["/a","/c/d","/c/f"]
<strong>解释：</strong>"/a/b" 是 "/a" 的子文件夹，而 "/c/d/e" 是 "/c/d" 的子文件夹。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>folder = ["/a","/a/b/c","/a/b/d"]
<strong>输出：</strong>["/a"]
<strong>解释：</strong>文件夹 "/a/b/c" 和 "/a/b/d" 都会被删除，因为它们都是 "/a" 的子文件夹。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入:</strong> folder = ["/a/b/c","/a/b/ca","/a/b/d"]
<strong>输出:</strong> ["/a/b/c","/a/b/ca","/a/b/d"]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= folder.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>2 &lt;= folder[i].length &lt;= 100</code></li>
	<li><code>folder[i]</code>&nbsp;只包含小写字母和 <code>'/'</code></li>
	<li><code>folder[i]</code>&nbsp;总是以字符 <code>'/'</code>&nbsp;起始</li>
	<li><code>folder</code>&nbsp;每个元素都是 <strong>唯一</strong> 的</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 子文件夹在字典序下一定排在其父文件夹之后，且以父路径加 $/$ 为前缀。 $n$ 达 $4\times 10^4$，两两检查前缀过慢。
>
> 排序后只需与答案中最近保留的文件夹比较：若当前路径是它的子孙则丢弃，否则它本身是新的根文件夹。排序把父子关系变成相邻前缀关系，一遍扫描即可。

我们先将数组 `folder` 按照字典序排序，然后遍历数组，对于当前遍历到的文件夹 $f$，如果它的长度大于等于答案数组中最后一个文件夹的长度，并且它的前缀包含答案数组的最后一个文件夹再加上一个 `/`，则说明 $f$ 是答案数组中最后一个文件夹的子文件夹，我们不需要将其加入答案数组中。否则，我们将 $f$ 加入答案数组中。

遍历结束后，答案数组中的文件夹即为题目要求的答案。

时间复杂度 $O(mn \log n)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为数组 $\textit{folder}$ 的长度和数组 $\textit{folder}$ 中字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> A subfolder is lexicographically after its parent and starts with the parent path plus $/$. $n$ reaches $4\times 10^4$, so pairwise prefix tests are too slow.
>
> After sorting we only compare with the last kept folder: a descendant is dropped, otherwise the path is a new root. Sorting turns parent-child into an adjacent-prefix relation, so one scan suffices.

First, we sort the array `folder` in lexicographical order, then traverse the array. For the current folder $f$ we are traversing, if its length is greater than or equal to the length of the last folder in the answer array, and its prefix includes the last folder in the answer array plus a `/`, then $f$ is a subfolder of the last folder in the answer array, and we don't need to add it to the answer array. Otherwise, we add $f$ to the answer array.

After the traversal ends, the folders in the answer array are the answer required by the problem.

The time complexity is $O(mn \log n)$, and the space complexity is $O(m)$, where $n$ and $m$ are the length of the array $\textit{folder}$ and the maximum length of the strings in the array $\textit{folder}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文件夹路径列表 folder"]) --> A["按字典序对 folder 排序"]
    A --> B["记录首个路径为当前父目录 prev"]
    B --> C["顺序扫描后续路径 f"]
    C --> D{"f 以 prev + / 为前缀?"}
    D -->|"是"| E["判定为子文件夹并跳过"]
    D -->|"否"| F["保留 f 入答案并更新 prev = f"]
    E --> C
    F --> Z(["返回过滤后的根文件夹列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1233 Remove Sub-Folders from the Filesystem.js](./1233%20Remove%20Sub-Folders%20from%20the%20Filesystem.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/description/
 */

/**
 * @param {string[]} folder
 * @return {string[]}
 */
function removeSubfolders(folder) {
    let s = folder[1];
    return folder.sort().filter(x => !x.startsWith(s + '/') && (s = x));
}
```

### Go

> 源码：[1233 Remove Sub-Folders from the Filesystem.go](./1233%20Remove%20Sub-Folders%20from%20the%20Filesystem.go)

```go
// @desc see:https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/description/

func removeSubfolders(folder []string) []string {
	sort.Strings(folder)
	ans := []string{folder[0]}
	for _, f := range folder[1:] {
		m, n := len(ans[len(ans)-1]), len(f)
		if m >= n || !(ans[len(ans)-1] == f[:m] && f[m] == '/') {
			ans = append(ans, f)
		}
	}
	return ans
}
```

### Rust

> 源码：[1233 Remove Sub-Folders from the Filesystem.rs](./1233%20Remove%20Sub-Folders%20from%20the%20Filesystem.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/description/

use std::collections::HashMap;

enum Folder<'a> {
    Internal(HashMap<&'a str, Self>),
    Leaf(&'a str),
}

impl Solution {
    fn dfs(node: &Folder, result: &mut Vec<String>) {
        match node {
            Folder::Internal(children) => {
                for child in children.values() {
                    Self::dfs(child, result);
                }
            }
            &Folder::Leaf(path) => result.push(path.to_string()),
        }
    }

    pub fn remove_subfolders(folder: Vec<String>) -> Vec<String> {
        let mut root = Folder::Internal(HashMap::new());

        'outer: for path in folder.iter().map(String::as_str) {
            let mut node = &mut root;

            for name in path.split('/').skip(1) {
                match node {
                    Folder::Internal(children) => {
                        node = children.entry(name).or_insert_with(|| Folder::Internal(HashMap::new()));
                    }
                    Folder::Leaf(_) => continue 'outer,
                }
            }

            *node = Folder::Leaf(path);
        }

        let mut result = Vec::new();

        Self::dfs(&root, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1233](https://leetcode.cn/problems/remove-sub-folders-from-the-filesystem/description/) · [LeetCode #1233](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/description/)。
