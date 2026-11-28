export interface ITocItem {
  id: string
  text: string
}

interface IPostTocProps {
  items: ITocItem[]
}

export function PostToc({ items }: IPostTocProps) {
  if (items.length === 0) return null
  return (
    <nav className="bs-toc" aria-label="On this page">
      <p>On this page</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
