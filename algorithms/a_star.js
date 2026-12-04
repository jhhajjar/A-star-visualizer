// Full A* algorithm, doesn't animate
function solveMaze() {
  while (!done) {
    pathFindingLoop(false)
  }
  begin = false
  done = true
}

// The main loop in the Path finding algorithm
function pathFindingLoop(animate) {
  if (!openSet.isEmpty() && !done) {
    // Get the node with the lowest fscore
    var current = openSet.pop()
    // Mark visited
    visited.set(current, 'visited')
    if (animate) {
      current.setInFocus()
      squaresThatChanged.push(current)
    }
    // Check if we are done
    if (current === endSquare) {
      console.log("DONE!")
      backtrack(endSquare)
      done = true
    } else {
      // Loop through neighbors
      for (neighbor of getNeighborsA(current)) {
        tentativeG = current.gScore + 1 // All edges have weight 1

        // If we have found a better path, record it
        if (tentativeG < neighbor.gScore) {
          neighbor.parent = current
          neighbor.gScore = tentativeG
          if (greedy) {
            neighbor.fScore = neighbor.hScore
          } else if (bread) {
            neighbor.fScore = neighbor.gScore
          } else if (a_star) {
            neighbor.fScore = neighbor.gScore + neighbor.hScore
          }

          // Add neighbor if we haven't seen
          if (!visited.has(neighbor)) {
            if (animate) {
              neighbor.setInFrontier()
              squaresThatChanged.push(neighbor)
            }
            openSet.push(neighbor)
          } else {
            // Update the priority of neighbor in the queue
            openSet.remove(neighbor)
            openSet.push(neighbor)
          }
        }
      }
    }
  }
}

// Function to backtrack from ending node to find path
function backtrack(square) {
  parent = square
  while (parent != null) {
    squaresThatChanged.push(parent)
    parent.inPath = true
    parent = parent.parent
  }
}

// Gets neighbors for A star search
function getNeighborsA(square) {
  // simple variables
  var neighbors = []
  var x = square.x
  var y = square.y

  // Get correct neighbors
  if (inRange(x - 1, y) && !square.lwall) {
    neighbors.push(grid[x - 1][y])
  }
  if (inRange(x + 1, y) && !square.rwall) {
    neighbors.push(grid[x + 1][y])
  }
  if (inRange(x, y - 1) && !square.uwall) {
    neighbors.push(grid[x][y - 1])
  }
  if (inRange(x, y + 1) && !square.dwall) {
    neighbors.push(grid[x][y + 1])
  }

  return neighbors
}

// Heuristic function to guide the search
function heuristic(s1, s2) {
  var x1 = s1.x,
    y1 = s1.y
  var x2 = s2.x,
    y2 = s2.y

  return abs(x1 - x2) + abs(y1 - y2)
}
