/**
 * Markdown tables come out as a bare `<table>`. One wider than the prose
 * column pushes the page sideways on a phone, and making the table itself
 * scroll (`display: block`) costs it its table semantics in WebKit. Wrapping
 * it in a div gives the overflow somewhere to go.
 */
export default function rehypeTableScroll() {
  return (tree) => visit(tree);
}

function visit(node) {
  const children = node.children ?? [];

  for (let i = 0; i < children.length; i++) {
    const child = children[i];

    if (child.type === 'element' && child.tagName === 'table') {
      children[i] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'] },
        children: [child],
      };
    } else {
      visit(child);
    }
  }
}
