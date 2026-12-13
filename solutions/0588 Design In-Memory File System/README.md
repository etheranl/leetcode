# [588. 设计内存文件系统 (Design In-Memory File System) 🔒](https://leetcode.cn/problems/design-in-memory-file-system/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/design-in-memory-file-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-in-memory-file-system/description/) · [源码文件](./588%20Design%20In-Memory%20File%20System.js)

## 题目描述

<p>设计一个内存文件系统，模拟以下功能：</p>

<p>实现文件系统类:</p>

<ul>
	<li><code>FileSystem()</code>&nbsp;初始化系统对象</li>
	<li><code>List&lt;String&gt; ls(String path)</code>
	<ul>
		<li>如果 <code>path</code> 是一个文件路径，则返回一个仅包含该文件名称的列表。</li>
		<li>如果 <code>path</code> 是一个目录路径，则返回该目录中文件和 <strong>目录名</strong> 的列表。</li>
	</ul>
	</li>
</ul>

<p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 答案应该 按<strong>字典顺序</strong> 排列。</p>

<ul>
	<li><code>void mkdir(String path)</code>&nbsp;根据给定的路径创建一个新目录。给定的目录路径不存在。如果路径中的中间目录不存在，您也应该创建它们。</li>
	<li><code>void addContentToFile(String filePath, String content)</code>
	<ul>
		<li>如果 <code>filePath</code> 不存在，则创建包含给定内容&nbsp;<code>content</code>的文件。</li>
		<li>如果 <code>filePath</code> 已经存在，将给定的内容&nbsp;<code>content</code>附加到原始内容。</li>
	</ul>
	</li>
	<li><code>String readContentFromFile(String filePath)</code>&nbsp;返回 <code>filePath</code>下的文件内容。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/filesystem.png" style="height: 315px; width: 650px;" /></p>

<pre>
<strong>输入:</strong> 
["FileSystem","ls","mkdir","addContentToFile","ls","readContentFromFile"]
[[],["/"],["/a/b/c"],["/a/b/c/d","hello"],["/"],["/a/b/c/d"]]
<strong>输出:</strong>
[null,[],null,null,["a"],"hello"]

<strong>解释:</strong>
FileSystem fileSystem = new FileSystem();
fileSystem.ls("/");                         // 返回 []
fileSystem.mkdir("/a/b/c");
fileSystem.addContentToFile("/a/b/c/d", "hello");
fileSystem.ls("/");                         // 返回 ["a"]
fileSystem.readContentFromFile("/a/b/c/d"); // 返回 "hello"</pre>

<p>&nbsp;</p>

<p><strong>注意:</strong></p>

<ul>
	<li><code>1 &lt;= path.length,&nbsp;filePath.length &lt;= 100</code></li>
	<li><code>path</code>&nbsp;和&nbsp;<code>filePath</code>&nbsp;都是绝对路径，除非是根目录&nbsp;<code>‘/’</code>&nbsp;自身，其他路径都是以&nbsp;<code>‘/’</code>&nbsp;开头且 <strong>不</strong> 以&nbsp;<code>‘/’</code>&nbsp;结束。</li>
	<li>你可以假定所有操作的参数都是有效的，即用户不会获取不存在文件的内容，或者获取不存在文件夹和文件的列表。</li>
	<li>你可以假定所有文件夹名字和文件名字都只包含小写字母，且同一文件夹下不会有相同名字的文件夹或文件。</li>
	<li>你可以假定&nbsp;<code>addContentToFile</code> 中的文件的父目录都存在。</li>
	<li><code>1 &lt;= content.length &lt;= 50</code></li>
	<li><code>ls</code>,&nbsp;<code>mkdir</code>,&nbsp;<code>addContentToFile</code>, and&nbsp;<code>readContentFromFile</code>&nbsp;最多被调用&nbsp;<code>300</code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 文件系统要按路径分层：`ls`、`mkdir`、追加与读取。把整棵目录做成哈希表路径可以，但前缀共享与目录列举不自然。
>
> 字典树按路径分量向下走：每个节点带 `children`、是否文件、以及文件内容列表。`insert` 沿途建节点，`search` 走到目标。`ls` 对文件返回文件名，对目录返回排序后的子名。路径操作与树深成正比。

哈希表实现前缀树。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A file system is hierarchical: list, mkdir, append, read. A flat map of full paths works, but sharing prefixes and listing a directory is awkward.
>
> A trie keyed by path segments stores children, a file flag, and content chunks. `insert` creates nodes; `search` walks to the target. `ls` returns a file name or the sorted child names. Cost follows path depth.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化根目录 Map 字典树"]) --> A["按 / 切分路径获取各级名称"]
    A --> B{"执行哪类操作?"}
    B -->|"mkdir / addContent"| C["沿路径创建缺失子节点并写入内容"]
    B -->|"ls"| D["文件返回自身名, 目录返回排序后的子键列表"]
    B -->|"readContent"| E["走至目标文件节点读取拼接内容"]
    C --> Z(["操作完成"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

> 源码：[588 Design In-Memory File System.js](./588%20Design%20In-Memory%20File%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-in-memory-file-system/description/
 */

var FileSystem = function() {
  this.root = new Map();
};

/**
 * @param {string} path
 * @return {string[]}
 */
FileSystem.prototype.ls = function(path) {
  const parts = path === '/' ? [] : path.split('/').slice(1);
  let current = this.root;

  for (const part of parts) {
    current = current.get(part);
  }

  if (typeof current === 'string') {
    return [parts[parts.length - 1]];
  }

  return Array.from(current.keys()).sort();
};

/**
 * @param {string} path
 * @return {void}
 */
FileSystem.prototype.mkdir = function(path) {
  const parts = path.split('/').slice(1);
  let current = this.root;

  for (const part of parts) {
    if (!current.has(part)) {
      current.set(part, new Map());
    }
    current = current.get(part);
  }
};

/**
 * @param {string} filePath
 * @param {string} content
 * @return {void}
 */
FileSystem.prototype.addContentToFile = function(filePath, content) {
  const parts = filePath.split('/').slice(1);
  const fileName = parts.pop();
  let current = this.root;

  for (const part of parts) {
    if (!current.has(part)) {
      current.set(part, new Map());
    }
    current = current.get(part);
  }

  const existingContent = current.get(fileName) || '';
  current.set(fileName, existingContent + content);
};

/**
 * @param {string} filePath
 * @return {string}
 */
FileSystem.prototype.readContentFromFile = function(filePath) {
  const parts = filePath.split('/').slice(1);
  const fileName = parts.pop();
  let current = this.root;

  for (const part of parts) {
    current = current.get(part);
  }

  return current.get(fileName);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #588](https://leetcode.cn/problems/design-in-memory-file-system/description/) · [LeetCode #588](https://leetcode.com/problems/design-in-memory-file-system/description/)。
