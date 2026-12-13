/**
 * @desc see:https://leetcode.com/problems/the-maze-iii/description/
 */

var findShortestWay = function(maze, ball, hole) {
  const rows = maze.length;
  const cols = maze[0].length;
  const directions = [[-1, 0, 'u'], [1, 0, 'd'], [0, -1, 'l'], [0, 1, 'r']];
  const distances = new Array(rows).fill().map(() => new Array(cols).fill(Infinity));
  const paths = new Array(rows).fill().map(() => new Array(cols).fill(''));

  const pq = [[0, ball[0], ball[1], '']];
  distances[ball[0]][ball[1]] = 0;

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0] || a[3].localeCompare(b[3]));
    const [currentDist, row, col, path] = pq.shift();

    if (row === hole[0] && col === hole[1]) {
      return path;
    }

    if (currentDist > distances[row][col]
        || (currentDist === distances[row][col] && path > paths[row][col])) {
      continue;
    }

    for (const [dr, dc, dir] of directions) {
      let newRow = row;
      let newCol = col;
      let steps = 0;

      while (newRow + dr >= 0 && newRow + dr < rows && newCol + dc >= 0 && newCol + dc < cols
            && maze[newRow + dr][newCol + dc] === 0) {
        newRow += dr;
        newCol += dc;
        steps++;

        if (newRow === hole[0] && newCol === hole[1]) {
          break;
        }
      }

      if (steps > 0) {
        const newDist = currentDist + steps;
        const newPath = path + dir;

        if (newDist < distances[newRow][newCol]
          || (newDist === distances[newRow][newCol] && newPath < paths[newRow][newCol])) {
          distances[newRow][newCol] = newDist;
          paths[newRow][newCol] = newPath;
          pq.push([newDist, newRow, newCol, newPath]);
        }
      }
    }
  }

  return 'impossible';
};
