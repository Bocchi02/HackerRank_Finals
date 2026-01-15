function shortestReach(n, edges, s) {
  // Build adjacency list
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  // Min-heap (priority queue)
  const heap = [];
  function push(item) {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      let p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  }
  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let l = i * 2 + 1,
          r = l + 1,
          smallest = i;
        if (l < heap.length && heap[l][0] < heap[smallest][0]) smallest = l;
        if (r < heap.length && heap[r][0] < heap[smallest][0]) smallest = r;
        if (smallest === i) break;
        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
        i = smallest;
      }
    }
    return top;
  }

  const INF = Infinity;
  const dist = Array(n + 1).fill(INF);
  dist[s] = 0;
  push([0, s]);

  while (heap.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;

    for (const [v, w] of adj[u]) {
      if (dist[v] > d + w) {
        dist[v] = d + w;
        push([dist[v], v]);
      }
    }
  }

  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i !== s) result.push(dist[i] === INF ? -1 : dist[i]);
  }
  return result;
}
