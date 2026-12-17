// Returns the text of a Claude Messages API response.
// Newer models can put other blocks (e.g. thinking) before the text,
// so collect every text block instead of assuming content[0].
function responseText(response) {
  return (response?.content || [])
    .filter(block => block.type === "text")
    .map(block => block.text)
    .join("");
}
module.exports = { responseText };
