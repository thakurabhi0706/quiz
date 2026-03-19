// Quiz Application JavaScript
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let answeredQuestions = new Set();

// Parse questions from the extracted text
function parseQuestions() {
    const questionText = `Recover the BST
1. What is the primary purpose of recovering a Binary Search Tree (BST)?
   a) To optimize its search operation
   b) To ensure its structural integrity after modifications
   c) To reduce its memory consumption
   d) To increase its traversal speed
   **Answer: b) To ensure its structural integrity after modifications**

2. Which of the following operations can lead to the need for recovering a BST?
   a) Insertion
   b) Deletion
   c) Searching
   d) Traversal
   **Answer: b) Deletion**

3. In a Binary Search Tree, what property must be maintained after a node deletion?
   a) In-order traversal property
   b) Pre-order traversal property
   c) Post-order traversal property
   d) Binary search property
   **Answer: d) Binary search property**

4. Which of the following algorithms can be used for recovering a BST after a deletion?
   a) Breadth-first search (BFS)
   b) Depth-first search (DFS)
   c) In-order traversal
   d) Dijkstra's algorithm
   **Answer: c) In-order traversal**

5. What does the in-order traversal of a BST produce?
   a) Nodes in sorted order
   b) Nodes in reverse sorted order
   c) Nodes in random order
   d) Nodes in the order they were inserted
   **Answer: a) Nodes in sorted order**

6. When recovering a BST after a deletion, which of the following cases is the simplest to handle?
   a) Node with no children
   b) Node with one child
   c) Node with two children
   d) Node with three children
   **Answer: a) Node with no children**

7. Which of the following is NOT a step in recovering a BST after a deletion?
   a) Finding the node to be deleted
   b) Deleting the node
   c) Rebalancing the tree
   d) Reorganizing the tree to maintain the binary search property
   **Answer: c) Rebalancing the tree**

8. Which data structure is commonly used for tracking parent nodes during BST recovery?
   a) Queue
   b) Stack
   c) Linked list
   d) Array
   **Answer: b) Stack**

9. In the case of a node with two children being deleted from a BST, which node is typically chosen as its replacement?
   a) The node's left child
   b) The node's right child
   c) The node's parent
   d) A random node from the tree
   **Answer: b) The node's right child**

10. After recovering a BST following a deletion, what operation should be performed to ensure the tree is balanced?
    a) Rotate the tree
    b) Reorder the nodes
    c) Recalculate the heights of all nodes
    d) Perform a rebalancing operation like AVL or Red-Black tree rotations
    **Answer: d) Perform a rebalancing operation like AVL or Red-Black tree rotations**

Views of tree
1. What is the view of a tree?
   a) The way the tree is displayed on the screen
   b) The total number of nodes in the tree
   c) The representation of the tree from a particular direction
   d) The height of the tree
   **Answer: c) The representation of the tree from a particular direction**

2. Which of the following is NOT a type of tree view?
   a) Level order view
   b) Pre-order view
   c) In-order view
   d) Post-order view
   **Answer: b) Pre-order view**

3. What does the level order view of a tree display?
   a) Nodes at odd levels
   b) Nodes at even levels
   c) Nodes at every level, from left to right
   d) Nodes at the root level only
   **Answer: c) Nodes at every level, from left to right**

4. Which view of a tree displays nodes as they are encountered during a depth-first traversal?
   a) In-order view
   b) Pre-order view
   c) Post-order view
   d) Level order view
   **Answer: b) Pre-order view**

5. In the post-order view of a binary tree, when is a node visited?
   a) Before visiting its left child
   b) After visiting its left child
   c) Before visiting its right child
   d) After visiting its right child
   **Answer: d) After visiting its right child**

6. Which view of a tree is also known as the breadth-first traversal?
   a) Pre-order view
   b) In-order view
   c) Level order view
   d) Post-order view
   **Answer: c) Level order view**

7. Which view of a binary tree is used in the expression tree evaluation?
   a) Pre-order view
   b) In-order view
   c) Post-order view
   d) Level order view
   **Answer: b) In-order view**

8. What is the main advantage of the level order view of a tree?
   a) It requires less memory
   b) It is faster than other views
   c) It displays the structure of the tree clearly
   d) It is easier to implement
   **Answer: c) It displays the structure of the tree clearly**

9. Which view of a binary tree is used to create a copy of the tree?
   a) Pre-order view
   b) In-order view
   c) Post-order view
   d) Level order view
   **Answer: a) Pre-order view**

10. In a binary tree, which view provides nodes in non-decreasing order when the tree is a binary search tree (BST)?
    a) Pre-order view
    b) In-order view
    c) Post-order view
    d) Level order view
    **Answer: b) In-order view**

BFS
1. What is Breadth-First Search (BFS) primarily used for?
   a) Finding the shortest path in a weighted graph
   b) Traversing and searching tree or graph data structures
   c) Sorting elements in an array
   d) Determining the longest path in a directed acyclic graph (DAG)
   **Answer: b) Traversing and searching tree or graph data structures**

2. In BFS, which data structure is typically used to store the vertices of the graph or tree?
   a) Stack
   b) Queue
   c) Priority queue
   d) Linked list
   **Answer: b) Queue**

3. What is the time complexity of BFS when applied to an adjacency matrix representation of a graph with \\( V \\) vertices and \\( E \\) edges?
   a) \\( O(V) \\)
   b) \\( O(E) \\)
   c) \\( O(V + E) \\)
   d) \\( O(V \\log V) \\)
   **Answer: c) \\( O(V + E) \\)**

4. In BFS, which vertices are explored first?
   a) Vertices with lower degree
   b) Vertices with higher degree
   c) Vertices with the lowest value
   d) Vertices with the highest value
   **Answer: c) Vertices with the lowest value**

5. What is the order of traversal in BFS?
   a) Depth-first
   b) Pre-order
   c) Post-order
   d) Level-order
   **Answer: d) Level-order**

6. In BFS, which traversal strategy is employed to visit neighboring vertices of a vertex?
   a) Depth-first traversal
   b) In-order traversal
   c) Level-order traversal
   d) Post-order traversal
   **Answer: c) Level-order traversal**

7. Which of the following statements about BFS is true?
   a) BFS can be used to find the topological sorting of a graph.
   b) BFS cannot handle graphs with cycles.
   c) BFS is not optimal for finding the shortest path in an unweighted graph.
   d) BFS explores vertices in the order they are discovered.
   **Answer: d) BFS explores vertices in the order they are discovered.**

8. Which of the following is NOT a step in BFS?
   a) Enqueue the starting vertex
   b) Dequeue the starting vertex
   c) Enqueue neighboring vertices
   d) Dequeue neighboring vertices
   **Answer: b) Dequeue the starting vertex**

9. In BFS, when should a visited vertex be enqueued?
   a) Before exploring its neighbors
   b) After exploring its neighbors
   c) Before dequeueing its neighbors
   d) After dequeueing its neighbors
   **Answer: a) Before exploring its neighbors**

10. What is the space complexity of BFS?
    a) \\( O(V) \\)
    b) \\( O(E) \\)
    c) \\( O(V + E) \\)
    d) \\( O(V \\log V) \\)
    **Answer: a) \\( O(V) \\)**

DFS
1. What is Depth-First Search (DFS) primarily used for?
   a) Finding the shortest path in a weighted graph
   b) Traversing and searching tree or graph data structures
   c) Sorting elements in an array
   d) Determining the longest path in a directed acyclic graph (DAG)
   **Answer: b) Traversing and searching tree or graph data structures**

2. Which data structure is typically used for implementing DFS?
   a) Queue
   b) Stack
   c) Priority queue
   d) Linked list
   **Answer: b) Stack**

3. What is the time complexity of DFS when applied to an adjacency list representation of a graph with \\( V \\) vertices and \\( E \\) edges?
   a) \\( O(V) \\)
   b) \\( O(E) \\)
   c) \\( O(V + E) \\)
   d) \\( O(V \\log V) \\)
   **Answer: c) \\( O(V + E) \\)**

4. In DFS, which traversal strategy is employed to explore neighboring vertices?
   a) Depth-first traversal
   b) In-order traversal
   c) Level-order traversal
   d) Post-order traversal
   **Answer: a) Depth-first traversal**

5. What is the order of traversal in DFS?
   a) Depth-first
   b) Pre-order
   c) Post-order
   d) Level-order
   **Answer: a) Depth-first**

6. Which of the following statements about DFS is true?
   a) DFS always finds the shortest path in a graph.
   b) DFS uses a FIFO strategy for exploring vertices.
   c) DFS may result in a disconnected graph.
   d) DFS explores vertices in the order they are discovered.
   **Answer: c) DFS may result in a disconnected graph.**

7. What is the main disadvantage of using recursion for implementing DFS?
   a) Recursion has higher space complexity compared to iterative methods.
   b) Recursion is slower than iterative methods.
   c) Recursion may lead to stack overflow for large graphs.
   d) Recursion cannot handle graphs with cycles.
   **Answer: c) Recursion may lead to stack overflow for large graphs.**

8. Which of the following is NOT a step in DFS?
   a) Enqueue the starting vertex
   b) Process the current vertex
   c) Recursively explore neighboring vertices
   d) Backtrack to the previous vertex
   **Answer: a) Enqueue the starting vertex**

9. In DFS, when should a visited vertex be marked?
   a) Before exploring its neighbors
   b) After exploring its neighbors
   c) Before recursively calling DFS on its neighbors
   d) After recursively calling DFS on its neighbors
   **Answer: b) After exploring its neighbors**

10. What is the space complexity of DFS?
    a) \\( O(V) \\)
    b) \\( O(E) \\)
    c) \\( O(V + E) \\)
    d) \\( O(V \\log V) \\)
    **Answer: a) \\( O(V) \\)**

Binomial heap
1. What is a binomial tree?
   a) A tree where each node has at most two children
   b) A tree where each node has exactly two children
   c) A tree with a specific ordering of nodes
   d) A tree used in binary search algorithms
   **Answer: b) A tree where each node has exactly two children**

2. Which operation is NOT supported efficiently by a binomial heap?
   a) Insertion
   b) Deletion
   c) Union
   d) Search
   **Answer: d) Search**

3. In a binomial heap, what is the time complexity of inserting a new element?
   a) \\(O(\\log n)\\)
   b) \\(O(n)\\)
   c) \\(O(\\log^2 n)\\)
   d) \\(O(1)\\)
   **Answer: a) \\(O(\\log n)\\)**

4. What is the maximum height of a binomial tree with \\( n \\) nodes?
   a) \\(n\\)
   b) \\(2n\\)
   c) \\( \\log_2 n\\)
   d) \\( \\log_2 (n+1) \\)
   **Answer: d) \\( \\log_2 (n+1) \\)**

5. Which of the following is a property of a binomial tree of order \\( k \\)?
   a) It has \\( k \\) children
   b) It has \\( 2^k \\) nodes
   c) It has \\( k+1 \\) nodes
   d) It has \\( 2^{k+1} - 1 \\) nodes
   **Answer: b) It has \\( 2^k \\) nodes**

6. What operation is typically used to merge two binomial heaps?
   a) Union
   b) Intersection
   c) Difference
   d) Addition
   **Answer: a) Union**

7. Which of the following statements about binomial heaps is true?
   a) They are always balanced binary trees
   b) They support constant time insertion and deletion
   c) They are typically implemented using arrays
   d) They have a worst-case time complexity of \\( O(\\log n) \\) for most operations
   **Answer: d) They have a worst-case time complexity of \\( O(\\log n) \\) for most operations**

8. In a binomial heap, what is the purpose of the "merge" operation?
   a) Combining two trees of the same order into one tree of the next order
   b) Splitting a tree into smaller trees
   c) Finding the minimum element in the heap
   d) Deleting an element from the heap
   **Answer: a) Combining two trees of the same order into one tree of the next order**

9. Which of the following is NOT a common application of binomial heaps?
   a) Priority queue
   b) Sorting algorithms
   c) Dijkstra's shortest path algorithm
   d) Prim's minimum spanning tree algorithm
   **Answer: b) Sorting algorithms**

10. What is the advantage of using a binomial heap over a binary heap?
    a) Binomial heaps have better worst-case time complexity for most operations
    b) Binary heaps are more space efficient
    c) Binomial heaps support more operations
    d) Binary heaps are easier to implement
    **Answer: a) Binomial heaps have better worst-case time complexity for most operations**

Winner tree 
1. What is the purpose of a winner tree?
   a) To store elements in a sorted order
   b) To efficiently find the maximum (or minimum) element among a set of elements
   c) To balance binary search trees
   d) To implement priority queues
   **Answer: b) To efficiently find the maximum (or minimum) element among a set of elements**

2. In a winner tree, what do the leaves represent?
   a) Internal nodes
   b) The maximum element
   c) The elements themselves
   d) The minimum element
   **Answer: c) The elements themselves**

3. How are winner trees commonly used in algorithms?
   a) For graph traversal
   b) For heap sort
   c) For tournament-style algorithms
   d) For binary search
   **Answer: c) For tournament-style algorithms**

4. Which node of a winner tree contains the overall winner?
   a) Root node
   b) Leaf nodes
   c) Internal nodes
   d) None of the above
   **Answer: a) Root node**

5. What operation is performed to construct a winner tree?
   a) Merge
   b) Compare
   c) Split
   d) Rotate
   **Answer: b)Compare **

6. Which of the following is NOT a step in using a winner tree to find the maximum element?
   a) Initialize the winner tree
   b) Insert elements in random order
   c) Construct the winner tree
   d) Access the root node
   **Answer: b) Insert elements in random order**

7. What type of elements can be compared using a winner tree?
   a) Numbers only
   b) Strings only
   c) Any comparable elements
   d) Only elements of the same type
   **Answer: c) Any comparable elements**

8. How does a winner tree compare elements?
   a) Using hashing
   b) By iterating through all elements
   c) By comparing pairs of elements recursively
   d) By performing binary search
   **Answer: c) By comparing pairs of elements recursively**

9. Which data structure is NOT commonly implemented using winner trees?
   a) Priority queue
   b) Heap
   c) Hash table
   d) Tournament bracket
   **Answer: c) Hash table**

10. In a winner tree with \\(n\\) elements, how many comparisons are needed to find the maximum element?
    a) \\(n\\)
    b) \\(\\log n\\)
    c) \\(2n - 1\\)
    d) \\(n - 1\\)
    **Answer: c) \\(2n - 1\\)**

Bellmen ford algorithm
1. What is the Bellman-Ford algorithm used for?
   a) Finding the shortest path in a weighted directed graph with negative edge weights
   b) Sorting elements in an array
   c) Implementing a priority queue
   d) Searching for an element in a binary search tree
   **Answer: a) Finding the shortest path in a weighted directed graph with negative edge weights**

2. Which data structure is commonly used to represent graphs in the Bellman-Ford algorithm?
   a) Arrays
   b) Linked lists
   c) Hash tables
   d) Adjacency matrices or adjacency lists
   **Answer: d) Adjacency matrices or adjacency lists**

3. What is the time complexity of the Bellman-Ford algorithm?
   a) O(V)
   b) O(V log V)
   c) O(V + E)
   d) O(V^2)
   **Answer: c) O(V + E)**

4. In the context of the Bellman-Ford algorithm, what does "V" represent?
   a) The number of vertices in the graph
   b) The number of edges in the graph
   c) The maximum possible weight of an edge
   d) The source vertex
   **Answer: a) The number of vertices in the graph**

5. What does the Bellman-Ford algorithm initialize the shortest distance to each vertex with?
   a) Positive infinity
   b) Negative infinity
   c) Zero
   d) The weight of the source vertex to itself
   **Answer: a) Positive infinity**

6. What is the purpose of the relaxation step in the Bellman-Ford algorithm?
   a) To initialize the shortest distances
   b) To update the shortest distances if a shorter path is found
   c) To remove edges with negative weights
   d) To reverse the direction of edges in the graph
   **Answer: b) To update the shortest distances if a shorter path is found**

7. What does a negative cycle in a graph indicate in the context of the Bellman-Ford algorithm?
   a) The graph has no shortest paths
   b) The graph contains edges with negative weights
   c) The graph has multiple shortest paths between some pairs of vertices
   d) The graph has a cycle whose total weight is negative
   **Answer: d) The graph has a cycle whose total weight is negative**

8. Which step in the Bellman-Ford algorithm detects negative cycles?
   a) Initialization
   b) Relaxation
   c) Shortest path determination
   d) Negative cycle detection
   **Answer: d) Negative cycle detection**

9. When does the Bellman-Ford algorithm terminate?
   a) After a fixed number of iterations
   b) When all vertices have been visited
   c) When no more relaxation can be performed
   d) When a negative cycle is detected
   **Answer: c) When no more relaxation can be performed**

10. What does the Bellman-Ford algorithm return if a negative cycle is detected?
    a) The shortest paths to all vertices
    b) The shortest path from the source vertex to a specific target vertex
    c) An error indicating the presence of a negative cycle
    d) The length of the shortest path
    **Answer: c) An error indicating the presence of a negative cycle**

Dials algorithm
1. What is the Dial's Algorithm used for?
   a) Finding the maximum flow in a network
   b) Sorting elements in an array
   c) Finding the shortest path in a graph with non-negative edge weights
   d) Detecting negative cycles in a graph
   **Answer: c) Finding the shortest path in a graph with non-negative edge weights**

2. Which data structure does the Dial's Algorithm utilize?
   a) Arrays
   b) Linked lists
   c) Priority queues
   d) Stacks
   **Answer: a) Arrays**

3. What does each bucket in the Dial's Algorithm contain?
   a) Vertices
   b) Edges
   c) Distances from the source vertex
   d) Paths
   **Answer: a) Vertices**

4. How are the buckets indexed in the Dial's Algorithm?
   a) By vertex IDs
   b) By vertex distances from the source
   c) By edge weights
   d) By vertex degrees
   **Answer: b) By vertex distances from the source**

5. What is the time complexity of the Dial's Algorithm?
   a) O(V)
   b) O(V log V)
   c) O(V + E)
   d) O(E log V)
   **Answer: c) O(V + E)**

6. When does the Dial's Algorithm terminate?
   a) When all vertices are visited
   b) When all buckets are empty
   c) When a negative cycle is detected
   d) When the maximum flow is reached
   **Answer: b) When all buckets are empty**

7. What operation is performed during each iteration of the Dial's Algorithm?
   a) Vertex relaxation
   b) Edge relaxation
   c) Bucket selection
   d) Bucket sort
   **Answer: a) Vertex relaxation**

8. What does the Dial's Algorithm prioritize during bucket selection?
   a) Buckets with the most vertices
   b) Buckets with the fewest vertices
   c) Buckets with the highest distances
   d) Buckets with the lowest distances
   **Answer: b) Buckets with the fewest vertices**

9. Which type of graphs is the Dial's Algorithm most suitable for?
   a) Graphs with negative edge weights
   b) Graphs with positive edge weights
   c) Graphs with non-negative edge weights and a limited range of weights
   d) Graphs with arbitrary edge weights
   **Answer: c) Graphs with non-negative edge weights and a limited range of weights**

10. What does the Dial's Algorithm return as output?
    a) The maximum flow in the network
    b) The shortest paths from the source vertex to all other vertices
    c) An error if a negative cycle is detected
    d) The vertices visited during the traversal
    **Answer: b) The shortest paths from the source vertex to all other vertices**

Topological sort
1. What is topological sorting used for?
   a) Finding shortest paths in a graph
   b) Detecting cycles in a graph
   c) Ordering tasks with dependencies
   d) Generating minimum spanning trees
   **Answer: c) Ordering tasks with dependencies**

2. Which of the following data structures is commonly used to implement topological sorting?
   a) Queue
   b) Stack
   c) Array
   d) Heap
   **Answer: b) Stack**

3. In a directed acyclic graph (DAG), topological sorting results in:
   a) A linear ordering of vertices
   b) A minimum spanning tree
   c) A cyclic dependency graph
   d) A binary search tree
   **Answer: a) A linear ordering of vertices**

4. Which algorithm is commonly used to perform topological sorting?
   a) Breadth-first search (BFS)
   b) Depth-first search (DFS)
   c) Dijkstra's algorithm
   d) Prim's algorithm
   **Answer: b) Depth-first search (DFS)**

5. In topological sorting, vertices with no incoming edges are processed:
   a) First
   b) Last
   c) Randomly
   d) In any order
   **Answer: a) First**

6. If a graph has a cycle, what happens during topological sorting?
   a) The algorithm fails
   b) The cycle is ignored
   c) The cycle is broken
   d) The algorithm continues indefinitely
   **Answer: a) The algorithm fails**

7. Topological sorting can be applied to which type of graphs?
   a) Directed graphs
   b) Undirected graphs
   c) Weighted graphs
   d) Bipartite graphs
   **Answer: a) Directed graphs**

8. Which of the following statements is true about topological sorting?
   a) It always produces a unique ordering of vertices.
   b) It can only be applied to graphs with a single source and sink.
   c) It can have multiple valid orderings for a given graph.
   d) It has a time complexity of O(nlogn).
   **Answer: c) It can have multiple valid orderings for a given graph.**

9. In a directed acyclic graph (DAG), if there are multiple vertices with no incoming edges, which one is processed first during topological sorting?
   a) The vertex with the highest index
   b) The vertex with the lowest index
   c) Any of the vertices with no incoming edges
   d) None of the above
   **Answer: c) Any of the vertices with no incoming edges**

10. In  a directed acyclic graph (DAG) with vertices \\( a, b, c, d, \\) and \\( e \\) and edges \\( ab, bc, cd, \\) and \\( de \\), what would be the topological sorting order?
a) \\( a, b, c, d, e \\)  
b) \\( e, d, c, b, a \\)  
c) \\( a, e, b, c, d \\)  
d) \\( a, b, c, e, d \\)  
Answer: d) \\( a, b, c, e, d \\)

Vertical order traversal
1. What does vertical order traversal of a binary tree involve?
   a) Traversing the tree level by level
   b) Visiting nodes from left to right
   c) Exploring nodes from top to bottom
   d) Grouping nodes based on their horizontal distance from the root
   **Answer: d) Grouping nodes based on their horizontal distance from the root**

2. Which data structure is commonly used to perform vertical order traversal?
   a) Array
   b) Queue
   c) Stack
   d) Linked list
   **Answer: b) Queue**

3. In vertical order traversal, nodes at the same horizontal distance are visited in which order?
   a) Random
   b) Pre-order
   c) Level-order
   d) Post-order
   **Answer: c) Level-order**

4. What is the time complexity of vertical order traversal in a binary tree with \\( n \\) nodes?
   a) \\( O(n) \\)
   b) \\( O(n \\log n) \\)
   c) \\( O(n^2) \\)
   d) \\( O(2^n) \\)
   **Answer: a) \\( O(n) \\)**

5. Which traversal technique is typically used to implement vertical order traversal?
   a) Depth-first traversal
   b) Breadth-first traversal
   c) In-order traversal
   d) Pre-order traversal
   **Answer: b) Breadth-first traversal**

6. In vertical order traversal, which node is visited first at a particular horizontal distance?
   a) Left child
   b) Right child
   c) Root node
   d) Parent node
   **Answer: c) Root node**

7. If two nodes in a binary tree have the same horizontal distance from the root, which one is visited first in vertical order traversal?
   a) Left node
   b) Right node
   c) It depends on the tree structure
   d) Both nodes are visited simultaneously
   **Answer: a) Left node**

8. Which of the following statements is true about vertical order traversal?
   a) It only works for balanced binary trees
   b) b) It doesn't guarantee the nodes will be visited in sorted order
   c) It preserves the original tree structure
   d) It cannot handle binary trees with more than two children per node
   **Answer: b)b) It doesn't guarantee the nodes will be visited in sorted order

9. What is the space complexity of vertical order traversal?
   a) \\( O(n) \\)
   b) \\( O(\\log n) \\)
   c) \\( O(1) \\)
   d) \\( O(n^2) \\)
   **Answer: a) \\( O(n) \\)**

10. Which of the following scenarios might require additional techniques to handle during vertical order traversal?
    a) Binary tree with only one child per node
    b) Binary tree with multiple nodes at the same horizontal distance
    c) Binary tree with unbalanced branches
    d) Binary tree with a height less than two
    **Answer: b) Binary tree with multiple nodes at the same horizontal distance**

Boundary traversal
1. What does boundary traversal of a binary tree involve?
   a) Visiting all nodes in a left-to-right order
   b) Exploring nodes from top to bottom
   c) Traversing only the nodes on the boundary of the tree
   d) Processing nodes in a bottom-up manner
   **Answer: c) Traversing only the nodes on the boundary of the tree**

2. Which of the following nodes is included in the boundary traversal of a binary tree?
   a) Only leaf nodes
   b) Only internal nodes
   c) Both leaf and internal nodes
   d) Neither leaf nor internal nodes
   **Answer: c) Both leaf and internal nodes**

3. In boundary traversal, in what order are the nodes visited?
   a) Pre-order
   b) In-order
   c) Post-order
   d) Level-order
   **Answer: a) Pre-order**

4. What is the time complexity of boundary traversal in a binary tree with \\( n \\) nodes?
   a) \\( O(n) \\)
   b) \\( O(n \\log n) \\)
   c) \\( O(n^2) \\)
   d) \\( O(2^n) \\)
   **Answer: a) \\( O(n) \\)**

5. Which traversal technique is typically used to implement boundary traversal?
   a) Depth-first traversal
   b) Breadth-first traversal
   c) In-order traversal
   d) Pre-order traversal
   **Answer: a) Depth-first traversal**

6. In boundary traversal, which node is visited first?
   a) Left child
   b) Right child
   c) Root node
   d) Leaf node
   **Answer: c) Root node**

7. If a binary tree has only one node, how many nodes will be included in its boundary traversal?
   a) 0
   b) 1
   c) 2
   d) Depends on the value of the node
   **Answer: b) 1**

8. Which of the following statements is true about boundary traversal?
   a) It always starts from the leftmost leaf node
   b) It includes all nodes except for the leaf nodes
   c) It preserves the original tree structure
   d) It guarantees that nodes are visited in a Anti clock
   **Answer: d) It guarantees that nodes are visited in a Anti clock**

9. What is the space complexity of boundary traversal?
   a) \\( O(n) \\)
   b) \\( O(\\log n) \\)
   c) \\( O(1) \\)
   d) \\( O(n^2) \\)
   **Answer: a) \\( O(n) \\)**

10. Which of the following scenarios might require additional techniques to handle during boundary traversal?
    a) Binary tree with only one child per node
    b) Binary tree with multiple nodes at the same level
    c) Binary tree with unbalanced branches
    d) Binary tree with a height less than two
    **Answer: c) Binary tree with unbalanced branches**

Heap sort
1. What is heap sort primarily used for?
   a) Sorting linked lists
   b) Sorting arrays
   c) Searching in trees
   d) Graph traversal
   **Answer: b) Sorting arrays**

2. Which data structure is used to implement heap sort?
   a) Queue
   b) Stack
   c) Heap
   d) Linked list
   **Answer: c) Heap**

3. What type of heap is typically used in heap sort?
   a) Max heap
   b) Min heap
   c) Binary tree
   d) AVL tree
   **Answer: a) Max heap**

4. What is the time complexity of heap sort in the worst-case scenario?
   a) \\( O(n) \\)
   b) \\( O(n \\log n) \\)
   c) \\( O(n^2) \\)
   d) \\( O(2^n) \\)
   **Answer: b) ( O(n log n) )**

5. In heap sort, which operation is used to ensure that the heap property is maintained?
   a) Insertion
   b) Deletion
   c) Heapify
   d) Merge
   **Answer: c) Heapify**

6. Which of the following statements is true about heap sort?
   a) It is a stable sorting algorithm
   b) It requires additional storage space proportional to the size of the input
   c) It performs better than quicksort in most cases
   d) It is an in-place sorting algorithm
   **Answer: d) It is an in-place sorting algorithm**

7. In heap sort, after building the heap, what is the root element of the heap?
   a) Maximum element
   b) Minimum element
   c) Median element
   d) Random element
   **Answer: a) Maximum element**

8. Which of the following is a drawback of heap sort?
   a) It is not a stable sorting algorithm
   b) It cannot handle large datasets
   c) It is not a comparison-based sorting algorithm
   d) It is not suitable for parallel processing
   **Answer: a) It is not a stable sorting algorithm**

9. What is the space complexity of heap sort?
   a) \\( O(n) \\)
   b) \\( O(\\log n) \\)
   c) \\( O(1) \\)
   d) \\( O(n^2) \\)
   **Answer: c) \\( O(1) \\)**

10. Which sorting algorithm does heap sort share similarities with in terms of its underlying data structure?
    a) Bubble sort
    b) Merge sort
    c) Quick sort
    d) Selection sort
    **Answer: b) Merge sort**

K-Array heap
1. What is a K-ary heap?
   a) A binary tree where each node has at most K children
   b) A heap with K elements in each level
   c) A tree where each node has exactly K children
   d) A heap with K elements in total
   **Answer:** a) A binary tree where each node has at most K children

2. In a K-ary heap, what is the maximum number of elements in the last level if there are N elements in total?
   a) K
   b) K - 1
   c) N % K
   d) K^2
   **Answer:** c) N % K

3. Which operation has a time complexity of O(log K) in a K-ary heap?
   a) Insertion
   b) Deletion
   c) Building a heap
   d) Finding the minimum element
   **Answer:** a) Insertion

4. How is a K-ary heap represented in memory?
   a) As a binary tree
   b) As an array
   c) As a linked list
   d) As a balanced tree
   **Answer:** b) As an array

5. What is the height of a K-ary heap with N elements?
   a) log(N)
   b) log(K, N)
   c) N/K
   d) log(K) + log(N)
   **Answer:** b) log(K, N)

6. Which operation requires the most work in a K-ary heap when removing the root element?
   a) Finding the parent node
   b) Finding the children nodes
   c) Reorganizing the heap
   d) Deleting the root element
   **Answer:** c) Reorganizing the heap

7. In a K-ary heap, what is the relationship between the index of a parent node and its children?
   a) The parent index is greater than its children indices
   b) The parent index is equal to the sum of its children indices
   c) The parent index is divisible by its children indices
   d) The parent index is smaller than its children indices
   **Answer:** c) The parent index is divisible by its children indices

8. Which of the following is true about a K-ary heap?
   a) It guarantees constant time for all operations
   b) It is always a balanced tree
   c) It is a complete binary tree
   d) It does not support insertion operation
   **Answer:** c) It is a complete binary tree

9. How many comparisons are needed in the worst-case scenario for finding the maximum element in a K-ary heap?
   a) K
   b) log(K)
   c) K log(K)
   d) N
   **Answer:** a) K

10. Which of the following is a disadvantage of using a large value of K in a K-ary heap?
    a) Faster insertion operation
    b) Increased space efficiency
    c) Slower heapification process
    d) Reduced number of comparisons
    **Answer:** c) Slower heapification process`;

    const lines = questionText.split('\n');
    let currentTopic = '';
    let currentQuestion = null;
    let questionNumber = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // Check for topic headers (lines that don't start with number or **Answer)
        if (line && !line.match(/^\d+\./) && !line.startsWith('**Answer') && !line.match(/^[a-d]\)/)) {
            if (line === 'Boundary Traversal' || line === 'Heap sort' || line === 'K-Array heap') {
                currentTopic = line;
                questionNumber = 0;
            }
        }
        
        // Check for question start
        if (line.match(/^\d+\./)) {
            // Save previous question if exists
            if (currentQuestion) {
                questions.push(currentQuestion);
            }
            
            questionNumber++;
            const questionText = line.replace(/^\d+\.\s*/, '').replace(/\*\*Answer:.*?\*\*/, '').trim();
            currentQuestion = {
                topic: currentTopic,
                question: questionText,
                options: [],
                correctAnswer: null,
                number: questionNumber
            };
        }
        
        // Check for options
        if (line.match(/^[a-d]\)/)) {
            const optionText = line.replace(/^[a-d]\)\s*/, '').trim();
            currentQuestion.options.push({
                letter: line.charAt(0),
                text: optionText
            });
        }
        
        // Check for answer
        if (line.includes('**Answer:')) {
            const answerMatch = line.match(/\*\*Answer:\s*([a-d])\)/);
            if (answerMatch) {
                currentQuestion.correctAnswer = answerMatch[1];
            }
        }
    }
    
    // Add the last question
    if (currentQuestion) {
        questions.push(currentQuestion);
    }
}

// Initialize quiz
function initQuiz() {
    parseQuestions();
    currentQuestionIndex = 0;
    score = 0;
    answeredQuestions.clear();
    
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('correctAnswers').textContent = '0';
    document.getElementById('currentQuestion').textContent = '1';
    
    displayQuestion();
}

// Display current question
function displayQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showCompletionScreen();
        return;
    }
    
    const question = questions[currentQuestionIndex];
    const container = document.getElementById('questionContainer');
    
    // Add fade-in animation
    container.classList.remove('fade-in');
    void container.offsetWidth; // Trigger reflow
    container.classList.add('fade-in');
    
    // Update topic tag
    document.getElementById('topicTag').textContent = question.topic;
    
    // Update question text
    document.getElementById('questionText').textContent = `${question.number}. ${question.question}`;
    
    // Update options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'flex items-center p-3 border border-gray-200 rounded-lg option-label cursor-pointer';
        optionDiv.innerHTML = `
            <input type="radio" name="answer" value="${option.letter}" class="mr-3" id="option${index}">
            <label for="option${index}" class="flex-1 cursor-pointer">
                <span class="font-semibold">${option.letter}.</span> ${option.text}
            </label>
        `;
        optionDiv.onclick = () => selectOption(option.letter);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update progress
    updateProgress();
    
    // Reset feedback
    hideFeedback();
    
    // Update button states
    updateButtonStates();
    
    // Update current question number
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
}

// Select an option
function selectOption(letter) {
    document.querySelector(`input[value="${letter}"]`).checked = true;
}

// Submit answer
function submitAnswer() {
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    
    if (!selectedOption) {
        showFeedback('Please select an answer!', 'warning');
        return;
    }
    
    const selectedLetter = selectedOption.value;
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedLetter === question.correctAnswer;
    
    if (answeredQuestions.has(currentQuestionIndex)) {
        showFeedback('You have already answered this question!', 'warning');
        return;
    }
    
    answeredQuestions.add(currentQuestionIndex);
    
    if (isCorrect) {
        score++;
        document.getElementById('correctAnswers').textContent = score;
        showFeedback('Correct! Well done!', 'success');
        highlightCorrectAnswer();
    } else {
        showFeedback(`Incorrect. The correct answer is ${question.correctAnswer})`, 'error');
        highlightCorrectAnswer();
        highlightWrongAnswer(selectedLetter);
    }
    
    updateButtonStates();
}

// Show feedback
function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    const feedbackText = document.getElementById('feedbackText');
    
    feedback.classList.remove('hidden', 'bg-green-100', 'bg-red-100', 'bg-yellow-100', 'text-green-800', 'text-red-800', 'text-yellow-800');
    
    if (type === 'success') {
        feedback.classList.add('bg-green-100', 'text-green-800');
    } else if (type === 'error') {
        feedback.classList.add('bg-red-100', 'text-red-800');
    } else {
        feedback.classList.add('bg-yellow-100', 'text-yellow-800');
    }
    
    feedbackText.textContent = message;
}

// Hide feedback
function hideFeedback() {
    document.getElementById('feedback').classList.add('hidden');
}

// Highlight correct answer
function highlightCorrectAnswer() {
    const question = questions[currentQuestionIndex];
    const correctOption = document.querySelector(`input[value="${question.correctAnswer}"]`);
    if (correctOption) {
        correctOption.parentElement.classList.add('correct-answer');
    }
}

// Highlight wrong answer
function highlightWrongAnswer(letter) {
    const wrongOption = document.querySelector(`input[value="${letter}"]`);
    if (wrongOption) {
        wrongOption.parentElement.classList.add('wrong-answer');
    }
}

// Navigate to next question
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

// Navigate to previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

// Update button states
function updateButtonStates() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === questions.length - 1;
    
    if (answeredQuestions.has(currentQuestionIndex)) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Answered';
        submitBtn.classList.remove('bg-blue-600', 'hover:bg-blue-700');
        submitBtn.classList.add('bg-gray-400');
    } else {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Answer';
        submitBtn.classList.remove('bg-gray-400');
        submitBtn.classList.add('bg-blue-600', 'hover:bg-blue-700');
    }
}

// Show completion screen
function showCompletionScreen() {
    document.getElementById('questionContainer').classList.add('hidden');
    document.getElementById('completionScreen').classList.remove('hidden');
    
    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById('finalScore').textContent = percentage + '%';
    document.getElementById('finalCorrect').textContent = score;
    document.getElementById('finalWrong').textContent = questions.length - score;
    
    let message = '';
    if (percentage >= 90) {
        message = 'Excellent! You mastered this quiz!';
    } else if (percentage >= 70) {
        message = 'Great job! You did well!';
    } else if (percentage >= 50) {
        message = 'Good effort! Keep practicing!';
    } else {
        message = 'Keep studying and try again!';
    }
    document.getElementById('scoreMessage').textContent = message;
}

// Restart quiz
function restartQuiz() {
    document.getElementById('completionScreen').classList.add('hidden');
    document.getElementById('questionContainer').classList.remove('hidden');
    initQuiz();
}

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', initQuiz);
