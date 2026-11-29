import React from 'react'
import { CodeBlock } from '../components/ui'

/** Small, dependency-free renderer for the lesson markup used in content files.
 *  Supports paragraphs, "- " bullets, "1. " ordered lists, "### " subheadings,
 *  **bold**, `code`, and ``` fenced code blocks. */
function inline(text: string, keyBase: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    const token = m[0]
    if (token.startsWith('**')) nodes.push(<strong key={`${keyBase}-b${i}`}>{token.slice(2, -2)}</strong>)
    else nodes.push(<code key={`${keyBase}-c${i}`}>{token.slice(1, -1)}</code>)
    last = m.index + token.length
    i++
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export function Prose({ text, className = '' }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n{2,}/)
  return (
    <div className={`cp-prose ${className}`}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0)
        if (lines.length && lines.every((l) => /^\s*[-•]\s+/.test(l))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*[-•]\s+/, ''), `u${bi}${li}`)}</li>
              ))}
            </ul>
          )
        }
        if (lines.length && lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
          return (
            <ol key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*\d+[.)]\s+/, ''), `o${bi}${li}`)}</li>
              ))}
            </ol>
          )
        }
        if (lines.length === 1 && /^###\s+/.test(lines[0])) {
          return <h4 key={bi}>{inline(lines[0].replace(/^###\s+/, ''), `h${bi}`)}</h4>
        }
        return <p key={bi}>{inline(block.replace(/\n/g, ' '), `p${bi}`)}</p>
      })}
    </div>
  )
}

/** Renders prose that may contain ``` fenced code blocks. */
export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/```[a-zA-Z]*\n?/)
  return (
    <div className={className}>
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          const code = part.replace(/\n?```\s*$/, '').replace(/^\n+/, '').replace(/\n+$/, '')
          return (
            <div key={i} className="my-3">
              <CodeBlock code={code} />
            </div>
          )
        }
        const clean = part.replace(/^\n+/, '').replace(/\n+$/, '')
        if (!clean.trim()) return null
        return <Prose key={i} text={clean} />
      })}
    </div>
  )
}
