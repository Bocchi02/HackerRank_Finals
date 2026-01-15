function matrixRotation(matrix, r) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const layers = Math.min(rows, cols) / 2;

  for (let layer = 0; layer < layers; layer++) {
    const elements = [];

    // Extract the layer into a 1D array
    for (let i = layer; i < cols - layer; i++) elements.push(matrix[layer][i]);
    for (let i = layer + 1; i < rows - layer - 1; i++)
      elements.push(matrix[i][cols - layer - 1]);
    for (let i = cols - layer - 1; i >= layer; i--)
      elements.push(matrix[rows - layer - 1][i]);
    for (let i = rows - layer - 2; i > layer; i--)
      elements.push(matrix[i][layer]);

    const len = elements.length;
    const rot = r % len; // Optimize rotations
    const rotated = elements.slice(rot).concat(elements.slice(0, rot));

    let idx = 0;

    // Put rotated elements back into matrix
    for (let i = layer; i < cols - layer; i++)
      matrix[layer][i] = rotated[idx++];
    for (let i = layer + 1; i < rows - layer - 1; i++)
      matrix[i][cols - layer - 1] = rotated[idx++];
    for (let i = cols - layer - 1; i >= layer; i--)
      matrix[rows - layer - 1][i] = rotated[idx++];
    for (let i = rows - layer - 2; i > layer; i--)
      matrix[i][layer] = rotated[idx++];
  }

  // Print the rotated matrix
  for (let i = 0; i < rows; i++) {
    console.log(matrix[i].join(" "));
  }
}
