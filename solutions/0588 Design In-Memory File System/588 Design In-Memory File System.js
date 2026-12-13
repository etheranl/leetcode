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
